import { Router, type Request, type Response } from 'express';
import {
  createTask,
  listTasks,
  updateTaskStatus as serviceUpdateTaskStatus,
  updateTaskDetails,
  deleteTaskById,
  ValidationError,
} from '../services/taskService';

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

taskRouter.patch('/tasks/:id/status', async (request: Request, response: Response) => {
  try {
    const taskId = Number(request.params.id);

    if (!Number.isInteger(taskId) || taskId < 1) {
      response.status(400).json({ error: 'Invalid task id' });
      return;
    }

    const task = await serviceUpdateTaskStatus(taskId, request.body);
    response.json(task);
  } catch (error) {
    if (error instanceof ValidationError) {
      const status = error.message === 'Task not found' ? 404 : 400;
      response.status(status).json({ error: error.message });
      return;
    }

    throw error;
  }
});

taskRouter.patch('/tasks/:id', async (request: Request, response: Response) => {
  try {
    const taskId = Number(request.params.id);

    if (!Number.isInteger(taskId) || taskId < 1) {
      response.status(400).json({ error: 'Invalid task id' });
      return;
    }

    const task = await updateTaskDetails(taskId, request.body);
    response.json(task);
  } catch (error) {
    if (error instanceof ValidationError) {
      const status = error.message === 'Task not found' ? 404 : 400;
      response.status(status).json({ error: error.message });
      return;
    }

    throw error;
  }
});

taskRouter.delete('/tasks/:id', async (request: Request, response: Response) => {
  try {
    const taskId = Number(request.params.id);

    if (!Number.isInteger(taskId) || taskId < 1) {
      response.status(400).json({ error: 'Invalid task id' });
      return;
    }

    await deleteTaskById(taskId);
    response.status(204).send();
  } catch (error) {
    if (error instanceof ValidationError) {
      response.status(404).json({ error: error.message });
      return;
    }

    throw error;
  }
});
