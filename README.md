# Lumora — AI-Assisted Swarm for Digital Conversations

> A production-grade prototype of an AI-powered customer support workspace. Built for enterprise contact centres where frontline agents need specialist input, supervisor approval, and AI guidance — all inside one governed workflow.

---

## What This Is

Lumora is a full-stack agent workspace that replaces the disconnected tools contact centre teams use today (separate CRM tabs, Slack for escalations, copy-pasted context) with a single surface where:

- **AI reads the full conversation and real policy documents** to generate summaries, intent detection, and next best actions
- **Reply Assist generates 3 grounded reply options** per conversation, each calibrated to the channel, the customer's history, and what policy actually allows
- **Role-based views** let you experience the workspace as an Agent, Supervisor, or Specialist — with different permissions and context surfaced for each
- **Every conversation has a defined owner, state, and SLA** — no ambiguity about who is responsible or what happens next

The data layer is built on realistic fictional cases modelled on Genesys Cloud contact centre exports — full transcripts, internal notes, customer profiles, and knowledge base policy documents that the AI actually reads.

---

## Screenshots

| Inbox | Conversation Workspace | AI Summary + Reply Assist |
|---|---|---|
| 5 cases sorted by urgency, SLA, and state | Full message thread with ownership bar | Live Claude-generated summary grounded in policy |

---

## Architecture

```
┌─────────────────────────────────────────────┐
│              React + Vite (Client)           │
│                                             │
│  InboxPanel → ConversationWorkspace         │
│  AISummaryPanel  CustomerPanel  Composer    │
│  RoleSwitcher  OwnershipBar  ReplyAssist   │
└────────────────────┬────────────────────────┘
                     │ /api/*  (proxied)
┌────────────────────▼────────────────────────┐
│           Node.js + Express (Server)        │
│                                             │
│  GET  /api/conversations                    │
│  GET  /api/conversations/:id                │
│  GET  /api/customers/:id                    │
│  GET  /api/users                            │
│  POST /api/ai/summary                       │
│  POST /api/ai/reply-assist                  │
└────────────────────┬────────────────────────┘
          ┌──────────┴──────────┐
          │                     │
┌─────────▼────────┐  ┌────────▼────────────┐
│   Data Layer     │  │    Claude API        │
│                  │  │                      │
│  conversations/  │  │  claude-sonnet-4-6   │
│  customers/      │  │                      │
│  knowledge/      │  │  Reads transcripts + │
│  roles/          │  │  policy docs to      │
│  disposition/    │  │  generate real AI    │
└──────────────────┘  │  responses           │
                      └──────────────────────┘
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| State | Zustand |
| Backend | Node.js, Express |
| AI | Anthropic Claude API (`claude-sonnet-4-6`) |
| Data | JSON + plain text (parsed server-side) |
| Fonts | Open Sans (Google Fonts) |
| Deployment | Render (coming soon) |

---

## The 5 Cases

Each conversation is a realistic Genesys-style export — full transcript, internal notes, SLA state, channel, and participants.

| Case | Channel | Issue | State |
|---|---|---|---|
| CASE-4821 | Web Chat | Broadband outage, WFH customer losing productivity | Open — Active |
| CASE-4802 | Email | Duplicate £89.99 charge, billing investigation underway | Pending Specialist |
| CASE-4798 | Twitter DM | Engineer no-show, customer took day off, SLA breached | Awaiting Supervisor Approval |
| CASE-4815 | WhatsApp | Account locked after credential stuffing attack | Escalated — Specialist Owns |
| CASE-4833 | Email | Wrong router delivered, return label not received | Pending Customer Response |

---

## Data Layer

The AI doesn't hallucinate policy — it reads actual documents:

```
server/data/
├── conversations/
│   ├── CASE-4798.json       ← Full transcript, internal notes, participants
│   ├── CASE-4802.json
│   ├── CASE-4815.json
│   ├── CASE-4821.json
│   └── CASE-4833.json
├── customers/
│   └── customers.json       ← Profiles, LTV, NPS, sentiment, retention flags
├── knowledge/
│   ├── refund-and-compensation-policy.txt
│   ├── escalation-protocol.txt
│   ├── fraud-and-security-protocol.txt
│   ├── service-outage-procedure.txt
│   └── returns-and-equipment-policy.txt
├── roles/
│   └── users.json           ← Agents, Supervisors, Specialists + permissions
└── disposition/
    └── codes.json           ← Outcome and reason codes for wrap-up
