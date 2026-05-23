import type { Task, TaskStatus, TaskPriority } from '../types/task';
import { isOverdue, truncateDescription, formatDate } from '../utils/date';
import { useDraggable } from '@dnd-kit/core';

interface TaskCardProps {
  task: Task;
  onMove: (taskId: number, status: TaskStatus) => void;
  onOpen: (task: Task) => void;
  onMoveNext: () => void;
  onMovePrev: () => void;
}

const PRIORITY_COLORS: Record<TaskPriority, { chip: string; ring: string }> = {
  LOW:    { chip: 'bg-gray-200 text-gray-700', ring: 'ring-gray-300' },
  MEDIUM: { chip: 'bg-blue-100 text-blue-700', ring: 'ring-blue-300' },
  HIGH:   { chip: 'bg-red-100 text-red-700',   ring: 'ring-red-400' },
};

export function TaskCard({ task, onMove, onOpen, onMoveNext, onMovePrev }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `task-${task.id}`,
    data: { taskId: task.id },
  });

  const overdue = isOverdue(task.dueDate, task.status);
  const isDone = task.status === 'DONE';
  const priority = PRIORITY_COLORS[task.priority];

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={e => { if (e.key === 'Enter') onOpen(task); }}
      className={`
        ${task.priority === 'HIGH' && !isDone ? 'border-l-[4px] border-l-red-500' : 'border border-gray-200'}
        shadow-[0px_4px_20px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/40
      `}
      data-testid={`task-card-${task.id}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-sm text-on-background leading-snug" data-testid={`task-title-${task.id}`}>
          {task.title}
        </h3>
        <span className={`text-[10px] leading-tight px-1.5 py-0.5 rounded-full font-semibold shrink-0 ${priority.chip}`}>
          {task.priority}
        </span>
      </div>

      <p className="text-xs text-on-surface-variant mb-2 line-clamp-2" data-testid={`task-description-${task.id}`}>
        {truncateDescription(task.description)}
      </p>

      {task.dueDate && (
        <p className={`text-[10px] mb-2 font-medium ${overdue && !isDone ? 'text-red-600' : 'text-gray-500'}`}>
          {overdue && !isDone ? '⚠ Overdue ' : 'Due '}
          {formatDate(task.dueDate)}
        </p>
      )}

      {!isDone && (
        <div className="flex gap-1 mt-1">
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onMovePrev(); }}
            className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            aria-label={`Move ${task.title} to previous status`}
            data-testid={`move-prev-btn-${task.id}`}
          >
            ←
          </button>
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onMoveNext(); }}
            className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
            aria-label={`Move ${task.title} to next status`}
            data-testid={`move-next-btn-${task.id}`}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
