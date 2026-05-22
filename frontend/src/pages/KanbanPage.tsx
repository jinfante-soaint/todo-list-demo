import { useState, useCallback } from 'react';
import type { Task, TaskStatus, CreateTaskInput, UpdateTaskDetailsInput } from '../types/task';
import { useTasks } from '../hooks/useTasks';
import { KanbanBoard } from '../components/KanbanBoard';
import { TaskFormModal } from '../components/TaskFormModal';
import { TaskDetailPanel } from '../components/TaskDetailPanel';
import { TASK_STATUSES } from '../types/task';

const STATUS_ORDER: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];

export function KanbanPage() {
  const {
    tasks,
    loading,
    error,
    createTask,
    moveTask,
    updateTask,
    deleteTask,
    setError,
    loadTasks,
  } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);

  const handleCreateTask = useCallback(
    async (input: CreateTaskInput): Promise<boolean> => {
      const task = await createTask(input);
      if (task) return true;
      setModalError('Failed to create task');
      return false;
    },
    [createTask],
  );

  const handleOpenTask = useCallback((task: Task) => setSelectedTask(task), []);
  const handleClosePanel = useCallback(() => setSelectedTask(null), []);
  const handleOpenModal = useCallback(() => { setModalError(null); setModalOpen(true); }, []);
  const handleCloseModal = useCallback(() => { setModalOpen(false); setModalError(null); }, []);

  const handleMoveTask = useCallback(
    (taskId: number, status: TaskStatus) => moveTask(taskId, status),
    [moveTask],
  );

  const handleMoveTaskNext = useCallback(
    (taskId: number) => {
      const idx = STATUS_ORDER.indexOf(tasks.find(t => t.id === taskId)?.status ?? 'TODO');
      if (idx < STATUS_ORDER.length - 1) moveTask(taskId, STATUS_ORDER[idx + 1]);
    },
    [moveTask, tasks],
  );

  const handleMoveTaskPrev = useCallback(
    (taskId: number) => {
      const idx = STATUS_ORDER.indexOf(tasks.find(t => t.id === taskId)?.status ?? 'TODO');
      if (idx > 0) moveTask(taskId, STATUS_ORDER[idx - 1]);
    },
    [moveTask, tasks],
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900">TaskFlow AI</h1>
          <button
            type="button"
            onClick={handleOpenModal}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            data-testid="open-create-modal-btn"
          >
            + New Task
          </button>
        </header>

        <KanbanBoard
          tasks={tasks}
          loading={loading}
          error={error}
          onMove={handleMoveTask}
          onOpenTask={handleOpenTask}
          onMoveTaskNext={handleMoveTaskNext}
          onMoveTaskPrev={handleMoveTaskPrev}
          onRetry={loadTasks}
        />

        <TaskFormModal
          isOpen={modalOpen}
          onClose={handleCloseModal}
          onSubmit={handleCreateTask}
          error={modalError}
          setError={setModalError}
        />

        {selectedTask && (
          <TaskDetailPanel
            task={selectedTask}
            onClose={handleClosePanel}
            onUpdateStatus={moveTask}
            onUpdateDetails={updateTask}
            onDelete={deleteTask}
          />
        )}
      </div>
    </div>
  );
}
