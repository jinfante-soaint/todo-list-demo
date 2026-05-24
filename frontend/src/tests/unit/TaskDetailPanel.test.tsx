import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskDetailPanel } from '../../components/TaskDetailPanel';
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

const defaultProps = {
  task: makeTask(),
  onClose: vi.fn(),
  onUpdateStatus: vi.fn().mockResolvedValue(undefined),
  onUpdateDetails: vi.fn().mockResolvedValue(makeTask()),
  onDelete: vi.fn().mockResolvedValue(undefined),
};

describe('TaskDetailPanel', () => {
  it('renders task details in view mode', () => {
    render(<TaskDetailPanel {...defaultProps} />);

    expect(screen.getByTestId('task-detail-panel')).toBeInTheDocument();
    expect(screen.getByTestId('detail-title')).toHaveTextContent('Write spec');
    expect(screen.getByTestId('detail-description')).toHaveTextContent('Write the backend spec');
    expect(screen.getByTestId('detail-edit-btn')).toBeInTheDocument();
    expect(screen.getByTestId('detail-delete-btn')).toBeInTheDocument();
    expect(screen.getByTestId('detail-status-select')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<TaskDetailPanel {...defaultProps} onClose={onClose} />);

    fireEvent.click(screen.getByTestId('detail-close-btn'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('switches to edit mode when Edit is clicked', async () => {
    render(<TaskDetailPanel {...defaultProps} />);

    await fireEvent.click(screen.getByTestId('detail-edit-btn'));

    expect(screen.getByTestId('detail-title-input')).toBeInTheDocument();
    expect(screen.getByTestId('detail-save-btn')).toBeInTheDocument();
    expect(screen.getByTestId('detail-cancel-btn')).toBeInTheDocument();
  });

  it('calls onUpdateDetails when Save is clicked in edit mode', async () => {
    const onUpdateDetails = vi.fn().mockResolvedValue(makeTask({ title: 'Updated' }));
    const user = userEvent.setup();
    render(<TaskDetailPanel {...defaultProps} onUpdateDetails={onUpdateDetails} />);

    await user.click(screen.getByTestId('detail-edit-btn'));
    await user.clear(screen.getByTestId('detail-title-input'));
    await user.type(screen.getByTestId('detail-title-input'), 'Updated');
    await user.click(screen.getByTestId('detail-save-btn'));

    await waitFor(() => {
      expect(onUpdateDetails).toHaveBeenCalledWith(1, expect.objectContaining({ title: 'Updated' }));
    });
  });

  it('calls onUpdateStatus when a different status is selected', async () => {
    const onUpdateStatus = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<TaskDetailPanel {...defaultProps} onUpdateStatus={onUpdateStatus} />);

    await user.selectOptions(screen.getByTestId('detail-status-select'), 'IN_PROGRESS');

    await waitFor(() => {
      expect(onUpdateStatus).toHaveBeenCalledWith(1, 'IN_PROGRESS');
    });
  });

  it('shows confirmation step when Delete is clicked, then calls onDelete', async () => {
    const onDelete = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<TaskDetailPanel {...defaultProps} onDelete={onDelete} />);

    await user.click(screen.getByTestId('detail-delete-btn'));
    await waitFor(() => {
      expect(screen.getByTestId('detail-confirm-delete-btn')).toBeInTheDocument();
      expect(screen.getByTestId('detail-cancel-delete-btn')).toBeInTheDocument();
    });

    await user.click(screen.getByTestId('detail-confirm-delete-btn'));

    await waitFor(() => {
      expect(onDelete).toHaveBeenCalledWith(1);
    });
  });

  it('cancels delete and hides confirmation buttons', async () => {
    const user = userEvent.setup();
    render(<TaskDetailPanel {...defaultProps} />);

    await user.click(screen.getByTestId('detail-delete-btn'));
    await waitFor(() => {
      expect(screen.getByTestId('detail-confirm-delete-btn')).toBeInTheDocument();
    });

    await user.click(screen.getByTestId('detail-cancel-delete-btn'));

    await waitFor(() => {
      expect(screen.queryByTestId('detail-confirm-delete-btn')).not.toBeInTheDocument();
      expect(screen.getByTestId('detail-delete-btn')).toBeInTheDocument();
    });
  });
});
