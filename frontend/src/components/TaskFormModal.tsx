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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-md" data-testid="task-modal">
      <div className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/60 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.25)]" role="dialog" aria-label="Create task">
        <div className="flex items-start justify-between border-b border-[#e7eaf5] px-6 py-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">TaskFlow AI</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-on-background">New Task</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="grid h-10 w-10 place-items-center rounded-2xl bg-surface-container-low text-xl font-semibold text-outline transition-colors hover:bg-surface-container hover:text-on-background"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {error && <p className="mx-6 mt-5 rounded-2xl bg-error-container/70 px-4 py-3 text-sm font-semibold text-on-error-container" data-testid="modal-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="task-title" className="block text-sm font-bold text-on-background">Title</label>
                <span className="text-xs text-outline">{title.length}/255</span>
              </div>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={255}
              placeholder="e.g. Review OpenSpec artifacts"
              className={`w-full rounded-2xl border bg-surface-container-lowest px-4 py-3 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${titleError ? 'border-red-400' : 'border-outline-variant'}`}
              data-testid="modal-title-input"
            />
            {titleError && <p className="text-xs text-red-500 mt-1">{titleError}</p>}
          </div>

          <div>
            <label htmlFor="task-desc" className="mb-1.5 block text-sm font-bold text-on-background">Description</label>
            <textarea
              id="task-desc"
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={4}
              placeholder="Add enough detail so the task is clear."
              className={`w-full resize-none rounded-2xl border bg-surface-container-lowest px-4 py-3 text-sm leading-6 shadow-inner outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${descError ? 'border-red-400' : 'border-outline-variant'}`}
              data-testid="modal-description-input"
            />
            {descError && <p className="text-xs text-red-500 mt-1">{descError}</p>}
          </div>

            <div className="grid gap-5 sm:grid-cols-[1fr_220px]">
              <div>
                <label htmlFor="task-priority" className="mb-1.5 block text-sm font-bold text-on-background">Priority</label>
                <div className={`grid grid-cols-3 overflow-hidden rounded-2xl border bg-surface-container-lowest p-1 ${priorityError ? 'border-red-400' : 'border-outline-variant'}`}>
                  {PRIORITIES.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
                        priority === p
                          ? p === 'HIGH'
                            ? 'bg-red-500 text-white shadow-sm'
                            : p === 'MEDIUM'
                              ? 'bg-amber-400 text-white shadow-sm'
                              : 'bg-emerald-500 text-white shadow-sm'
                          : 'text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={e => setPriority(e.target.value as TaskPriority)}
                  className="sr-only"
                  data-testid="modal-priority-select"
                  aria-label="Priority"
                >
                  {PRIORITIES.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {priorityError && <p className="text-xs text-red-500 mt-1">{priorityError}</p>}
              </div>

              <div>
                <label htmlFor="task-due-date" className="mb-1.5 block text-sm font-bold text-on-background">Due date</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-outline">◷</span>
                  <input
                    id="task-due-date"
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest py-3 pl-10 pr-4 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    data-testid="modal-duedate-input"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#e7eaf5] bg-surface-container-low/60 px-6 py-5">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-2xl px-5 py-3 font-bold text-on-surface-variant transition-colors hover:bg-surface-container"
              data-testid="modal-cancel-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-2xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary-container disabled:opacity-50 disabled:hover:translate-y-0"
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
