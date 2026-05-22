import type { Task, TaskStatus } from '../types/task';
import { TaskCard } from './TaskCard';

interface KanbanColumnProps {
  title: TaskStatus;
  tasks: Task[];
  onMove: (taskId: number, status: TaskStatus) => void;
  onOpenTask: (task: Task) => void;
  onMoveTaskNext: (taskId: number) => void;
  onMoveTaskPrev: (taskId: number) => void;
}

const COLUMN_COLORS: Record<TaskStatus, string> = {
  TODO: 'bg-amber-50 border-amber-200',
  IN_PROGRESS: 'bg-sky-50 border-sky-200',
  DONE: 'bg-emerald-50 border-emerald-200',
};

export function KanbanColumn({
  title,
  tasks,
  onMove,
  onOpenTask,
  onMoveTaskNext,
  onMoveTaskPrev,
}: KanbanColumnProps) {
  const nextStatus: TaskStatus =
    title === 'TODO' ? 'IN_PROGRESS' : title === 'IN_PROGRESS' ? 'DONE' : 'DONE';

  const handleMove = (taskId: number) => onMove(taskId, nextStatus);
  const handleMovePrev = (taskId: number) => {
    const prev: TaskStatus = title === 'IN_PROGRESS' ? 'TODO' : title === 'DONE' ? 'IN_PROGRESS' : 'TODO';
    onMove(taskId, prev);
  };

  return (
    <section
      className={`flex flex-col rounded-xl border ${COLUMN_COLORS[title]} min-h-[200px]`}
      data-testid={`column-${title.toLowerCase()}`}
    >
      <header className="px-4 py-2 border-b border-black/5">
        <h2 className="font-semibold text-sm uppercase tracking-wide text-gray-700">
          {title}
        </h2>
        <span className="text-xs text-gray-500">({tasks.length})</span>
      </header>

      <div className="flex-1 p-3 space-y-3">
        {tasks.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6" data-testid="empty-column-message">
            No tasks
          </p>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onMove={onMove}
              onOpen={onOpenTask}
              onMoveNext={() => handleMove(task.id)}
              onMovePrev={() => handleMovePrev(task.id)}
            />
          ))
        )}
      </div>
    </section>
  );
}
