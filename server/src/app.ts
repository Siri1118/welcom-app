import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiRouter } from './routes/api.routes.js';

export const app = express();

app.use(cors({ origin: env.appOrigin, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ code: 0, message: 'ok', data: { service: 'welcome-mvp-server' } });
});

app.use('/api/v1', apiRouter);
app.use(errorHandler);
