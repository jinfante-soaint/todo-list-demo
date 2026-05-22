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
  vi.mocked(taskApi.createTask).mockImplementation(async (input: any) =>
    makeTask({ id: 4, title: input.title || 'New task', status: 'TODO', priority: input.priority, dueDate: input.dueDate }),
  );
  vi.mocked(taskApi.updateTaskStatus).mockImplementation(async (_id: number, input: any) =>
    makeTask({ id: _id, status: input.status }),
  );
  vi.mocked(taskApi.updateTaskDetails).mockResolvedValue(makeTask({ title: 'Write spec' }));
  vi.mocked(taskApi.deleteTask).mockResolvedValue(undefined);
}

afterEach(async () => {
  await new Promise<void>((resolve) => setTimeout(resolve, 10));
  vi.restoreAllMocks();
});

describe('Task creation', () => {
  beforeEach(setDefaults);

  it('opens modal when +New Task is clicked and closes on cancel', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('open-create-modal-btn')).toBeInTheDocument());

    await user.click(screen.getByTestId('open-create-modal-btn'));
    expect(screen.getByTestId('task-modal')).toBeInTheDocument();

    await user.click(screen.getByTestId('modal-cancel-btn'));
    expect(screen.queryByTestId('task-modal')).not.toBeInTheDocument();
  });

  it('prevents submission when required fields are empty', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('open-create-modal-btn')).toBeInTheDocument());
    await user.click(screen.getByTestId('open-create-modal-btn'));
    await user.click(screen.getByTestId('modal-submit-btn'));

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
      expect(screen.getByText('Description is required')).toBeInTheDocument();
    });
  });

  it('creates a task and shows it in the TODO column', async () => {
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('open-create-modal-btn')).toBeInTheDocument());
    await user.click(screen.getByTestId('open-create-modal-btn'));
    await user.type(screen.getByTestId('modal-title-input'), 'New task');
    await user.type(screen.getByTestId('modal-description-input'), 'A new task description');
    await user.click(screen.getByTestId('modal-submit-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('column-todo')).toHaveTextContent('New task');
    });
  });

  it('shows backend error message and keeps modal open on failure', async () => {
    vi.mocked(taskApi.createTask).mockRejectedValue(new Error('Backend error'));
    const user = userEvent.setup();
    render(<KanbanPage />);

    await waitFor(() => expect(screen.getByTestId('open-create-modal-btn')).toBeInTheDocument());

    await user.click(screen.getByTestId('open-create-modal-btn'));
    await user.type(screen.getByTestId('modal-title-input'), 'Fail task');
    await user.type(screen.getByTestId('modal-description-input'), 'Will fail');
    await user.click(screen.getByTestId('modal-submit-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toHaveTextContent('Backend error');
    });
    expect(screen.getByTestId('task-modal')).toBeInTheDocument();
  });
});
