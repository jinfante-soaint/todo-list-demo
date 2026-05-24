import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskFormModal } from '../../components/TaskFormModal';

const defaultProps = {
  isOpen: true,
  onClose: vi.fn(),
  onSubmit: vi.fn().mockResolvedValue(true),
  error: null,
  setError: vi.fn(),
};

describe('TaskFormModal', () => {
  it('does not render when isOpen is false', () => {
    const { container } = render(<TaskFormModal {...defaultProps} isOpen={false} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders all form fields when open', () => {
    render(<TaskFormModal {...defaultProps} />);

    expect(screen.getByTestId('task-modal')).toBeInTheDocument();
    expect(screen.getByTestId('modal-title-input')).toBeInTheDocument();
    expect(screen.getByTestId('modal-description-input')).toBeInTheDocument();
    expect(screen.getByTestId('modal-priority-select')).toBeInTheDocument();
    expect(screen.getByTestId('modal-duedate-input')).toBeInTheDocument();
    expect(screen.getByTestId('modal-submit-btn')).toBeInTheDocument();
    expect(screen.getByTestId('modal-cancel-btn')).toBeInTheDocument();
  });

  it('calls onClose when Cancel is clicked', async () => {
    const onClose = vi.fn();
    render(<TaskFormModal {...defaultProps} onClose={onClose} />);

    await fireEvent.click(screen.getByTestId('modal-cancel-btn'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows validation errors when submitting with empty fields', async () => {
    const user = userEvent.setup();
    render(<TaskFormModal {...defaultProps} />);

    await user.click(screen.getByTestId('modal-submit-btn'));

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
      expect(screen.getByText('Description is required')).toBeInTheDocument();
    });
  });

  it('calls onSubmit with form values when submitting valid data', async () => {
    const onSubmit = vi.fn().mockResolvedValue(true);
    const user = userEvent.setup();
    render(<TaskFormModal {...defaultProps} onSubmit={onSubmit} />);

    await user.type(screen.getByTestId('modal-title-input'), 'New task');
    await user.type(screen.getByTestId('modal-description-input'), 'A description');
    await user.click(screen.getByTestId('modal-submit-btn'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        title: 'New task',
        description: 'A description',
        priority: 'MEDIUM',
        dueDate: null,
      });
    });
  });

  it('shows error message when error prop is set', () => {
    render(<TaskFormModal {...defaultProps} error="Something went wrong" />);

    expect(screen.getByTestId('modal-error')).toHaveTextContent('Something went wrong');
  });

  it('disables submit button while submitting', async () => {
    const onSubmit = vi.fn(
      () => new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 100)),
    );
    const user = userEvent.setup();
    render(<TaskFormModal {...defaultProps} onSubmit={onSubmit} />);

    await user.type(screen.getByTestId('modal-title-input'), 'Task');
    await user.type(screen.getByTestId('modal-description-input'), 'Desc');
    await user.click(screen.getByTestId('modal-submit-btn'));

    expect(screen.getByTestId('modal-submit-btn')).toBeDisabled();
  });
});
