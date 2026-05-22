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
