import type { Task, TaskStatus, TaskPriority } from '../types/task';
import { isOverdue, truncateDescription, formatDate } from '../utils/date';

interface TaskCardProps {
  task: Task;
  onMove: (taskId: number, status: TaskStatus) => void;
  onOpen: (task: Task) => void;
  onMoveNext: () => void;
  onMovePrev: () => void;
}

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  LOW: 'bg-gray-200 text-gray-700',
  MEDIUM: 'bg-blue-100 text-blue-700',
  HIGH: 'bg-red-100 text-red-700',
};

const STATUS_ORDER: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];

export function TaskCard({ task, onMove, onOpen, onMoveNext, onMovePrev }: TaskCardProps) {
  const overdue = isOverdue(task.dueDate, task.status);
  const currentIndex = STATUS_ORDER.indexOf(task.status);
  const canMoveNext = task.status !== 'DONE' && currentIndex < STATUS_ORDER.length - 1;
  const canMovePrev = task.status !== 'DONE' && currentIndex > 0;

  const highPriorityRing = task.priority === 'HIGH' ? 'ring-2 ring-red-400' : '';
  const overdueBg = overdue ? 'bg-red-50 border-red-300' : 'bg-white border-gray-200';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={e => { if (e.key === 'Enter') onOpen(task); }}
      className={`rounded-lg border ${overdueBg} ${highPriorityRing} p-3 cursor-pointer hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-400`}
      data-testid={`task-card-${task.id}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-sm text-gray-900 leading-snug" data-testid={`task-title-${task.id}`}>
          {task.title}
        </h3>
        <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium shrink-0 ${PRIORITY_COLORS[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <p className="text-xs text-gray-600 mb-2 line-clamp-2" data-testid={`task-description-${task.id}`}>
        {truncateDescription(task.description)}
      </p>

      {task.dueDate && (
        <p className={`text-xs mb-2 ${overdue ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
          {overdue ? '⚠ Overdue ' : 'Due '}
          {formatDate(task.dueDate)}
        </p>
      )}

      <div className="flex gap-1 mt-1">
        {canMovePrev && (
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onMovePrev(); }}
            className="text-xs px-2 py-0.5 rounded bg-gray-100 hover:bg-gray-200 text-gray-600"
            aria-label={`Move ${task.title} to previous status`}
            data-testid={`move-prev-btn-${task.id}`}
          >
            ← Prev
          </button>
        )}
        {canMoveNext && (
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onMoveNext(); }}
            className="text-xs px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-600"
            aria-label={`Move ${task.title} to next status`}
            data-testid={`move-next-btn-${task.id}`}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
