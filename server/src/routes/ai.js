import { Router } from 'express';
import { getConversationById, getCustomerById, getKnowledgeForIssue } from '../services/documentParser.js';
import { generateSummary, generateReplyAssist } from '../services/claudeService.js';

const router = Router();

// POST /api/ai/summary
router.post('/summary', async (req, res) => {
  try {
    const { conversationId } = req.body;
    if (!conversationId) return res.status(400).json({ error: 'conversationId required' });

    const conversation = getConversationById(conversationId);
    if (!conversation) return res.status(404).json({ error: 'Conversation not found' });

    const customer = getCustomerById(conversation.customerId);
    const knowledgeDocs = getKnowledgeForIssue(conversation.issueType);

    const result = await generateSummary({ conversation, customer, knowledgeDocs });
    res.json(result);
  } catch (err) {
    console.error('AI summary error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/ai/reply-assist
router.post('/reply-assist', async (req, res) => {
  try {
    const { conversationId, userRole = 'Agent' } = req.body;
    if (!conversationId) return res.status(400).json({ error: 'conversationId required' });

    const conversation = getConversationById(conversationId);
    if (!conversation) return res.status(404).json({ error: 'Conversation not found' });

    const customer = getCustomerById(conversation.customerId);
    const knowledgeDocs = getKnowledgeForIssue(conversation.issueType);

    const result = await generateReplyAssist({ conversation, customer, knowledgeDocs, userRole });
    res.json(result);
  } catch (err) {
    console.error('AI reply assist error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
