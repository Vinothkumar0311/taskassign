import { CheckCircle2, Clock, AlertTriangle, BarChart3, TrendingUp, Target, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { STATUS_CONFIG, PRIORITY_CONFIG, CATEGORY_CONFIG, STATUSES, type Status } from '../types';

export default function Dashboard() {
  const { tasks, setView, setSelectedTask } = useStore();

  const statusCounts = STATUSES.reduce((acc, s) => {
    acc[s] = tasks.filter(t => t.status === s).length;
    return acc;
  }, {} as Record<Status, number>);

  const totalTasks = tasks.length;
  const completedTasks = statusCounts['done'];
  const overdueTasks = tasks.filter(t => t.status !== 'done' && new Date(t.dueDate) < new Date()).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const recentTasks = [...tasks].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 5);
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'done');

  const priorityCounts = (['low', 'medium', 'high', 'urgent'] as const).map(p => ({
    priority: p,
    count: tasks.filter(t => t.priority === p).length,
    config: PRIORITY_CONFIG[p],
  }));

  const categoryCounts = (['design', 'development', 'marketing', 'research', 'testing', 'other'] as const).map(c => ({
    category: c,
    count: tasks.filter(t => t.category === c).length,
    config: CATEGORY_CONFIG[c],
  })).filter(c => c.count > 0);

  const statCards = [
    { label: 'Total Tasks', value: totalTasks, icon: BarChart3, color: 'from-indigo-500 to-blue-600', shadow: 'shadow-blue-200/50', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
    { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'from-emerald-500 to-green-600', shadow: 'shadow-green-200/50', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' },
    { label: 'In Progress', value: statusCounts['in-progress'], icon: Clock, color: 'from-amber-500 to-orange-600', shadow: 'shadow-orange-200/50', iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
    { label: 'Overdue', value: overdueTasks, icon: AlertTriangle, color: 'from-red-500 to-rose-600', shadow: 'shadow-red-200/50', iconBg: 'bg-red-100', iconColor: 'text-red-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-slate-500">Overview of your project's progress and tasks.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(card => (
          <div key={card.label} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{card.value}</p>
              </div>
              <div className={`rounded-xl ${card.iconBg} p-2.5`}>
                <card.icon className={`h-5 w-5 ${card.iconColor}`} />
              </div>
            </div>
            <div className={`absolute -bottom-1 -right-1 h-24 w-24 rounded-full bg-gradient-to-br ${card.color} opacity-5 transition-all group-hover:opacity-10`} />
          </div>
        ))}
      </div>

      {/* Progress & Flow */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Completion Rate */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">Completion Rate</h3>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-40 w-40">
              <svg className="h-40 w-40 -rotate-90" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="70" stroke="#e2e8f0" strokeWidth="12" fill="none" />
                <circle
                  cx="80" cy="80" r="70"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${(completionRate / 100) * 440} 440`}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">{completionRate}%</span>
                <span className="text-xs text-slate-500">Complete</span>
              </div>
            </div>
          </div>
        </div>

        {/* Task Flow */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Target className="h-5 w-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">Task Flow</h3>
          </div>
          <div className="space-y-4">
            {STATUSES.map((status) => {
              const config = STATUS_CONFIG[status];
              const count = statusCounts[status];
              const pct = totalTasks > 0 ? (count / totalTasks) * 100 : 0;
              return (
                <div key={status}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{config.icon} {config.label}</span>
                    <span className="font-semibold text-slate-900">{count}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        status === 'todo' ? 'bg-slate-400' :
                        status === 'in-progress' ? 'bg-blue-500' :
                        status === 'in-review' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* By Priority */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">By Priority</h3>
          <div className="space-y-3">
            {priorityCounts.map(({ priority, count, config }) => (
              <div key={priority} className="flex items-center gap-3">
                <div className={`h-3 w-3 rounded-full ${config.dot}`} />
                <span className="flex-1 text-sm font-medium text-slate-700">{config.label}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${config.bg} ${config.color}`}>{count}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100">
            <h4 className="text-sm font-semibold text-slate-700 mb-3">By Category</h4>
            <div className="flex flex-wrap gap-2">
              {categoryCounts.map(({ category, count, config }) => (
                <span key={category} className={`rounded-lg px-2.5 py-1 text-xs font-medium ${config.bg} ${config.color}`}>
                  {config.emoji} {config.label} ({count})
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent + Urgent */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Recently Updated</h3>
            <button onClick={() => setView('list')} className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {recentTasks.map(task => {
              const sc = STATUS_CONFIG[task.status];
              const pc = PRIORITY_CONFIG[task.priority];
              return (
                <button
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition-all hover:border-slate-200 hover:bg-slate-50"
                >
                  <div className={`rounded-lg ${sc.bg} px-2 py-1 text-xs`}>{sc.icon}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-800">{task.title}</p>
                    <p className="text-xs text-slate-500">{task.assignee} · {new Date(task.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${pc.bg} ${pc.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${pc.dot}`} /> {pc.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Urgent */}
        <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-red-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Urgent Tasks
            </h3>
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">{urgentTasks.length}</span>
          </div>
          {urgentTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-emerald-400 mb-2" />
              <p className="text-sm font-medium text-slate-600">No urgent tasks!</p>
              <p className="text-xs text-slate-400">You're all caught up 🎉</p>
            </div>
          ) : (
            <div className="space-y-3">
              {urgentTasks.map(task => {
                const sc = STATUS_CONFIG[task.status];
                return (
                  <button
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className="flex w-full items-center gap-3 rounded-xl border border-red-100 bg-white p-3 text-left transition-all hover:border-red-200 hover:shadow-sm"
                  >
                    <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">{task.title}</p>
                      <p className="text-xs text-slate-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                    </div>
                    <span className={`rounded-full ${sc.bg} px-2 py-0.5 text-xs font-medium ${sc.color}`}>{sc.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
