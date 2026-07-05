import express from 'express';
import cors from 'cors';
import grammarRoutes from './routes/grammarRoutes.js';
import { sendError } from './utils/response.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Grammar Correction Chatbot API is running',
  });
});

app.use('/api/grammar', grammarRoutes);

app.use((req, res) => {
  sendError(res, `Cannot ${req.method} ${req.originalUrl}`, 404);
});

app.use((err, req, res, next) => {
  if (err?.type === 'entity.too.large') {
    return sendError(res, 'Request body too large.', 413);
  }
  if (
    err instanceof SyntaxError ||
    err?.type === 'entity.parse.failed' ||
    err?.type === 'entity.verify.failed'
  ) {
    return sendError(res, 'Invalid JSON in request body.', 400);
  }
  if (err?.statusCode) {
    return sendError(res, err.message, err.statusCode);
  }
  console.error('[app] Unhandled error:', err);
  return sendError(res, 'Internal server error.', 500);
});

export default app;
