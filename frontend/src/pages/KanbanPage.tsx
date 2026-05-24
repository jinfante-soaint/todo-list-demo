import { useMemo, useState, useCallback } from 'react';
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

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter(task => task.status === 'DONE').length;
    const inProgress = tasks.filter(task => task.status === 'IN_PROGRESS').length;
    return { total, done, inProgress };
  }, [tasks]);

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
    <div className="min-h-screen font-inter bg-[#f6f7ff] text-on-background">
      <div className="flex min-h-screen">
        <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-[#e2e6f4] bg-white/85 backdrop-blur-xl px-5 py-6 shadow-[12px_0_40px_rgba(70,72,212,0.05)]">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
              <span className="text-lg font-black">TF</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-on-background">TaskFlow AI</h1>
              <p className="text-xs font-medium text-on-surface-variant">AI-driven demo board</p>
            </div>
          </div>

          <div className="mb-7 rounded-3xl border border-[#e5e8f7] bg-gradient-to-br from-primary to-secondary p-4 text-white shadow-xl shadow-primary/15">
            <p className="text-xs uppercase tracking-[0.22em] text-white/70">Project</p>
            <p className="mt-2 text-lg font-bold">Demo Kanban</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-white/15 p-2">
                <p className="text-lg font-bold">{stats.total}</p>
                <p className="text-[10px] text-white/70">Total</p>
              </div>
              <div className="rounded-2xl bg-white/15 p-2">
                <p className="text-lg font-bold">{stats.inProgress}</p>
                <p className="text-[10px] text-white/70">Active</p>
              </div>
              <div className="rounded-2xl bg-white/15 p-2">
                <p className="text-lg font-bold">{stats.done}</p>
                <p className="text-[10px] text-white/70">Done</p>
              </div>
            </div>
          </div>

          <nav className="space-y-2">
            {['Board', 'Analytics', 'Team', 'Settings'].map((item, index) => (
              <button
                key={item}
                type="button"
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  index === 0
                    ? 'bg-primary-fixed text-on-primary-fixed-variant shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-background'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${index === 0 ? 'bg-primary' : 'bg-outline-variant'}`} />
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <header className="mb-7 flex flex-col gap-4 rounded-[2rem] border border-white/70 bg-white/75 px-5 py-4 shadow-[0_18px_50px_rgba(70,72,212,0.08)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Running Application
                </div>
                <h1 className="text-2xl font-black tracking-tight text-on-background sm:text-3xl">TaskFlow AI Board</h1>
                <p className="text-sm text-on-surface-variant">Visualiza, prioriza y mueve tareas persistidas en PostgreSQL.</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Dark mode preview"
                  className="grid h-11 w-11 place-items-center rounded-2xl border border-outline-variant bg-white text-lg shadow-sm"
                >
                  ☾
                </button>
                <button
                  type="button"
                  onClick={handleOpenModal}
                  className="rounded-2xl bg-primary px-5 py-3 font-bold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-container hover:shadow-xl"
                  data-testid="open-create-modal-btn"
                >
                  + New Task
                </button>
              </div>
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
          </div>
        </main>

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
