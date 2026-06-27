import { useState } from 'react';
import { ArrowUpDown, Calendar } from 'lucide-react';
import { useStore } from '../store';
import { STATUS_CONFIG, PRIORITY_CONFIG, CATEGORY_CONFIG, type Task } from '../types';
import FilterBar from './FilterBar';

type SortKey = 'title' | 'priority' | 'status' | 'dueDate' | 'assignee';
type SortDir = 'asc' | 'desc';

const PRIORITY_ORDER = { low: 0, medium: 1, high: 2, urgent: 3 };
const STATUS_ORDER = { 'todo': 0, 'in-progress': 1, 'in-review': 2, 'done': 3 };

export default function ListView() {
  const { filteredTasks, setSelectedTask } = useStore();
  const [sortKey, setSortKey] = useState<SortKey>('dueDate');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sorted = [...filteredTasks].sort((a, b) => {
    let cmp = 0;
    switch (sortKey) {
      case 'title': cmp = a.title.localeCompare(b.title); break;
      case 'priority': cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]; break;
      case 'status': cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]; break;
      case 'dueDate': cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(); break;
      case 'assignee': cmp = a.assignee.localeCompare(b.assignee); break;
    }
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const SortHeader = ({ label, field }: { label: string; field: SortKey }) => (
    <button onClick={() => toggleSort(field)} className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-700">
      {label}
      <ArrowUpDown className={`h-3 w-3 ${sortKey === field ? 'text-indigo-600' : ''}`} />
    </button>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">List View</h2>
        <p className="mt-1 text-slate-500">All tasks in a sortable table format.</p>
      </div>

      <FilterBar />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="col-span-4"><SortHeader label="Task" field="title" /></div>
          <div className="col-span-2"><SortHeader label="Status" field="status" /></div>
          <div className="col-span-2"><SortHeader label="Priority" field="priority" /></div>
          <div className="col-span-2"><SortHeader label="Due Date" field="dueDate" /></div>
          <div className="col-span-2"><SortHeader label="Assignee" field="assignee" /></div>
        </div>

        {/* Rows */}
        {sorted.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <p className="text-sm text-slate-400">No tasks match your filters.</p>
          </div>
        ) : (
          sorted.map(task => <TaskRow key={task.id} task={task} onClick={() => setSelectedTask(task)} />)
        )}
      </div>
    </div>
  );
}

function TaskRow({ task, onClick }: { task: Task; onClick: () => void }) {
  const sc = STATUS_CONFIG[task.status];
  const pc = PRIORITY_CONFIG[task.priority];
  const cc = CATEGORY_CONFIG[task.category];
  const isOverdue = task.status !== 'done' && new Date(task.dueDate) < new Date();
  const completedSubs = task.subtasks.filter(s => s.completed).length;

  return (
    <button
      onClick={onClick}
      className="grid w-full grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 border-b border-slate-100 px-6 py-4 text-left transition-colors hover:bg-slate-50 last:border-b-0"
    >
      <div className="col-span-4 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`rounded px-1.5 py-0.5 text-[10px] ${cc.bg} ${cc.color}`}>{cc.emoji}</span>
          <p className="truncate text-sm font-medium text-slate-800">{task.title}</p>
        </div>
        {task.subtasks.length > 0 && (
          <p className="mt-1 text-[11px] text-slate-400 ml-6">
            {completedSubs}/{task.subtasks.length} subtasks done
          </p>
        )}
      </div>
      <div className="col-span-2 flex items-center">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${sc.bg} ${sc.color}`}>
          <span>{sc.icon}</span> {sc.label}
        </span>
      </div>
      <div className="col-span-2 flex items-center">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${pc.bg} ${pc.color}`}>
          <span className={`h-2 w-2 rounded-full ${pc.dot}`} /> {pc.label}
        </span>
      </div>
      <div className="col-span-2 flex items-center">
        <span className={`flex items-center gap-1 text-sm ${isOverdue ? 'font-semibold text-red-500' : 'text-slate-600'}`}>
          <Calendar className="h-3.5 w-3.5" />
          {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
      </div>
      <div className="col-span-2 flex items-center">
        <span className="flex items-center gap-1.5 text-sm text-slate-600">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-[10px] font-bold text-white">
            {task.assignee.charAt(0)}
          </div>
          {task.assignee}
        </span>
      </div>
    </button>
  );
}
