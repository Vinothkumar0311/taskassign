import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Task, Status, Priority, Category, View } from './types';
import { db } from './firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';

interface StoreContextType {
  tasks: Task[];
  loading: boolean;
  error: Error | null;
  view: View;
  setView: (v: View) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filterPriority: Priority | 'all';
  setFilterPriority: (p: Priority | 'all') => void;
  filterCategory: Category | 'all';
  setFilterCategory: (c: Category | 'all') => void;
  filterStatus: Status | 'all';
  setFilterStatus: (s: Status | 'all') => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  moveTask: (id: string, status: Status) => Promise<void>;
  toggleSubtask: (taskId: string, subtaskId: string) => Promise<void>;
  selectedTask: Task | null;
  setSelectedTask: (t: Task | null) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  editingTask: Task | null;
  setEditingTask: (t: Task | null) => void;
  filteredTasks: Task[];
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const [view, setView] = useState<View>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<Status | 'all'>('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Real-time listener for Firestore collection
  useEffect(() => {
    const q = collection(db, 'tasks');
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const tasksData: Task[] = [];
        snapshot.forEach((doc) => {
          tasksData.push({ id: doc.id, ...doc.data() } as Task);
        });
        
        // Sort by createdAt descending on the client
        tasksData.sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        });

        setTasks(tasksData);
        setLoading(false);
      },
      (err) => {
        console.error('Firestore subscription error:', err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const addTask = useCallback(async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const now = new Date().toISOString();
      await addDoc(collection(db, 'tasks'), {
        ...task,
        createdAt: now,
        updatedAt: now,
      });
    } catch (err) {
      console.error('Error adding task:', err);
    }
  }, []);

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    try {
      const docRef = doc(db, 'tasks', id);
      const cleanUpdates = { ...updates, updatedAt: new Date().toISOString() };
      // Remove id from payload if present
      delete cleanUpdates.id;
      await updateDoc(docRef, cleanUpdates);
    } catch (err) {
      console.error('Error updating task:', err);
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    try {
      const docRef = doc(db, 'tasks', id);
      await deleteDoc(docRef);
      setSelectedTask(null);
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  }, []);

  const moveTask = useCallback(async (id: string, status: Status) => {
    try {
      const docRef = doc(db, 'tasks', id);
      await updateDoc(docRef, {
        status,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error moving task:', err);
    }
  }, []);

  const toggleSubtask = useCallback(async (taskId: string, subtaskId: string) => {
    try {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;
      
      const updatedSubtasks = task.subtasks.map((s) =>
        s.id === subtaskId ? { ...s, completed: !s.completed } : s
      );

      const docRef = doc(db, 'tasks', taskId);
      await updateDoc(docRef, {
        subtasks: updatedSubtasks,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error toggling subtask:', err);
    }
  }, [tasks]);

  const filteredTasks = tasks.filter((t) => {
    if (
      searchQuery &&
      !t.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !t.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
    if (filterCategory !== 'all' && t.category !== filterCategory) return false;
    if (filterStatus !== 'all' && t.status !== filterStatus) return false;
    return true;
  });

  return (
    <StoreContext.Provider
      value={{
        tasks,
        loading,
        error,
        view,
        setView,
        searchQuery,
        setSearchQuery,
        filterPriority,
        setFilterPriority,
        filterCategory,
        setFilterCategory,
        filterStatus,
        setFilterStatus,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        toggleSubtask,
        selectedTask,
        setSelectedTask,
        isModalOpen,
        setIsModalOpen,
        editingTask,
        setEditingTask,
        filteredTasks,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be inside StoreProvider');
  return ctx;
}
