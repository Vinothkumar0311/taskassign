import { Plus } from 'lucide-react';
import { useStore } from '../store';
import { STATUS_CONFIG, STATUSES, type Status } from '../types';
import TaskCard from './TaskCard';
import FilterBar from './FilterBar';

export default function Board() {
  const { filteredTasks, setIsModalOpen, setEditingTask } = useStore();

  const columns = STATUSES.map(status => ({
    status,
    config: STATUS_CONFIG[status],
    tasks: filteredTasks.filter(t => t.status === status),
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Board</h2>
          <p className="mt-1 text-slate-500">Drag tasks through your workflow.</p>
        </div>
      </div>

      <FilterBar />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {columns.map(({ status, config, tasks }) => (
          <Column
            key={status}
            status={status}
            config={config}
            tasks={tasks}
            onAddTask={() => { setEditingTask(null); setIsModalOpen(true); }}
          />
        ))}
      </div>
    </div>
  );
}

interface ColumnProps {
  status: Status;
  config: typeof STATUS_CONFIG['todo'];
  tasks: ReturnType<typeof useStore>['tasks'];
  onAddTask: () => void;
}

function Column({ status, config, tasks, onAddTask }: ColumnProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/50">
      {/* Header */}
      <div className={`flex items-center justify-between rounded-t-2xl border-b ${config.border} bg-gradient-to-r ${config.bg} px-4 py-3`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{config.icon}</span>
          <h3 className={`text-sm font-semibold ${config.color}`}>{config.label}</h3>
          <span className={`rounded-full ${config.bg} border ${config.border} px-2 py-0.5 text-xs font-bold ${config.color}`}>
            {tasks.length}
          </span>
        </div>
        {status === 'todo' && (
          <button
            onClick={onAddTask}
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white hover:text-indigo-600"
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Tasks */}
      <div className="flex flex-1 flex-col gap-3 p-3 min-h-[200px]">
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-4">
            <p className="text-xs text-slate-400 text-center">No tasks here yet</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="relative">
              <TaskCard task={task} />
              {/* Quick move buttons */}
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                {/* Move buttons appear on task detail */}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
