import type { Pool } from 'pg';
import { getPool } from '../db';
import type { TaskRow, TaskStatus, TaskPriority, ValidCreateTaskInput } from '../entities/task';

function client(pool?: Pool): Pool {
  return pool ?? getPool();
}

export async function createTask(input: ValidCreateTaskInput, pool?: Pool): Promise<TaskRow> {
  const result = await client(pool).query<TaskRow>(
    `
      INSERT INTO tasks (title, description, status, priority, due_date)
      VALUES ($1, $2, 'TODO', $3, $4)
      RETURNING id, title, description, status, priority, due_date, created_at, updated_at
    `,
    [input.title, input.description, input.priority, input.dueDate],
  );

  return result.rows[0];
}

export async function listTasks(pool?: Pool): Promise<TaskRow[]> {
  const result = await client(pool).query<TaskRow>(
    `
      SELECT id, title, description, status, priority, due_date, created_at, updated_at
      FROM tasks
      ORDER BY created_at DESC, id DESC
    `,
  );

  return result.rows;
}

export async function findTaskById(id: number, pool?: Pool): Promise<TaskRow | null> {
  const result = await client(pool).query<TaskRow>(
    `
      SELECT id, title, description, status, priority, due_date, created_at, updated_at
      FROM tasks
      WHERE id = $1
    `,
    [id],
  );

  return result.rows[0] ?? null;
}

export async function updateTaskStatus(
  id: number,
  status: TaskStatus,
  pool?: Pool,
): Promise<TaskRow | null> {
  const result = await client(pool).query<TaskRow>(
    `
      UPDATE tasks
      SET status = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING id, title, description, status, priority, due_date, created_at, updated_at
    `,
    [status, id],
  );

  return result.rows[0] ?? null;
}

export async function updateTask(
  id: number,
  title: string,
  description: string,
  priority: TaskPriority,
  dueDate: string | null,
  pool?: Pool,
): Promise<TaskRow | null> {
  const result = await client(pool).query<TaskRow>(
    `
      UPDATE tasks
      SET title = $1, description = $2, priority = $3, due_date = $4, updated_at = NOW()
      WHERE id = $5
      RETURNING id, title, description, status, priority, due_date, created_at, updated_at
    `,
    [title, description, priority, dueDate, id],
  );

  return result.rows[0] ?? null;
}

export async function deleteTask(id: number, pool?: Pool): Promise<boolean> {
  const result = await client(pool).query('DELETE FROM tasks WHERE id = $1', [id]);

  return (result.rowCount ?? 0) > 0;
}
