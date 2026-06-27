import { Filter, X } from 'lucide-react';
import { useStore } from '../store';
import { PRIORITIES, CATEGORIES, PRIORITY_CONFIG, CATEGORY_CONFIG, type Priority, type Category } from '../types';

export default function FilterBar() {
  const { filterPriority, setFilterPriority, filterCategory, setFilterCategory } = useStore();
  const hasFilters = filterPriority !== 'all' || filterCategory !== 'all';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5 text-sm text-slate-500">
        <Filter className="h-4 w-4" />
        <span className="font-medium">Filters:</span>
      </div>

      {/* Priority */}
      <select
        value={filterPriority}
        onChange={e => setFilterPriority(e.target.value as Priority | 'all')}
        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="all">All Priorities</option>
        {PRIORITIES.map(p => (
          <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
        ))}
      </select>

      {/* Category */}
      <select
        value={filterCategory}
        onChange={e => setFilterCategory(e.target.value as Category | 'all')}
        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map(c => (
          <option key={c} value={c}>{CATEGORY_CONFIG[c].emoji} {CATEGORY_CONFIG[c].label}</option>
        ))}
      </select>

      {/* Clear */}
      {hasFilters && (
        <button
          onClick={() => { setFilterPriority('all'); setFilterCategory('all'); }}
          className="flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
        >
          <X className="h-3 w-3" />
          Clear
        </button>
      )}
    </div>
  );
}
