import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { KanbanPage } from '../../pages/KanbanPage';
import * as taskApi from '../../services/taskApi';

vi.mock('../../services/taskApi');

const makeTask = (overrides: Partial<any> = {}) => ({
  id: 1,
  title: 'Write spec',
  description: 'Write the backend spec',
  status: 'TODO' as const,
  priority: 'HIGH' as const,
  dueDate: null,
  createdAt: '2026-05-22T00:00:00Z',
  updatedAt: '2026-05-22T00:00:00Z',
  ...overrides,
});

const mockTasks = [
  makeTask(),
  makeTask({ id: 2, title: 'Implement board', status: 'IN_PROGRESS', priority: 'MEDIUM', dueDate: '2026-06-01' }),
  makeTask({ id: 3, title: 'Done task', status: 'DONE', priority: 'LOW', dueDate: '2025-01-01' }),
];

afterEach(async () => {
  await new Promise<void>((resolve) => setTimeout(resolve, 10));
  vi.restoreAllMocks();
});

describe('KanbanPage', () => {
  it('loads tasks and shows three columns', async () => {
    vi.mocked(taskApi.fetchTasks).mockResolvedValue(mockTasks);
    render(<KanbanPage />);

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).toBeInTheDocument();
      expect(screen.getByTestId('column-in_progress')).toBeInTheDocument();
      expect(screen.getByTestId('column-done')).toBeInTheDocument();
    });
  });

  it('groups tasks into the correct columns', async () => {
    vi.mocked(taskApi.fetchTasks).mockResolvedValue(mockTasks);
    render(<KanbanPage />);

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).toBeInTheDocument();
    });
    expect(screen.getByTestId('column-todo')).toHaveTextContent('Write spec');
    expect(screen.getByTestId('column-in_progress')).toHaveTextContent('Implement board');
    expect(screen.getByTestId('column-done')).toHaveTextContent('Done task');
  });

  it('shows empty-state message when a column has no tasks', async () => {
    vi.mocked(taskApi.fetchTasks).mockResolvedValue([makeTask({ id: 1 })]);

    render(<KanbanPage />);

    await waitFor(() => {
      const messages = screen.getAllByTestId('empty-column-message');
      expect(messages.length).toBeGreaterThanOrEqual(1);
      expect(messages[0]).toHaveTextContent('No tasks');
    });
  });

  it('shows loading state while tasks are loading', () => {
    vi.mocked(taskApi.fetchTasks).mockImplementation(() => new Promise(() => {}));

    render(<KanbanPage />);
    expect(screen.getByTestId('loading-message')).toBeInTheDocument();
  });

  it('shows error state and retry button when fetch fails', async () => {
    vi.mocked(taskApi.fetchTasks).mockRejectedValue(new Error('Network error'));
    render(<KanbanPage />);

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toHaveTextContent('Network error');
      expect(screen.getByTestId('retry-button')).toBeInTheDocument();
    });
  });
});
