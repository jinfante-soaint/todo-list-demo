import { useState, useEffect, useCallback } from 'react';
import type { Task, TaskStatus, CreateTaskInput, UpdateTaskStatusInput, UpdateTaskDetailsInput } from '../types/task';
import * as api from '../services/taskApi';

interface UseTasksReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  loadTasks: () => Promise<void>;
  createTask: (input: CreateTaskInput) => Promise<Task | null>;
  moveTask: (taskId: number, status: TaskStatus) => Promise<void>;
  updateTask: (taskId: number, input: UpdateTaskDetailsInput) => Promise<Task | null>;
  deleteTask: (taskId: number) => Promise<void>;
  setError: (error: string | null) => void;
}

export function useTasks(): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const createTaskFn = useCallback(async (input: CreateTaskInput): Promise<Task | null> => {
    try {
      const task = await api.createTask(input);
      setTasks(prev => [task, ...prev]);
      return task;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
      return null;
    }
  }, []);

  const moveTask = useCallback(async (taskId: number, status: TaskStatus) => {
    const previousTasks = tasks;
    setError(null);
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, status } : t)),
    );
    try {
      const updated = await api.updateTaskStatus(taskId, { status });
      setTasks(prev => prev.map(t => (t.id === taskId ? updated : t)));
    } catch (err) {
      setTasks(previousTasks);
      setError(err instanceof Error ? err.message : 'Failed to move task');
    }
  }, [tasks, setError]);

  const updateTask = useCallback(async (taskId: number, input: UpdateTaskDetailsInput): Promise<Task | null> => {
    try {
      const updated = await api.updateTaskDetails(taskId, input);
      setTasks(prev => prev.map(t => (t.id === taskId ? updated : t)));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      return null;
    }
  }, []);

  const deleteTask = useCallback(async (taskId: number) => {
    try {
      await api.deleteTask(taskId);
      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
    }
  }, []);

  return {
    tasks,
    loading,
    error,
    loadTasks,
    createTask: createTaskFn,
    moveTask,
    updateTask,
    deleteTask,
    setError,
  };
}
