import { X, Edit3, Trash2, Calendar, Tag, Clock, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { STATUS_CONFIG, PRIORITY_CONFIG, CATEGORY_CONFIG, STATUSES, type Status } from '../types';

export default function TaskDetail() {
  const { selectedTask, setSelectedTask, moveTask, toggleSubtask, deleteTask, setEditingTask, setIsModalOpen, tasks } = useStore();

  if (!selectedTask) return null;

  // Get fresh task data from store
  const task = tasks.find(t => t.id === selectedTask.id);
  if (!task) return null;

  const sc = STATUS_CONFIG[task.status];
  const pc = PRIORITY_CONFIG[task.priority];
  const cc = CATEGORY_CONFIG[task.category];
  const isOverdue = task.status !== 'done' && new Date(task.dueDate) < new Date();
  const completedSubs = task.subtasks.filter(s => s.completed).length;
  const totalSubs = task.subtasks.length;
  const currentStatusIndex = STATUSES.indexOf(task.status);

  const handleEdit = () => {
    setEditingTask(task);
    setIsModalOpen(true);
    setSelectedTask(null);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const getNextStatuses = (): Status[] => {
    return STATUSES.filter(s => s !== task.status);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedTask(null)} />
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <span className={`rounded-lg ${sc.bg} px-2.5 py-1 text-xs font-semibold ${sc.color}`}>
              {sc.icon} {sc.label}
            </span>
            <span className={`rounded-full ${pc.bg} px-2.5 py-1 text-xs font-semibold ${pc.color} flex items-center gap-1`}>
              <span className={`h-2 w-2 rounded-full ${pc.dot}`} /> {pc.label}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={handleEdit} className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
              <Edit3 className="h-4 w-4" />
            </button>
            <button onClick={handleDelete} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors">
              <Trash2 className="h-4 w-4" />
            </button>
            <button onClick={() => setSelectedTask(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Title & Description */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">{task.title}</h2>
            {task.description && (
              <p className="text-sm text-slate-600 leading-relaxed">{task.description}</p>
            )}
          </div>

          {/* Meta */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">Category</p>
              <p className={`text-sm font-medium ${cc.color} flex items-center gap-1.5`}>
                {cc.emoji} {cc.label}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">Assignee</p>
              <span className="text-sm font-medium text-slate-800 flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-[9px] font-bold text-white">
                  {task.assignee.charAt(0)}
                </span>
                {task.assignee}
              </span>
            </div>
            <div className={`rounded-xl border p-3 ${isOverdue ? 'border-red-200 bg-red-50' : 'border-slate-200'}`}>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">Due Date</p>
              <p className={`text-sm font-medium flex items-center gap-1.5 ${isOverdue ? 'text-red-600' : 'text-slate-800'}`}>
                <Calendar className="h-3.5 w-3.5" />
                {new Date(task.dueDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                {isOverdue && <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-semibold">OVERDUE</span>}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">Created</p>
              <p className="text-sm font-medium text-slate-800 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Tags */}
          {task.tags.length > 0 && (
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {task.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                    <Tag className="h-3 w-3" /> {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Subtasks */}
          {totalSubs > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  Subtasks ({completedSubs}/{totalSubs})
                </p>
                <span className="text-xs font-semibold text-indigo-600">
                  {totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0}% done
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 mb-3">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${totalSubs > 0 ? (completedSubs / totalSubs) * 100 : 0}%` }}
                />
              </div>
              <div className="space-y-2">
                {task.subtasks.map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => toggleSubtask(task.id, sub.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                      sub.completed
                        ? 'border-emerald-200 bg-emerald-50'
                        : 'border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30'
                    }`}
                  >
                    {sub.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${sub.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                      {sub.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Task Flow / Move */}
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-3">Move Task</p>

            {/* Flow visualization */}
            <div className="flex items-center justify-between mb-4 px-2">
              {STATUSES.map((s, i) => {
                const cfg = STATUS_CONFIG[s];
                const isActive = s === task.status;
                const isPast = i < currentStatusIndex;
                return (
                  <div key={s} className="flex items-center">
                    <div className={`flex flex-col items-center ${isActive ? 'scale-110' : ''} transition-transform`}>
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${
                        isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' :
                        isPast ? 'bg-emerald-100 text-emerald-600' :
                        'bg-slate-100 text-slate-400'
                      }`}>
                        {cfg.icon}
                      </div>
                      <span className={`mt-1 text-[9px] font-medium ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                        {cfg.label}
                      </span>
                    </div>
                    {i < STATUSES.length - 1 && (
                      <div className={`mx-1 h-0.5 w-4 sm:w-6 ${i < currentStatusIndex ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {getNextStatuses().map(s => {
                const cfg = STATUS_CONFIG[s];
                return (
                  <button
                    key={s}
                    onClick={() => moveTask(task.id, s)}
                    className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all hover:shadow-sm ${cfg.border} ${cfg.bg} ${cfg.color}`}
                  >
                    <ArrowRight className="h-3 w-3" />
                    Move to {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
