import { Calendar, User, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store';
import { PRIORITY_CONFIG, CATEGORY_CONFIG, type Task } from '../types';

interface Props {
  task: Task;
}

export default function TaskCard({ task }: Props) {
  const { setSelectedTask } = useStore();
  const pc = PRIORITY_CONFIG[task.priority];
  const cc = CATEGORY_CONFIG[task.category];
  const completedSubtasks = task.subtasks.filter(s => s.completed).length;
  const totalSubtasks = task.subtasks.length;
  const isOverdue = task.status !== 'done' && new Date(task.dueDate) < new Date();

  return (
    <button
      onClick={() => setSelectedTask(task)}
      className="group w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-indigo-200 hover:shadow-md active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold ${cc.bg} ${cc.color}`}>
          {cc.emoji} {cc.label}
        </span>
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${pc.bg} ${pc.color}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${pc.dot}`} />
          {pc.label}
        </span>
      </div>

      <h4 className="mb-1.5 text-sm font-semibold text-slate-800 line-clamp-2 group-hover:text-indigo-700 transition-colors">
        {task.title}
      </h4>

      {task.description && (
        <p className="mb-3 text-xs text-slate-500 line-clamp-2">{task.description}</p>
      )}

      {/* Subtask progress */}
      {totalSubtasks > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="flex items-center gap-1 text-[11px] text-slate-500">
              <CheckCircle2 className="h-3 w-3" />
              {completedSubtasks}/{totalSubtasks} subtasks
            </span>
            <span className="text-[11px] font-medium text-slate-600">
              {totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0}%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <div className="flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {task.assignee}
          </span>
          <span className={`flex items-center gap-1 ${isOverdue ? 'text-red-500 font-semibold' : ''}`}>
            <Calendar className="h-3 w-3" />
            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
    </button>
  );
}
