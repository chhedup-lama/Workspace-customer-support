import { Router } from 'express';
import { getAllUsers, getUserById, getDispositionCodes } from '../services/documentParser.js';

const router = Router();

router.get('/', (_req, res) => {
  try {
    res.json(getAllUsers());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/codes/disposition', (_req, res) => {
  try {
    res.json(getDispositionCodes());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const user = getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
