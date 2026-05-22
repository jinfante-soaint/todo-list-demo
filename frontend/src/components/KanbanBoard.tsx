import type { Task, TaskStatus } from '../types/task';
import { KanbanColumn } from './KanbanColumn';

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
  const tasksByStatus: Record<TaskStatus, Task[]> = {
    TODO: tasks.filter(t => t.status === 'TODO'),
    IN_PROGRESS: tasks.filter(t => t.status === 'IN_PROGRESS'),
    DONE: tasks.filter(t => t.status === 'DONE'),
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-3" data-testid="error-message">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          data-testid="retry-button"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div data-testid="kanban-board">
      {loading ? (
        <div className="text-center py-12 text-gray-500" data-testid="loading-message">
          Loading tasks...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
      )}
    </div>
  );
}
