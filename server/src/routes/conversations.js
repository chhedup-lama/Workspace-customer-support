import { Router } from 'express';
import { getAllConversations, getConversationById } from '../services/documentParser.js';

const router = Router();

router.get('/', (_req, res) => {
  try {
    const conversations = getAllConversations();
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const conversation = getConversationById(req.params.id);
    if (!conversation) return res.status(404).json({ error: 'Conversation not found' });
    res.json(conversation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
