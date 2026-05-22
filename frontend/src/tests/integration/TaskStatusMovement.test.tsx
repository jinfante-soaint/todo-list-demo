import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

function setDefaults() {
  vi.mocked(taskApi.fetchTasks).mockResolvedValue(mockTasks);
  vi.mocked(taskApi.updateTaskStatus).mockImplementation(async (_id: number, input: any) =>
    makeTask({ id: _id, status: input.status }),
  );
  vi.mocked(taskApi.updateTaskDetails).mockResolvedValue(makeTask());
  vi.mocked(taskApi.deleteTask).mockResolvedValue(undefined);
}

afterEach(async () => {
  await new Promise<void>((resolve) => setTimeout(resolve, 10));
  vi.restoreAllMocks();
});

describe('Status movement', () => {
  beforeEach(setDefaults);

  it('moves a task to the next column via the Next button', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());

    await user.click(screen.getByTestId('move-next-btn-1'));

    await waitFor(() => {
      expect(screen.getByTestId('column-in_progress')).toHaveTextContent('Write spec');
    });
  });

  it('restores/keeps the task in its original column on a failed status update', async () => {
    const user = userEvent.setup();
    const errorMsg = 'Update failed';

    vi.mocked(taskApi.updateTaskStatus).mockImplementation(async () => {
      throw new Error(errorMsg);
    });

    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());

    await user.click(screen.getByTestId('move-next-btn-1'));

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toHaveTextContent(errorMsg);
    });
    expect(screen.getByTestId('retry-button')).toBeInTheDocument();

    await user.click(screen.getByTestId('retry-button'));

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).toHaveTextContent('Write spec');
    });
  });

  it('prevents moving NEXT for DONE tasks', async () => {
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('column-done')).toBeInTheDocument());
    const doneCards = screen.getAllByTestId('task-card-3');
    expect(doneCards.length).toBeGreaterThan(0);

    expect(doneCards[0].querySelector('[data-testid="move-next-btn-3"]')).toBeNull();
    expect(doneCards[0].querySelector('[data-testid="move-prev-btn-3"]')).toBeNull();
  });

  it('opens the task detail panel when a task card is clicked', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());
    await user.click(screen.getByTestId('task-card-1'));

    await waitFor(() => {
      expect(screen.getByTestId('task-detail-panel')).toBeInTheDocument();
      expect(screen.getByTestId('detail-title')).toHaveTextContent('Write spec');
    });
  });

  it('closes the detail panel when the close button is clicked', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());
    await user.click(screen.getByTestId('task-card-1'));
    await waitFor(() => expect(screen.getByTestId('task-detail-panel')).toBeInTheDocument());

    await user.click(screen.getByTestId('detail-close-btn'));
    expect(screen.queryByTestId('task-detail-panel')).not.toBeInTheDocument();
  });

  it('edits task details from the detail panel', async () => {
    vi.mocked(taskApi.updateTaskDetails).mockResolvedValue(makeTask({ title: 'Updated task' }));
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());
    await user.click(screen.getByTestId('task-card-1'));
    await waitFor(() => expect(screen.getByTestId('detail-edit-btn')).toBeInTheDocument());

    await user.click(screen.getByTestId('detail-edit-btn'));
    await user.clear(screen.getByTestId('detail-title-input'));
    await user.type(screen.getByTestId('detail-title-input'), 'Updated task');
    await user.click(screen.getByTestId('detail-save-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).toHaveTextContent('Updated task');
    });
    expect(taskApi.updateTaskDetails).toHaveBeenCalledWith(1, expect.objectContaining({ title: 'Updated task' }));
  });

  it('deletes a task from the detail panel', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());
    await user.click(screen.getByTestId('task-card-1'));
    await waitFor(() => expect(screen.getByTestId('detail-delete-btn')).toBeInTheDocument());

    await user.click(screen.getByTestId('detail-delete-btn'));
    await user.click(screen.getByTestId('detail-confirm-delete-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).not.toHaveTextContent('Write spec');
    });
  });

  it('changes task status from the detail panel', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('task-card-1')).toBeInTheDocument());
    await user.click(screen.getByTestId('task-card-1'));
    await waitFor(() => expect(screen.getByTestId('detail-status-select')).toBeInTheDocument());

    await user.selectOptions(screen.getByTestId('detail-status-select'), 'IN_PROGRESS');

    await waitFor(() => {
      expect(screen.getByTestId('column-in_progress')).toHaveTextContent('Write spec');
    });
  });
});
