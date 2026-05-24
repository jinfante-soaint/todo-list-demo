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
    if (s === 'TODO') return 'bg-primary-fixed text-on-primary-fixed-variant';
    if (s === 'IN_PROGRESS') return 'bg-orange-100 text-orange-800';
    return 'bg-emerald-100 text-emerald-800';
  };

  const priorityBadgeClass = (p: string) => {
    if (p === 'HIGH') return 'bg-red-50 text-red-700 ring-1 ring-red-200';
    if (p === 'MEDIUM') return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200';
    return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111827]/35 backdrop-blur-sm"
      data-testid="task-detail-panel"
    >
      <div className="flex h-full w-full flex-col border-l border-[#e4e7f4] bg-white shadow-[0_30px_90px_rgba(15,23,42,0.28)] sm:w-[460px]">
        <header className="flex items-center justify-between border-b border-[#e7eaf5] px-6 py-5">
          <span className={`rounded-full px-3 py-1.5 text-xs font-black uppercase tracking-[0.12em] ${statusBadgeClass(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
          <div className="flex items-center gap-2">
            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="grid h-10 w-10 place-items-center rounded-2xl bg-surface-container-low text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-background"
                aria-label="Edit task"
                data-testid="detail-edit-btn"
              >
                ✎
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-2xl bg-surface-container-low text-xl font-semibold text-outline transition-colors hover:bg-surface-container hover:text-on-background"
              aria-label="Close panel"
              data-testid="detail-close-btn"
            >
              ×
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {error && <p className="mb-5 rounded-2xl bg-error-container/60 px-4 py-3 text-sm font-semibold text-on-error-container" data-testid="detail-error">{error}</p>}

          {editing ? (
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-on-background">Title</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                data-testid="detail-title-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold text-on-background">Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                className="w-full resize-none rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm leading-6 shadow-inner outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                data-testid="detail-description-input"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-on-background">Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as TaskPriority)}
                className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                data-testid="detail-priority-select"
              >
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold text-on-background">Due date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                data-testid="detail-duedate-input"
              />
            </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="rounded-2xl bg-primary px-5 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-container disabled:opacity-50"
                data-testid="detail-save-btn"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => { setEditing(false); setTitle(task.title); setDescription(task.description); setPriority(task.priority); setDueDate(task.dueDate ?? ''); }}
                className="rounded-2xl bg-surface-container-low px-5 py-3 font-bold text-on-surface-variant transition-colors hover:bg-surface-container"
                data-testid="detail-cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-black leading-tight tracking-tight text-on-background" data-testid="detail-title">{task.title}</h3>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1.5 text-xs font-black uppercase ${priorityBadgeClass(task.priority)}`}>{task.priority}</span>
                {task.dueDate && (
                  <span className={`rounded-full px-3 py-1.5 text-xs font-black ${overdue ? 'bg-red-50 text-red-700 ring-1 ring-red-200' : 'bg-surface-container-low text-on-surface-variant'}`}>
                    {overdue ? '⚠ Overdue ' : 'Due '}{formatDate(task.dueDate)}
                  </span>
                )}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-[#e7eaf5] bg-surface-container-lowest p-5 shadow-sm">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-outline">Description</p>
              <p className="whitespace-pre-wrap text-sm leading-7 text-on-surface-variant" data-testid="detail-description">{task.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-3xl bg-surface-container-low p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-outline">Created</p>
                <p className="mt-2 text-sm font-semibold text-on-background">{new Date(task.createdAt).toLocaleString()}</p>
              </div>
              <div className="rounded-3xl bg-surface-container-low p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-outline">Updated</p>
                <p className="mt-2 text-sm font-semibold text-on-background">{new Date(task.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
        </div>

      <div className="space-y-4 border-t border-[#e7eaf5] bg-surface-container-low/70 p-5">
        <div>
          <label className="mb-2 block text-sm font-bold text-on-background">Move to status</label>
          <select
            value={task.status}
            onChange={e => onUpdateStatus(task.id, e.target.value as TaskStatus)}
            className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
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
            className="w-full rounded-2xl bg-error-container px-4 py-3 font-bold text-on-error-container transition-colors hover:bg-red-100"
            data-testid="detail-delete-btn"
          >
            Delete Task
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleDelete}
              className="flex-1 rounded-2xl bg-error px-4 py-3 font-bold text-white transition-colors hover:bg-red-700"
              data-testid="detail-confirm-delete-btn"
            >
              Confirm Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="flex-1 rounded-2xl bg-white px-4 py-3 font-bold text-on-surface-variant transition-colors hover:bg-surface-container"
              data-testid="detail-cancel-delete-btn"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
