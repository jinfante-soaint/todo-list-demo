import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { KanbanColumn } from '../../components/KanbanColumn';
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

describe('KanbanColumn', () => {
  it('renders column title with task count', () => {
    render(
      <KanbanColumn
        title="TODO"
        tasks={[makeTask({ id: 1 }), makeTask({ id: 2 })]}
        onMove={vi.fn()}
        onOpenTask={vi.fn()}
        onMoveTaskNext={vi.fn()}
        onMoveTaskPrev={vi.fn()}
      />,
    );

    expect(screen.getByTestId('column-todo')).toBeInTheDocument();
    expect(screen.getByText('TODO')).toBeInTheDocument();
    expect(screen.getByTestId('column-todo')).toHaveTextContent('2');
  });

  it('renders empty-state message when no tasks', () => {
    render(
      <KanbanColumn
        title="TODO"
        tasks={[]}
        onMove={vi.fn()}
        onOpenTask={vi.fn()}
        onMoveTaskNext={vi.fn()}
        onMoveTaskPrev={vi.fn()}
      />,
    );

    expect(screen.getByTestId('empty-column-message')).toHaveTextContent('No tasks');
  });

  it('renders all task cards passed as children', () => {
    render(
      <KanbanColumn
        title="TODO"
        tasks={[makeTask({ id: 1, title: 'Task A' }), makeTask({ id: 2, title: 'Task B' })]}
        onMove={vi.fn()}
        onOpenTask={vi.fn()}
        onMoveTaskNext={vi.fn()}
        onMoveTaskPrev={vi.fn()}
      />,
    );

    expect(screen.getByTestId('task-title-1')).toHaveTextContent('Task A');
    expect(screen.getByTestId('task-title-2')).toHaveTextContent('Task B');
  });
});
