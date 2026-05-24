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

const PRIORITY_COLORS: Record<TaskPriority, { chip: string; ring: string; dot: string }> = {
  LOW: { chip: 'bg-emerald-50 text-emerald-700 border-emerald-200', ring: 'ring-emerald-200', dot: 'bg-emerald-400' },
  MEDIUM: { chip: 'bg-amber-50 text-amber-700 border-amber-200', ring: 'ring-amber-200', dot: 'bg-amber-400' },
  HIGH: { chip: 'bg-red-50 text-red-700 border-red-200', ring: 'ring-red-300', dot: 'bg-red-500' },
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
        group relative rounded-[1.35rem] bg-white p-4
        ${task.priority === 'HIGH' && !isDone ? 'border-l-[4px] border-l-red-500' : 'border border-[#e7eaf5]'}
        shadow-[0_14px_35px_rgba(20,31,68,0.07)] transition-all hover:-translate-y-0.5 hover:shadow-[0_22px_45px_rgba(20,31,68,0.12)] focus:outline-none focus:ring-2 focus:ring-primary/40
        ${isDragging ? 'scale-95 opacity-40' : ''}
      `}
      data-testid={`task-card-${task.id}`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-base font-black leading-snug text-on-background" data-testid={`task-title-${task.id}`}>
          {task.title}
        </h3>
        <div className="flex shrink-0 items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[10px] font-black leading-tight ${priority.chip}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${priority.dot}`} />
            {task.priority}
          </span>
          <span className="grid h-7 w-5 grid-cols-2 gap-0.5 opacity-40 transition-opacity group-hover:opacity-80" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index} className="h-1 w-1 rounded-full bg-outline" />
            ))}
          </span>
        </div>
      </div>

      <p className="mb-4 line-clamp-2 text-sm leading-6 text-on-surface-variant" data-testid={`task-description-${task.id}`}>
        {truncateDescription(task.description)}
      </p>

      <div className="flex items-center justify-between border-t border-[#edf0f8] pt-3">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-primary-fixed to-secondary-fixed text-[11px] font-black text-on-primary-fixed-variant">
            {task.title.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-outline">Owner</p>
            <p className="text-xs font-semibold text-on-surface-variant">Demo</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {task.dueDate && (
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${overdue && !isDone ? 'bg-red-50 text-red-700 ring-1 ring-red-200' : 'bg-surface-container-low text-on-surface-variant'}`}>
              {overdue && !isDone ? '⚠ ' : '◷ '}
              {formatDate(task.dueDate)}
            </span>
          )}

          {!isDone && (
            <div className="flex overflow-hidden rounded-full border border-[#e3e7f4] bg-white shadow-sm">
              <button
                type="button"
                onClick={e => { e.stopPropagation(); onMovePrev(); }}
                className="px-2 py-1 text-xs font-bold text-outline transition-colors hover:bg-surface-container-low hover:text-on-background"
                aria-label={`Move ${task.title} to previous status`}
                data-testid={`move-prev-btn-${task.id}`}
              >
                ←
              </button>
              <button
                type="button"
                onClick={e => { e.stopPropagation(); onMoveNext(); }}
                className="border-l border-[#e3e7f4] px-2 py-1 text-xs font-bold text-primary transition-colors hover:bg-primary-fixed"
                aria-label={`Move ${task.title} to next status`}
                data-testid={`move-next-btn-${task.id}`}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
