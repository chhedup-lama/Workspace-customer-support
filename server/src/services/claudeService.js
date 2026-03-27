import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const MODEL = 'claude-sonnet-4-6';

// ─── Shared helpers ────────────────────────────────────────────

function formatTranscript(transcript) {
  return transcript
    .map(m => `[${new Date(m.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}] ${m.senderName} (${m.senderType}): ${m.message}`)
    .join('\n');
}

function formatCustomer(customer) {
  if (!customer) return 'Customer profile not available.';
  return `
Customer: ${customer.fullName} (${customer.id})
Account Type: ${customer.accountType}
Customer Since: ${customer.customerSince}
Monthly Value: £${customer.monthlyValue}
Lifetime Value: £${customer.lifetimeValue}
NPS Score: ${customer.npsScore}/10
Open Cases: ${customer.openCases}
Prior Cases (12 months): ${customer.priorCases12Months}
Prior Issues: ${customer.priorCaseThemes.join('; ') || 'None'}
Sentiment Trend: ${customer.sentimentTrend}
Retention Flag: ${customer.retentionFlag ? 'YES — handle with care' : 'No'}
Notes: ${customer.notes}
`.trim();
}

function formatKnowledge(knowledgeDocs) {
  return knowledgeDocs
    .map(doc => `--- ${doc.filename} ---\n${doc.content}`)
    .join('\n\n');
}

// ─── AI Summary + Intent + Next Best Action ───────────────────

export async function generateSummary({ conversation, customer, knowledgeDocs }) {
  const transcript = formatTranscript(conversation.transcript);
  const customerContext = formatCustomer(customer);
  const knowledge = formatKnowledge(knowledgeDocs);

  const systemPrompt = `You are an AI assistant embedded in Lumora's customer support workspace.
Your role is to help frontline agents understand conversations quickly and take the right action.
You have access to Lumora's internal policies and the customer's profile.
Be concise, specific, and actionable. Always ground recommendations in policy.`;

  const userPrompt = `
## CONVERSATION RECORD
Case ID: ${conversation.id}
Channel: ${conversation.channel}
Priority: ${conversation.priority}
SLA Status: ${conversation.slaStatus} (${conversation.slaElapsed} elapsed)
Current State: ${conversation.state}

## TRANSCRIPT
${transcript}

## INTERNAL NOTES
${conversation.internalNotes?.map(n => `[${n.authorName}]: ${n.note}`).join('\n') || 'No internal notes.'}

## CUSTOMER PROFILE
${customerContext}

## RELEVANT POLICY DOCUMENTS
${knowledge}

---
Please provide:

1. **SUMMARY** (2–3 sentences): What is the issue, what has been done, and what is still open?
2. **INTENT**: One short label for the customer's primary intent (e.g. "Seeking refund", "Reporting security incident", "Requesting equipment exchange")
3. **SENTIMENT**: Current customer sentiment (Very Negative / Negative / Neutral / Positive)
4. **CONFIDENCE**: Your confidence in this summary (High / Medium / Low) and a one-line reason
5. **NEXT BEST ACTION**: The single most important action the agent or current owner should take right now, grounded in policy

Respond in this exact JSON format:
{
  "summary": "...",
  "intent": "...",
  "sentiment": "...",
  "confidence": "High|Medium|Low",
  "confidenceReason": "...",
  "nextBestAction": "..."
}`;

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 600,
    messages: [{ role: 'user', content: userPrompt }],
    system: systemPrompt,
  });

  const text = message.content[0].text.trim();
  // Extract JSON from the response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse AI summary response');
}

// ─── Reply Assist ─────────────────────────────────────────────

export async function generateReplyAssist({ conversation, customer, knowledgeDocs, userRole }) {
  const transcript = formatTranscript(conversation.transcript);
  const customerContext = formatCustomer(customer);
  const knowledge = formatKnowledge(knowledgeDocs);
  const lastCustomerMessage = [...conversation.transcript]
    .reverse()
    .find(m => m.senderType === 'customer');

  const systemPrompt = `You are an AI reply assistant for Lumora customer support agents.
You generate suggested customer-facing replies that are accurate, policy-compliant, empathetic, and professional.
Replies should feel human and warm — not robotic. Use the customer's name. Never promise what you cannot guarantee.
Only suggest actions the current role (${userRole}) is authorised to take per policy.
Do not include compensation amounts above the agent's authority without noting supervisor approval is needed.`;

  const userPrompt = `
## CASE CONTEXT
Case ID: ${conversation.id}
Channel: ${conversation.channel}
Current State: ${conversation.state}

## MOST RECENT CUSTOMER MESSAGE
"${lastCustomerMessage?.message || 'N/A'}"

## FULL TRANSCRIPT
${transcript}

## CUSTOMER PROFILE
${customerContext}

## INTERNAL NOTES
${conversation.internalNotes?.map(n => `[${n.authorName}]: ${n.note}`).join('\n') || 'None'}

## RELEVANT POLICY DOCUMENTS
${knowledge}

## CURRENT USER ROLE
${userRole}

---
Generate exactly 3 reply options for the agent to send to the customer. Each should:
- Address the customer's most recent message directly
- Be appropriate for the ${conversation.channel} channel (tone/length)
- Be grounded in the policy documents provided
- Vary in tone/approach: one empathetic/personal, one direct/action-focused, one with a clear next step
- Use the customer's first name

Respond in this exact JSON format:
{
  "replies": [
    { "label": "Empathetic", "text": "..." },
    { "label": "Direct", "text": "..." },
    { "label": "Next Step", "text": "..." }
  ]
}`;

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 1000,
    messages: [{ role: 'user', content: userPrompt }],
    system: systemPrompt,
  });

  const text = message.content[0].text.trim();
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse AI reply assist response');
}