```

Knowledge documents are matched to issue type before being sent to Claude — so the AI gets only what's relevant, keeping prompts focused and costs controlled.

---

## AI Features (MVP)

### Summary + Intent + Next Best Action
On conversation open, the backend sends the full transcript, customer profile, and relevant policy documents to Claude. The response includes:
- A 2–3 sentence summary of what happened and what's open
- Detected intent (e.g. "Seeking refund", "Reporting security incident")
- Current customer sentiment
- AI confidence level with reasoning
- A single next best action grounded in policy

### Reply Assist
Click **AI Reply Assist** in the composer and Claude generates 3 reply options:
- **Empathetic** — warm, personal, acknowledges impact
- **Direct** — action-focused, clear about what happens next
- **Next Step** — closes with a specific commitment or question

Each reply is grounded in Lumora's policy documents, uses the customer's first name, and is calibrated for the channel (email tone differs from chat).

---

## Role Switcher

Switch between any user in the top-right menu to experience the workspace from each perspective:

| User | Role | Authority |
|---|---|---|
| James Okafor | Agent | Replies, credits up to £25, requests help |
| Priya Sharma | Agent | Billing queue access |
| Tom Walsh | Agent | Social channel access |
| Lisa Park | Agent | Tier-1 support |
| Sandra Williams | Supervisor | Approves refunds up to £200, views all queues |
| David Ng | Billing Specialist | Processes refunds, investigates invoices |
| Karen Fox | Fraud & Security Specialist | Account lockouts, fraud investigation, login logs |

The AI reply assist respects the active role — it won't suggest actions beyond the current user's authority.

---

## Getting Started

### Prerequisites
- Node.js 18+
- An Anthropic API key — [get one here](https://console.anthropic.com/)

### 1. Clone the repo

```bash
git clone https://github.com/chhedup-lama/Workspace-customer-support.git
cd Workspace-customer-support
```

### 2. Add your API key

Create `server/.env`:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
PORT=3001
```

### 3. Install dependencies

```bash
# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 4. Run both servers

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
Runs on `http://localhost:3001`

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Opens on `http://localhost:5173`

---

## Project Structure

```
Workspace-customer-support/
├── client/                          # React + Vite frontend
│   └── src/
│       ├── api/index.js             # API client
│       ├── store/useAppStore.js     # Zustand global state
│       ├── components/
│       │   ├── ai/
│       │   │   └── AISummaryPanel.jsx
│       │   ├── customer/
│       │   │   └── CustomerPanel.jsx
│       │   ├── inbox/
│       │   │   ├── InboxPanel.jsx
│       │   │   └── InboxRow.jsx
│       │   ├── layout/
│       │   │   └── Header.jsx       # Role switcher lives here
│       │   ├── shared/
│       │   │   ├── Avatar.jsx
│       │   │   └── Badge.jsx        # Sentiment, SLA, Priority, State, Channel
│       │   └── workspace/
│       │       ├── MessageThread.jsx
│       │       ├── OwnershipBar.jsx
│       │       └── ReplyComposer.jsx
│       └── pages/
│           └── WorkspacePage.jsx
│
└── server/                          # Node.js + Express backend
    ├── data/                        # All data files live here
    └── src/
        ├── index.js                 # Express app entry
        ├── routes/
        │   ├── ai.js
        │   ├── conversations.js
        │   ├── customers.js
        │   └── users.js
        └── services/
            ├── claudeService.js     # All Claude API calls
            └── documentParser.js   # Reads JSON + text data files
```

---

## Design System

Built to the brand spec in the PRD:

| Token | Value | Use |
|---|---|---|
| `navy` | `#18233F` | Headings, primary text, buttons |
| `accent` | `#FF5A1F` | CTAs, AI highlights, active states |
| `panel` | `#F7EFED` | Right sidebar, info panels |
| `page` | `#F3F3F4` | Page background |
| `border` | `#D8D3D1` | Cards, dividers |
| `muted` | `#4F5565` | Secondary text, labels |

Typography: **Open Sans** — SemiBold for headings and labels, Regular for body.

---

## Roadmap

### Phase 2 — Internal Collaboration
- [ ] Private internal collaboration thread (separate from customer-visible thread)
- [ ] Structured handoff package — AI-generated brief with context, open questions, SLA
- [ ] Approval workflow — supervisor approval gate for compensation above agent authority
- [ ] @mentions within internal thread

### Phase 3 — Knowledge + Wrap-Up
- [ ] Knowledge assist panel — policy search grounded in real documents
- [ ] AI wrap-up summary with disposition + reason code suggestions
- [ ] Explainability — show which policy clause grounds each AI suggestion
- [ ] Operational metrics view — resolution times, AI adoption, edit rates

### Deployment
- [ ] Render deployment (frontend + backend)
- [ ] Environment-based config for production

---

## Design Principles

From the PRD:

> The winning version of this product is not 'AI inside messaging.' It is a governed multi-role service workspace where AI compresses context, reduces coordination cost, and preserves one coherent customer experience even when many internal participants are involved.

- **One accountable owner at any point in time**
- **Customer-facing communication and internal collaboration are clearly separated**
- **AI assists, explains, and recommends — humans remain responsible for externally visible decisions**
- **State is explicit: who owns the thread, what is pending, who is involved, what the next best action is**
- **Governance, permissions, and auditability are built in — not bolted on**

---

## Contributing

This is an active prototype. If you're reviewing or contributing:

1. Branch from `main`
2. Follow the existing component structure
3. All AI features go through `server/src/services/claudeService.js`
4. All data reads go through `server/src/services/documentParser.js`
5. Never commit `.env`

---

*Built with the [Anthropic Claude API](https://www.anthropic.com/) · Workspace PRD by Lumora Product*
