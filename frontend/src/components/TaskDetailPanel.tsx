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

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white shadow-2xl z-50 border-l border-gray-200 flex flex-col" data-testid="task-detail-panel">
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Task Details</h2>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl"
          aria-label="Close panel"
          data-testid="detail-close-btn"
        >
          ×
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {error && <p className="text-sm text-red-600" data-testid="detail-error">{error}</p>}

        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                data-testid="detail-title-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                data-testid="detail-description-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as TaskPriority)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                data-testid="detail-priority-select"
              >
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                data-testid="detail-duedate-input"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                data-testid="detail-save-btn"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => { setEditing(false); setTitle(task.title); setDescription(task.description); setPriority(task.priority); setDueDate(task.dueDate ?? ''); }}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
                data-testid="detail-cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div>
              <h3 className="font-semibold text-base text-gray-900" data-testid="detail-title">{task.title}</h3>
              <div className="flex gap-2 mt-2 items-center">
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">{task.status}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">{task.priority}</span>
                {task.dueDate && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${overdue ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                    {overdue ? '⚠ Overdue ' : 'Due '}{formatDate(task.dueDate)}
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm text-gray-600 whitespace-pre-wrap" data-testid="detail-description">{task.description}</p>
            <div className="text-xs text-gray-400 space-y-1">
              <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
              <p>Updated: {new Date(task.updatedAt).toLocaleString()}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200"
              data-testid="detail-edit-btn"
            >
              Edit
            </button>
          </>
        )}
      </div>

      <div className="border-t border-gray-200 p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Move to status</label>
          <select
            value={task.status}
            onChange={e => onUpdateStatus(task.id, e.target.value as TaskStatus)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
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
            className="w-full px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100"
            data-testid="detail-delete-btn"
          >
            Delete Task
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleDelete}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              data-testid="detail-confirm-delete-btn"
            >
              Confirm Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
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
