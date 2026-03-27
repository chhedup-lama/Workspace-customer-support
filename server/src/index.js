import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import conversationsRouter from './routes/conversations.js';
import customersRouter from './routes/customers.js';
import usersRouter from './routes/users.js';
import aiRouter from './routes/ai.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/conversations', conversationsRouter);
app.use('/api/customers', customersRouter);
app.use('/api/users', usersRouter);
app.use('/api/ai', aiRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Lumora API server running on http://localhost:${PORT}`);
});
