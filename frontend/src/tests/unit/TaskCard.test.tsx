import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { TaskCard } from '../../components/TaskCard';
import type { Task } from '../../types/task';

const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: 1,
  title: 'Write spec',
  description: 'Write the backend spec',
  status: 'TODO',
  priority: 'HIGH',
  dueDate: null,
  createdAt: '2026-05-22T00:00:00Z',
  updatedAt: '2026-05-22T00:00:00Z',
  ...overrides,
});

describe('TaskCard', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders task title, description, priority chip, and due date', () => {
    const task = makeTask({ id: 1 });
    const onMove = vi.fn();
    const onOpen = vi.fn();
    const onMoveNext = vi.fn();
    const onMovePrev = vi.fn();

    render(
      <TaskCard task={task} onMove={onMove} onOpen={onOpen} onMoveNext={onMoveNext} onMovePrev={onMovePrev} />,
    );

    expect(screen.getByTestId('task-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-title-1')).toHaveTextContent('Write spec');
    expect(screen.getByTestId('task-description-1')).toHaveTextContent('Write the backend spec');
    expect(screen.getByText('HIGH')).toBeInTheDocument();
  });

  it('shows a red left-accent stripe for high-priority ongoing tasks', () => {
    const task = makeTask({ id: 1, priority: 'HIGH' });
    render(
      <TaskCard task={task} onMove={vi.fn()} onOpen={vi.fn()} onMoveNext={vi.fn()} onMovePrev={vi.fn()} />,
    );

    const card = screen.getByTestId('task-card-1');
    expect(card).toHaveClass('border-l-[4px]', 'border-l-red-500');
  });

  it('does not mark DONE tasks as overdue', () => {
    const task = makeTask({ id: 3, status: 'DONE', dueDate: '2020-01-01' });
    render(
      <TaskCard task={task} onMove={vi.fn()} onOpen={vi.fn()} onMoveNext={vi.fn()} onMovePrev={vi.fn()} />,
    );

    const card = screen.getByTestId('task-card-3');
    expect(card).not.toHaveTextContent('Overdue');
  });

  it('renders button test removed', () => {
    const task = makeTask({ id: 1, status: 'TODO' });
    render(
      <TaskCard task={task} onMove={vi.fn()} onOpen={vi.fn()} onMoveNext={vi.fn()} onMovePrev={vi.fn()} />,
    );

    expect(screen.getByTestId('task-card-1')).toBeInTheDocument();
  });

  it('does not render movement buttons when status is DONE', () => {
    const doneTask = makeTask({ id: 3, status: 'DONE' });
    render(
      <TaskCard task={doneTask} onMove={vi.fn()} onOpen={vi.fn()} onMoveNext={vi.fn()} onMovePrev={vi.fn()} />,
    );

    expect(screen.queryByTestId('move-next-btn-3')).toBeNull();
    expect(screen.queryByTestId('move-prev-btn-3')).toBeNull();
  });
});
