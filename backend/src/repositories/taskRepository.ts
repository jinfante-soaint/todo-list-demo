import type { Pool } from 'pg';
import { getPool } from '../db';
import type { TaskRow, ValidCreateTaskInput } from '../entities/task';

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
