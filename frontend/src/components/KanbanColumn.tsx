import type { Task, TaskStatus } from '../types/task';
import { TaskCard } from './TaskCard';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

interface KanbanColumnProps {
  title: TaskStatus;
  tasks: Task[];
  onMove: (taskId: number, status: TaskStatus) => void;
  onOpenTask: (task: Task) => void;
  onMoveTaskNext: (taskId: number) => void;
  onMoveTaskPrev: (taskId: number) => void;
}

const COLUMN_STAGE_COLORS: Record<TaskStatus, { border: string; bg: string; badge: string; dot: string; label: string }> = {
  TODO: {
    border: 'border-t-primary',
    bg: 'bg-[#f7f8ff]',
    badge: 'bg-primary-fixed text-on-primary-fixed-variant',
    dot: 'bg-primary',
    label: 'To do',
  },
  IN_PROGRESS: {
    border: 'border-t-orange-400',
    bg: 'bg-[#fff8ef]',
    badge: 'bg-orange-100 text-orange-800',
    dot: 'bg-orange-400',
    label: 'In progress',
  },
  DONE: {
    border: 'border-t-emerald-400',
    bg: 'bg-[#f0fbf7]',
    badge: 'bg-emerald-100 text-emerald-800',
    dot: 'bg-emerald-400',
    label: 'Done',
  },
};

export function KanbanColumn({
  title,
  tasks,
  onMove,
  onOpenTask,
  onMoveTaskNext,
  onMoveTaskPrev,
}: KanbanColumnProps) {
  const { isOver, setNodeRef: setDroppableRef } = useDroppable({ id: `column-${title.toLowerCase()}` });

  const nextStatus: TaskStatus =
    title === 'TODO' ? 'IN_PROGRESS' : title === 'IN_PROGRESS' ? 'DONE' : 'DONE';

  const handleMove = (taskId: number) => onMove(taskId, nextStatus);
  const handleMovePrev = (taskId: number) => {
    const prev: TaskStatus = title === 'IN_PROGRESS' ? 'TODO' : title === 'DONE' ? 'IN_PROGRESS' : 'TODO';
    onMove(taskId, prev);
  };

  const stage = COLUMN_STAGE_COLORS[title];

  return (
    <section
      ref={setDroppableRef}
      className={`flex min-h-[68vh] min-w-[320px] flex-col overflow-hidden rounded-[1.75rem] border border-[#e4e7f4] border-t-4 bg-white/80 shadow-[0_18px_45px_rgba(70,72,212,0.07)] backdrop-blur-sm transition-all ${
        isOver ? 'border-t-primary ring-4 ring-primary/15 bg-primary/5' : stage.border
      }`}
      data-testid={`column-${title.toLowerCase()}`}
    >
      <header className="border-b border-[#e8ebf6] bg-white/75 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${stage.dot}`} />
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-on-background">
              {stage.label}
            </h2>
          </div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-black ${stage.badge}`}>
            {tasks.length}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-on-surface-variant">
          <span>{title.replace('_', ' ')}</span>
          <span aria-hidden="true">•••</span>
        </div>
      </header>

      <div className={`flex flex-1 flex-col gap-4 p-4 transition-colors ${isOver ? 'bg-primary/5' : stage.bg}`}>
        {tasks.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#cfd5ea] bg-white/60 px-4 py-8 text-center" data-testid="empty-column-message">
            <p className="text-sm font-semibold text-on-surface-variant">No tasks</p>
            <p className="mt-1 text-xs text-outline">Drop a card here or create a new task.</p>
          </div>
        ) : (
          <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onMove={onMove}
                onOpen={onOpenTask}
                onMoveNext={() => handleMove(task.id)}
                onMovePrev={() => handleMovePrev(task.id)}
              />
            ))}
          </SortableContext>
        )}
      </div>
    </section>
  );
}
