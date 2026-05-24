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
    <div className="min-h-screen font-inter p-4 sm:p-6" style={{ background: 'radial-gradient(ellipse at 30% 0%, #eff4ff 0%, #f8f9ff 40%, #f8f9ff 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/50 backdrop-blur-sm rounded-2xl border border-outline-variant shadow-sm px-4 sm:px-6 py-4 mb-6">
          <header className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-on-background">TaskFlow AI</h1>
            <button
              type="button"
              onClick={handleOpenModal}
              className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-container hover:scale-[1.05] shadow-md hover:shadow-lg transition-all font-medium"
              data-testid="open-create-modal-btn"
            >
              + New Task
            </button>
          </header>
        </div>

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
