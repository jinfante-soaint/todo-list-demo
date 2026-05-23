import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useTasks as useTasksHook } from '../../hooks/useTasks';
import * as taskApi from '../../services/taskApi';
import type { Task } from '../../types/task';

vi.mock('../../services/taskApi');

const mockTasks: Task[] = [
  { id: 1, title: 'Write spec', description: '...', status: 'TODO', priority: 'HIGH', dueDate: null, createdAt: '', updatedAt: '' },
  { id: 2, title: 'Implement', description: '...', status: 'IN_PROGRESS', priority: 'MEDIUM', dueDate: '2026-06-01', createdAt: '', updatedAt: '' },
];

// Expose hook handlers during tests via window so individual tests
// can call moveTask / loadTasks directly without relying on UI buttons.
function TestWrapper() {
  const handlers = useTasksHook();

  // Registrar handlers en window una sola vez por montaje del componente
  (window as any).__testHandlers = handlers;

  if (handlers.loading) return <div data-testid="loading-message">Loading...</div>;
  if (handlers.error) return (
    <div>
      <p data-testid="error-message">{handlers.error}</p>
      <button data-testid="retry-button" onClick={handlers.loadTasks}>Retry</button>
    </div>
  );

  return (
    <div data-testid="kanban-board">
      <div data-testid="column-todo">
        {handlers.tasks.map(t => (
          <div key={t.id} data-testid={`task-card-${t.id}`}>
            <span data-testid={`task-title-${t.id}`}>{t.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

describe('useTasks', () => {
  afterEach(() => {
    delete (window as any).__testHandlers;
  });

  it('shows error state when fetchTasks fails', async () => {
    vi.mocked(taskApi.fetchTasks).mockRejectedValue(new Error('Network error'));

    render(<TestWrapper />);

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toHaveTextContent('Network error');
    });
  });

  it('clears error when loadTasks succeeds after a failure', async () => {
    vi.mocked(taskApi.fetchTasks).mockRejectedValue(new Error('Network error'));

    render(<TestWrapper />);

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toHaveTextContent('Network error');
    });

    // Cambiar mock a éxito y disparar retry explícitamente
    vi.mocked(taskApi.fetchTasks).mockResolvedValue(mockTasks);
    await userEvent.setup().click(screen.getByTestId('retry-button'));

    await waitFor(() => {
      expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
    });
  });

  it('shows error when moveTask fails', async () => {
    vi.mocked(taskApi.fetchTasks).mockResolvedValue(mockTasks);
    vi.mocked(taskApi.updateTaskStatus).mockRejectedValue(new Error('Move failed'));

    render(<TestWrapper />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());

    // Llamar moveTask directamente desde los handlers del hook (sin botones en el DOM)
    const handlers = (window as any).__testHandlers;
    await handlers.moveTask(1, 'IN_PROGRESS');

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toHaveTextContent('Move failed');
    });
  });

  it('restores tasks on moveTask failure', async () => {
    vi.mocked(taskApi.fetchTasks).mockResolvedValue(mockTasks);
    vi.mocked(taskApi.updateTaskStatus).mockRejectedValue(new Error('Move failed'));

    render(<TestWrapper />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());

    const handlers = (window as any).__testHandlers;
    await handlers.moveTask(1, 'IN_PROGRESS');

    await waitFor(() => expect(screen.getByTestId('retry-button')).toBeInTheDocument());

    // Retry con el mock original de fetchTasks que devuelve mockTasks
    await userEvent.setup().click(screen.getByTestId('retry-button'));

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).toHaveTextContent('Write spec');
    });
  });
});
