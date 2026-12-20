import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({
  origin: [
      'http://localhost:5173',
      'http://localhost:5174'
  ],        
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'TaskFlow API' }));
app.use('/api/tasks', taskRoutes);
app.use(notFound);
app.use(errorHandler);

try {
  await connectDatabase();
  app.listen(port, () => console.log(`TaskFlow API running at http://localhost:${port}`));
} catch (error) {
  console.error(`Unable to start server: ${error.message}`);
  process.exit(1);
}
