import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import conversationsRouter from './routes/conversations.js';
import customersRouter from './routes/customers.js';
import usersRouter from './routes/users.js';
import aiRouter from './routes/ai.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const isProd = process.env.NODE_ENV === 'production';

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/conversations', conversationsRouter);
app.use('/api/customers', customersRouter);
app.use('/api/users', usersRouter);
app.use('/api/ai', aiRouter);
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// Serve React build in production
const distPath = join(__dirname, '../../client/dist');
if (isProd && existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (_req, res) => res.sendFile(join(distPath, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`Lumora server running on port ${PORT} [${isProd ? 'production' : 'development'}]`);
});
