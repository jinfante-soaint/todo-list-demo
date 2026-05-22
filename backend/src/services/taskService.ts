import type { Pool } from 'pg';
import { createTask as insertTask, listTasks as findTasks } from '../repositories/taskRepository';
import { TASK_PRIORITIES, type CreateTaskInput, type TaskPriority, type TaskResponse, type TaskRow, type ValidCreateTaskInput } from '../entities/task';

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/;

function isTaskPriority(value: unknown): value is TaskPriority {
  return typeof value === 'string' && TASK_PRIORITIES.includes(value as TaskPriority);
}

function isValidDateOnly(value: string): boolean {
  if (!dateOnlyPattern.test(value)) {
    return false;
  }

  const [yearPart, monthPart, dayPart] = value.split('-');
  const year = Number(yearPart);
  const month = Number(monthPart);
  const day = Number(dayPart);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function toDateOnly(value: Date | string | null): string | null {
  if (value === null) {
    return null;
  }

  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return value.slice(0, 10);
}

function toIsoString(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString();
  }

  return new Date(value).toISOString();
}

export function toTaskResponse(row: TaskRow): TaskResponse {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    status: row.status,
    priority: row.priority,
    dueDate: toDateOnly(row.due_date),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

export function validateCreateTaskInput(input: CreateTaskInput): ValidCreateTaskInput {
  if (Object.prototype.hasOwnProperty.call(input, 'status')) {
    throw new ValidationError('Status cannot be provided when creating a task');
  }

  if (typeof input.title !== 'string' || input.title.trim().length === 0) {
    throw new ValidationError('Title is required');
  }

  if (input.title.trim().length > 255) {
    throw new ValidationError('Title must be at most 255 characters');
  }

  if (typeof input.description !== 'string' || input.description.trim().length === 0) {
    throw new ValidationError('Description is required');
  }

  if (!isTaskPriority(input.priority)) {
    throw new ValidationError('Priority must be LOW, MEDIUM, or HIGH');
  }

  if (input.dueDate === undefined || input.dueDate === null || input.dueDate === '') {
    return {
      title: input.title.trim(),
      description: input.description.trim(),
      priority: input.priority,
      dueDate: null,
    };
  }

  if (typeof input.dueDate !== 'string' || !isValidDateOnly(input.dueDate)) {
    throw new ValidationError('Due date must use YYYY-MM-DD format');
  }

  return {
    title: input.title.trim(),
    description: input.description.trim(),
    priority: input.priority,
    dueDate: input.dueDate,
  };
}

export async function createTask(input: CreateTaskInput, pool?: Pool): Promise<TaskResponse> {
  const validInput = validateCreateTaskInput(input);
  const row = await insertTask(validInput, pool);

  return toTaskResponse(row);
}

export async function listTasks(pool?: Pool): Promise<TaskResponse[]> {
  const rows = await findTasks(pool);
  return rows.map(toTaskResponse);
}
