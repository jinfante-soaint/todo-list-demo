import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { Pool } from 'pg';
import { createApp } from '../src/app';
import { setPool } from '../src/db';

const hasDatabaseConfig = Boolean(
  process.env.TEST_DATABASE_URL ||
    process.env.DATABASE_URL ||
    (process.env.DATABASE_HOST && process.env.DATABASE_USERNAME && process.env.DATABASE_PASSWORD),
);
const describeWithDatabase = hasDatabaseConfig ? describe : describe.skip;

let pool: Pool;

async function createTasksTable(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      status VARCHAR(20) NOT NULL,
      priority VARCHAR(10) NOT NULL,
      due_date DATE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      CONSTRAINT tasks_status_check CHECK (status IN ('TODO', 'IN_PROGRESS', 'DONE')),
      CONSTRAINT tasks_priority_check CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH'))
    )
  `);
}

describeWithDatabase('task API', () => {
  const app = createApp();

  beforeAll(async () => {
    pool = new Pool(
      process.env.TEST_DATABASE_URL
        ? { connectionString: process.env.TEST_DATABASE_URL }
        : process.env.DATABASE_URL
          ? { connectionString: process.env.DATABASE_URL }
          : {
              host: process.env.DATABASE_HOST,
              port: Number(process.env.DATABASE_PORT ?? 5432),
              user: process.env.DATABASE_USERNAME,
              password: process.env.DATABASE_PASSWORD,
              database: process.env.DATABASE_NAME ?? 'postgres',
            },
    );
    setPool(pool);
    await createTasksTable();
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE tasks RESTART IDENTITY');
  });

  it('creates a task with required fields and backend-assigned TODO status', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'Write spec', description: 'Create the backend spec', priority: 'HIGH' });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      id: 1,
      title: 'Write spec',
      description: 'Create the backend spec',
      priority: 'HIGH',
      status: 'TODO',
      dueDate: null,
    });
    expect(response.body.createdAt).toEqual(expect.any(String));
    expect(response.body.updatedAt).toEqual(expect.any(String));

    const persisted = await pool.query('SELECT title, description, priority, status, due_date FROM tasks');
    expect(persisted.rows).toHaveLength(1);
    expect(persisted.rows[0]).toMatchObject({
      title: 'Write spec',
      description: 'Create the backend spec',
      priority: 'HIGH',
      status: 'TODO',
      due_date: null,
    });
  });

  it('accepts dueDate in YYYY-MM-DD format and returns it in the same format', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'Ship API', description: 'Persist task due date', priority: 'MEDIUM', dueDate: '2026-05-22' });

    expect(response.status).toBe(201);
    expect(response.body.dueDate).toBe('2026-05-22');
  });

  it.each([
    ['missing title', { description: 'Description', priority: 'LOW' }, 'Title is required'],
    ['blank title', { title: '   ', description: 'Description', priority: 'LOW' }, 'Title is required'],
    ['missing description', { title: 'Title', priority: 'LOW' }, 'Description is required'],
    ['blank description', { title: 'Title', description: '   ', priority: 'LOW' }, 'Description is required'],
    ['missing priority', { title: 'Title', description: 'Description' }, 'Priority must be LOW, MEDIUM, or HIGH'],
    ['invalid priority', { title: 'Title', description: 'Description', priority: 'URGENT' }, 'Priority must be LOW, MEDIUM, or HIGH'],
    ['invalid dueDate', { title: 'Title', description: 'Description', priority: 'LOW', dueDate: '05/22/2026' }, 'Due date must use YYYY-MM-DD format'],
    ['impossible dueDate', { title: 'Title', description: 'Description', priority: 'LOW', dueDate: '2026-02-31' }, 'Due date must use YYYY-MM-DD format'],
    ['client-provided status', { title: 'Title', description: 'Description', priority: 'LOW', status: 'DONE' }, 'Status cannot be provided when creating a task'],
  ])('rejects invalid create payload: %s', async (_caseName, payload, message) => {
    const response = await request(app).post('/api/tasks').send(payload);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: message });

    const persisted = await pool.query('SELECT id FROM tasks');
    expect(persisted.rows).toHaveLength(0);
  });

  it('lists persisted tasks newest first with camelCase fields', async () => {
    await pool.query(
      `
        INSERT INTO tasks (title, description, priority, status, due_date, created_at, updated_at)
        VALUES
          ('Old task', 'Older task description', 'LOW', 'TODO', NULL, '2026-05-20T10:00:00Z', '2026-05-20T10:00:00Z'),
          ('New task', 'Newer task description', 'HIGH', 'TODO', '2026-05-22', '2026-05-22T10:00:00Z', '2026-05-22T10:00:00Z')
      `,
    );

    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0]).toMatchObject({
      title: 'New task',
      description: 'Newer task description',
      priority: 'HIGH',
      status: 'TODO',
      dueDate: '2026-05-22',
    });
    expect(response.body[1]).toMatchObject({
      title: 'Old task',
      description: 'Older task description',
      priority: 'LOW',
      status: 'TODO',
      dueDate: null,
    });
    expect(response.body[0].createdAt).toEqual(expect.any(String));
    expect(response.body[0].updatedAt).toEqual(expect.any(String));
  });

  it('returns an empty list when no tasks exist', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});

describeWithDatabase('task status update API', () => {
  const app = createApp();

  beforeAll(async () => {
    pool = new Pool(
      process.env.TEST_DATABASE_URL
        ? { connectionString: process.env.TEST_DATABASE_URL }
        : process.env.DATABASE_URL
          ? { connectionString: process.env.DATABASE_URL }
          : {
              host: process.env.DATABASE_HOST,
              port: Number(process.env.DATABASE_PORT ?? 5432),
              user: process.env.DATABASE_USERNAME,
              password: process.env.DATABASE_PASSWORD,
              database: process.env.DATABASE_NAME ?? 'postgres',
            },
    );
    setPool(pool);
    await createTasksTable();
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE tasks RESTART IDENTITY');
    await pool.query(
      "INSERT INTO tasks (title, description, status, priority, due_date) VALUES ('Existing task', 'A task to update', 'TODO', 'MEDIUM', NULL)",
    );
  });

  it('updates task status successfully and returns 200 with updated camelCase task data', async () => {
    const response = await request(app).patch('/api/tasks/1/status').send({ status: 'IN_PROGRESS' });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      id: 1,
      title: 'Existing task',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
    });
    expect(response.body.updatedAt).toEqual(expect.any(String));

    const persisted = await pool.query('SELECT status, updated_at FROM tasks WHERE id = $1', [1]);
    expect(persisted.rows[0].status).toBe('IN_PROGRESS');
  });

  it('rejects invalid status with 400 Bad Request', async () => {
    const response = await request(app).patch('/api/tasks/1/status').send({ status: 'URGENT' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid status. Must be TODO, IN_PROGRESS, or DONE.' });

    const persisted = await pool.query('SELECT status FROM tasks WHERE id = $1', [1]);
    expect(persisted.rows[0].status).toBe('TODO');
  });

  it('rejects status update for missing task with 404 Not Found', async () => {
    const response = await request(app).patch('/api/tasks/999/status').send({ status: 'DONE' });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Task not found' });
  });
});

describeWithDatabase('task detail update API', () => {
  const app = createApp();

  beforeAll(async () => {
    pool = new Pool(
      process.env.TEST_DATABASE_URL
        ? { connectionString: process.env.TEST_DATABASE_URL }
        : process.env.DATABASE_URL
          ? { connectionString: process.env.DATABASE_URL }
          : {
              host: process.env.DATABASE_HOST,
              port: Number(process.env.DATABASE_PORT ?? 5432),
              user: process.env.DATABASE_USERNAME,
              password: process.env.DATABASE_PASSWORD,
              database: process.env.DATABASE_NAME ?? 'postgres',
            },
    );
    setPool(pool);
    await createTasksTable();
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE tasks RESTART IDENTITY');
    await pool.query(
      "INSERT INTO tasks (title, description, status, priority, due_date) VALUES ('Existing task', 'A task to update', 'TODO', 'MEDIUM', NULL)",
    );
  });

  it('updates task details successfully and returns 200 with updated camelCase data', async () => {
    const response = await request(app)
      .patch('/api/tasks/1')
      .send({ title: 'Updated title', priority: 'HIGH', dueDate: '2026-06-01' });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      id: 1,
      title: 'Updated title',
      priority: 'HIGH',
      dueDate: '2026-06-01',
    });
    expect(response.body.updatedAt).toEqual(expect.any(String));

    // pg returns date columns as Date objects; compare via .toISOString().slice(0,10)
    const persisted = await pool.query('SELECT title, priority, due_date FROM tasks WHERE id = $1', [1]);
    const persistedRow = persisted.rows[0];
    expect(persistedRow.title).toBe('Updated title');
    expect(persistedRow.priority).toBe('HIGH');
    expect(persistedRow.due_date).toBeInstanceOf(Date);
    expect(persistedRow.due_date.toISOString().slice(0, 10)).toBe('2026-06-01');
  });

  it('rejects invalid detail update payload with 400', async () => {
    const response = await request(app).patch('/api/tasks/1').send({ priority: 'URGENT' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Priority must be LOW, MEDIUM, or HIGH' });

    const persisted = await pool.query('SELECT priority FROM tasks WHERE id = $1', [1]);
    expect(persisted.rows[0].priority).toBe('MEDIUM');
  });

  it('rejects detail update for missing task (no task-id match) even with invalid body remaining consistent', async () => {
    const response = await request(app).patch('/api/tasks/999').send({ title: 'Ghost task' });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Task not found' });
  });
});

describeWithDatabase('task delete API', () => {
  const app = createApp();

  beforeAll(async () => {
    pool = new Pool(
      process.env.TEST_DATABASE_URL
        ? { connectionString: process.env.TEST_DATABASE_URL }
        : process.env.DATABASE_URL
          ? { connectionString: process.env.DATABASE_URL }
          : {
              host: process.env.DATABASE_HOST,
              port: Number(process.env.DATABASE_PORT ?? 5432),
              user: process.env.DATABASE_USERNAME,
              password: process.env.DATABASE_PASSWORD,
              database: process.env.DATABASE_NAME ?? 'postgres',
            },
    );
    setPool(pool);
    await createTasksTable();
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE tasks RESTART IDENTITY');
    await pool.query(
      "INSERT INTO tasks (title, description, status, priority, due_date) VALUES ('Existing task', 'A task to delete', 'TODO', 'LOW', NULL)",
    );
  });

  it('deletes an existing task and returns 204 No Content', async () => {
    const response = await request(app).delete('/api/tasks/1');

    expect(response.status).toBe(204);

    const exists = await pool.query('SELECT id FROM tasks WHERE id = $1', [1]);
    expect(exists.rows).toHaveLength(0);
  });

  it('rejects delete for missing task with 404 Not Found', async () => {
    const response = await request(app).delete('/api/tasks/999');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Task not found' });
  });
});
