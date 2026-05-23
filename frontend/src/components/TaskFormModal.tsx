import { useState, type FormEvent } from 'react';
import type { TaskPriority, CreateTaskInput } from '../types/task';

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (input: CreateTaskInput) => Promise<boolean>;
  error: string | null;
  setError: (error: string | null) => void;
}

const PRIORITIES: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH'];

export function TaskFormModal({ isOpen, onClose, onSubmit, error, setError }: TaskFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [dueDate, setDueDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [titleError, setTitleError] = useState('');
  const [descError, setDescError] = useState('');
  const [priorityError, setPriorityError] = useState('');

  if (!isOpen) return null;

  const reset = () => {
    setTitle('');
    setDescription('');
    setPriority('MEDIUM');
    setDueDate('');
    setError(null);
    setTitleError('');
    setDescError('');
    setPriorityError('');
    setSubmitting(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTitleError('');
    setDescError('');
    setPriorityError('');
    setError(null);

    let valid = true;
    if (!title.trim()) { setTitleError('Title is required'); valid = false; }
    if (!description.trim()) { setDescError('Description is required'); valid = false; }
    if (!PRIORITIES.includes(priority)) { setPriorityError('Select a priority'); valid = false; }

    if (!valid) return;

    setSubmitting(true);
    const input: CreateTaskInput = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: (dueDate || null) as any,
    };
    const ok = await onSubmit(input);
    setSubmitting(false);
    if (ok) handleClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" data-testid="task-modal">
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl p-6 w-full max-w-md" role="dialog" aria-label="Create task">
        <h2 className="text-lg font-semibold mb-4">Create Task</h2>

        {error && <p className="text-sm text-red-600 mb-3" data-testid="modal-error">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="task-title" className="block text-sm font-medium text-on-surface-variant mb-1">Title</label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary/40 focus:outline-none focus:border-primary ${titleError ? 'border-red-400' : 'border-outline-variant'}`}
              data-testid="modal-title-input"
            />
            {titleError && <p className="text-xs text-red-500 mt-1">{titleError}</p>}
          </div>

          <div>
            <label htmlFor="task-desc" className="block text-sm font-medium text-on-surface-variant mb-1">Description</label>
            <textarea
              id="task-desc"
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary/40 focus:outline-none focus:border-primary ${descError ? 'border-red-400' : 'border-outline-variant'}`}
              data-testid="modal-description-input"
            />
            {descError && <p className="text-xs text-red-500 mt-1">{descError}</p>}
          </div>

          <div>
            <label htmlFor="task-priority" className="block text-sm font-medium text-on-surface-variant mb-1">Priority</label>
            <select
              id="task-priority"
              value={priority}
              onChange={e => setPriority(e.target.value as TaskPriority)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary/40 focus:outline-none focus:border-primary ${priorityError ? 'border-red-400' : 'border-outline-variant'}`}
              data-testid="modal-priority-select"
            >
              {PRIORITIES.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            {priorityError && <p className="text-xs text-red-500 mt-1">{priorityError}</p>}
          </div>

          <div>
            <label htmlFor="task-due-date" className="block text-sm font-medium text-on-surface-variant mb-1">Due date (optional)</label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/40 focus:outline-none focus:border-primary"
              data-testid="modal-duedate-input"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors"
              data-testid="modal-cancel-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-container shadow-md hover:shadow-lg transition-all disabled:opacity-50"
              data-testid="modal-submit-btn"
            >
              {submitting ? 'Creating...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
