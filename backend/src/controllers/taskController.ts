import { Router, type Request, type Response } from 'express';
import { createTask, listTasks, ValidationError } from '../services/taskService';

export const taskRouter = Router();

taskRouter.get('/tasks', async (_request: Request, response: Response) => {
  const tasks = await listTasks();
  response.json(tasks);
});

taskRouter.post('/tasks', async (request: Request, response: Response) => {
  try {
    const task = await createTask(request.body);
    response.status(201).json(task);
  } catch (error) {
    if (error instanceof ValidationError) {
      response.status(400).json({ error: error.message });
      return;
    }

    throw error;
  }
});
