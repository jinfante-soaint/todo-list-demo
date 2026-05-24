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

const COLUMN_STAGE_COLORS: Record<TaskStatus, { border: string; bg: string; badge: string }> = {
  TODO:        { border: 'border-amber-300', bg: 'bg-amber-50/70', badge: 'bg-amber-100 text-amber-800' },
  IN_PROGRESS: { border: 'border-sky-300',   bg: 'bg-sky-50/70',   badge: 'bg-sky-100 text-sky-800' },
  DONE:        { border: 'border-emerald-300',bg: 'bg-emerald-50/70',badge:'bg-emerald-100 text-emerald-800' },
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
      className={`flex flex-col rounded-2xl border backdrop-blur-sm min-w-[320px] min-h-[200px] shadow-sm transition-all overflow-hidden ${
        isOver ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : stage.border
      }`}
      data-testid={`column-${title.toLowerCase()}`}
    >
      <header className={`px-4 py-3 border-b-2 ${stage.border} bg-white/50`}>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-xs uppercase tracking-widest text-on-surface-variant">
            {title}
          </h2>
          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${stage.badge}`}>
            {tasks.length}
          </span>
        </div>
      </header>

      <div className={`flex-1 p-3 flex flex-col gap-4 ${isOver ? 'bg-primary/5' : stage.bg}`}>
        {tasks.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-6" data-testid="empty-column-message">
            No tasks
          </p>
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
