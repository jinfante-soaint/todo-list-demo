import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { taskRouter } from './controllers/taskController';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use('/api', taskRouter);

  app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    console.error(error);
    response.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
