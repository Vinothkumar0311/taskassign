export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'todo' | 'in-progress' | 'in-review' | 'done';
export type Category = 'design' | 'development' | 'marketing' | 'research' | 'testing' | 'other';
export type View = 'dashboard' | 'board' | 'list';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  category: Category;
  assignee: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  subtasks: Subtask[];
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; border: string; icon: string }> = {
  'todo': { label: 'To Do', color: 'text-slate-600', bg: 'bg-slate-100', border: 'border-slate-300', icon: '📋' },
  'in-progress': { label: 'In Progress', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-300', icon: '🔄' },
  'in-review': { label: 'In Review', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-300', icon: '👀' },
  'done': { label: 'Done', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-300', icon: '✅' },
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  'low': { label: 'Low', color: 'text-slate-500', bg: 'bg-slate-100', dot: 'bg-slate-400' },
  'medium': { label: 'Medium', color: 'text-blue-600', bg: 'bg-blue-100', dot: 'bg-blue-500' },
  'high': { label: 'High', color: 'text-orange-600', bg: 'bg-orange-100', dot: 'bg-orange-500' },
  'urgent': { label: 'Urgent', color: 'text-red-600', bg: 'bg-red-100', dot: 'bg-red-500' },
};

export const CATEGORY_CONFIG: Record<Category, { label: string; color: string; bg: string; emoji: string }> = {
  'design': { label: 'Design', color: 'text-purple-600', bg: 'bg-purple-100', emoji: '🎨' },
  'development': { label: 'Development', color: 'text-indigo-600', bg: 'bg-indigo-100', emoji: '💻' },
  'marketing': { label: 'Marketing', color: 'text-pink-600', bg: 'bg-pink-100', emoji: '📣' },
  'research': { label: 'Research', color: 'text-cyan-600', bg: 'bg-cyan-100', emoji: '🔬' },
  'testing': { label: 'Testing', color: 'text-green-600', bg: 'bg-green-100', emoji: '🧪' },
  'other': { label: 'Other', color: 'text-gray-600', bg: 'bg-gray-100', emoji: '📌' },
};

export const STATUSES: Status[] = ['todo', 'in-progress', 'in-review', 'done'];
export const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'urgent'];
export const CATEGORIES: Category[] = ['design', 'development', 'marketing', 'research', 'testing', 'other'];
