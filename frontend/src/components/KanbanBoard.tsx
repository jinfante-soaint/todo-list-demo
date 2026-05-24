import type { Task, TaskStatus } from '../types/task';
import { truncateDescription } from '../utils/date';
import { KanbanColumn } from './KanbanColumn';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';

interface KanbanBoardProps {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  onMove: (taskId: number, status: TaskStatus) => void;
  onOpenTask: (task: Task) => void;
  onMoveTaskNext: (taskId: number) => void;
  onMoveTaskPrev: (taskId: number) => void;
  onRetry: () => void;
}

const COLUMNS: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];

export function KanbanBoard({
  tasks,
  loading,
  error,
  onMove,
  onOpenTask,
  onMoveTaskNext,
  onMoveTaskPrev,
  onRetry,
}: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find(t => t.id === Number((event.active.id as string).replace('task-', '')));
    setActiveTask(task ?? null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Detectamos si soltó sobre una columna o sobre una tarjeta
    let targetStatus: TaskStatus | null = null;
    if (overId.startsWith('column-')) {
      targetStatus = overId.replace('column-', '').toUpperCase() as TaskStatus;
    } else if (overId.startsWith('task-')) {
      const overTask = tasks.find(t => `task-${t.id}` === overId);
      if (overTask) targetStatus = overTask.status;
    }

    if (targetStatus) {
      const taskId = Number(activeId.replace('task-', ''));
      const current = tasks.find(t => t.id === taskId);
      if (current && current.status !== targetStatus) {
        onMove(taskId, targetStatus);
      }
    }
  };

  const tasksByStatus: Record<TaskStatus, Task[]> = {
    TODO: tasks.filter(t => t.status === 'TODO'),
    IN_PROGRESS: tasks.filter(t => t.status === 'IN_PROGRESS'),
    DONE: tasks.filter(t => t.status === 'DONE'),
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-error mb-3 text-sm font-medium" data-testid="error-message">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-container shadow-md hover:shadow-lg transition-all"
          data-testid="retry-button"
        >
          Retry
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="loading-message">
        {COLUMNS.map(status => (
          <div
            key={status}
            className="flex flex-col rounded-2xl border border-outline-variant bg-white/50 backdrop-blur-sm min-h-[200px] shadow-sm overflow-hidden"
          >
            <header className="px-4 py-3 border-b-2 border-outline-variant">
              <h2 className="font-semibold text-xs uppercase tracking-wider text-on-surface-variant">{status}</h2>
            </header>
            <div className="flex-1 p-3 flex flex-col gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton h-24 rounded-xl" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-0" data-testid="kanban-board">
        {COLUMNS.map(status => (
          <KanbanColumn
            key={status}
            title={status}
            tasks={tasksByStatus[status]}
            onMove={onMove}
            onOpenTask={onOpenTask}
            onMoveTaskNext={onMoveTaskNext}
            onMoveTaskPrev={onMoveTaskPrev}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="rounded-xl border-2 border-primary bg-white shadow-2xl p-3 rotate-2 scale-105 opacity-90">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-sm text-on-background">{activeTask.title}</h3>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                activeTask.priority === 'HIGH' ? 'bg-red-100 text-red-700' :
                activeTask.priority === 'MEDIUM' ? 'bg-blue-100 text-blue-700' :
                'bg-gray-200 text-gray-700'
              }`}>
                {activeTask.priority}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant">{truncateDescription(activeTask.description)}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
