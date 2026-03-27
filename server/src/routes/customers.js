import { Router } from 'express';
import { getAllCustomers, getCustomerById } from '../services/documentParser.js';

const router = Router();

router.get('/', (_req, res) => {
  try {
    res.json(getAllCustomers());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const customer = getCustomerById(req.params.id);
    if (!customer) return res.status(404).json({ error: 'Customer not found' });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
