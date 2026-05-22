export const TASK_STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'] as const;
export const TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export interface TaskRow {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface TaskResponse {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title?: unknown;
  description?: unknown;
  priority?: unknown;
  dueDate?: unknown;
  status?: unknown;
}

export interface ValidCreateTaskInput {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string | null;
}

export interface UpdateTaskStatusInput {
  status: TaskStatus;
}

export interface ValidUpdateTaskStatusInput {
  status: TaskStatus;
}

export interface UpdateTaskDetailsInput {
  title?: unknown;
  description?: unknown;
  priority?: unknown;
  dueDate?: unknown;
}

export interface ValidUpdateTaskDetailsInput {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
}
