import { useState, useCallback, type FormEvent } from 'react';
import type { Task, TaskStatus, TaskPriority, UpdateTaskDetailsInput } from '../types/task';
import { TASK_STATUSES } from '../types/task';
import { isOverdue, formatDate } from '../utils/date';

const PRIORITIES: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH'];

interface TaskDetailPanelProps {
  task: Task;
  onClose: () => void;
  onUpdateStatus: (taskId: number, status: TaskStatus) => Promise<void>;
  onUpdateDetails: (taskId: number, input: UpdateTaskDetailsInput) => Promise<Task | null>;
  onDelete: (taskId: number) => Promise<void>;
}

export function TaskDetailPanel({
  task,
  onClose,
  onUpdateStatus,
  onUpdateDetails,
  onDelete,
}: TaskDetailPanelProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const save = useCallback(async () => {
    setSaving(true);
    setError(null);
    const result = await onUpdateDetails(task.id, {
      title: title.trim() || undefined,
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || null,
    });
    setSaving(false);
    if (result) {
      setEditing(false);
    } else {
      setError('Failed to save changes');
    }
  }, [task.id, title, description, priority, dueDate, onUpdateDetails]);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    save();
  };

  const handleDelete = async () => {
    await onDelete(task.id);
    onClose();
  };

  const overdue = isOverdue(task.dueDate, task.status);

  const statusBadgeClass = (s: string) => {
    if (s === 'TODO') return 'bg-amber-100 text-amber-800';
    if (s === 'IN_PROGRESS') return 'bg-sky-100 text-sky-800';
    return 'bg-emerald-100 text-emerald-800';
  };

  return (
    <div
      className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white/90 backdrop-blur-md shadow-2xl z-50 border-l border-outline-variant flex flex-col"
      data-testid="task-detail-panel"
    >
      <header className="flex items-center justify-between px-6 py-4 border-b border-outline-variant">
        <h2 className="text-lg font-semibold text-on-background">Task Details</h2>
        <button
          type="button"
          onClick={onClose}
          className="text-outline hover:text-on-background text-xl transition-colors"
          aria-label="Close panel"
          data-testid="detail-close-btn"
        >
          ×
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {error && <p className="text-sm text-error font-medium bg-error-container/30 px-3 py-2 rounded-lg" data-testid="detail-error">{error}</p>}

        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-1.5">Title</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-3 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/30 focus:outline-none focus:border-primary bg-surface-container-lowest"
                data-testid="detail-title-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-1.5">Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                className="w-full px-3 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/30 focus:outline-none focus:border-primary bg-surface-container-lowest resize-none"
                data-testid="detail-description-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-1.5">Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as TaskPriority)}
                className="w-full px-3 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/30 focus:outline-none focus:border-primary bg-surface-container-lowest"
                data-testid="detail-priority-select"
              >
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-1.5">Due date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full px-3 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/30 focus:outline-none focus:border-primary bg-surface-container-lowest"
                data-testid="detail-duedate-input"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-container transition-colors disabled:opacity-50 font-medium shadow-sm"
                data-testid="detail-save-btn"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => { setEditing(false); setTitle(task.title); setDescription(task.description); setPriority(task.priority); setDueDate(task.dueDate ?? ''); }}
                className="px-4 py-2.5 bg-surface-container text-on-surface-variant rounded-xl hover:bg-surface-container-high transition-colors font-medium"
                data-testid="detail-cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div>
              <h3 className="font-semibold text-base text-on-background" data-testid="detail-title">{task.title}</h3>
              <div className="flex gap-2 mt-2 items-center flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusBadgeClass(task.status)}`}>{task.status}</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-gray-200 text-gray-700">{task.priority}</span>
                {task.dueDate && (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${overdue ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                    {overdue ? '⚠ Overdue ' : 'Due '}{formatDate(task.dueDate)}
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm text-on-surface-variant whitespace-pre-wrap" data-testid="detail-description">{task.description}</p>
            <div className="text-xs text-outline space-y-1">
              <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
              <p>Updated: {new Date(task.updatedAt).toLocaleString()}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-surface-container text-on-surface font-medium rounded-xl hover:bg-surface-container-high transition-colors"
              data-testid="detail-edit-btn"
            >
              Edit
            </button>
          </>
        )}
      </div>

      <div className="border-t border-outline-variant p-4 space-y-3 bg-surface-container-low">
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">Move to status</label>
          <select
            value={task.status}
            onChange={e => onUpdateStatus(task.id, e.target.value as TaskStatus)}
            className="w-full px-3 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/30 focus:outline-none focus:border-primary bg-surface-container-lowest"
            data-testid="detail-status-select"
          >
            {(TASK_STATUSES as readonly TaskStatus[]).filter(s => s !== task.status).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
            <option value={task.status} disabled>Current: {task.status}</option>
          </select>
        </div>

        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="w-full px-4 py-2.5 bg-error-container text-on-error-container rounded-xl hover:bg-red-100 transition-colors font-medium"
            data-testid="detail-delete-btn"
          >
            Delete Task
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleDelete}
              className="flex-1 px-4 py-2.5 bg-error text-white rounded-xl hover:bg-red-700 transition-colors font-medium"
              data-testid="detail-confirm-delete-btn"
            >
              Confirm Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="flex-1 px-4 py-2.5 bg-surface-container text-on-surface-variant rounded-xl hover:bg-surface-container-high transition-colors font-medium"
              data-testid="detail-cancel-delete-btn"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
