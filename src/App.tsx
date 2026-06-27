import { Loader2 } from 'lucide-react';
import { StoreProvider, useStore } from './store';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Board from './components/Board';
import ListView from './components/ListView';
import TaskModal from './components/TaskModal';
import TaskDetail from './components/TaskDetail';

function AppContent() {
  const { view, loading, error } = useStore();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white/50 p-8 shadow-xl backdrop-blur-md">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
          <p className="text-sm font-semibold text-slate-700 animate-pulse">Connecting to TaskFlow Database...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-8 shadow-xl">
          <p className="text-sm font-semibold text-red-600">Error connecting to database</p>
          <p className="text-xs text-red-500">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      <Header />
      <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
        {view === 'dashboard' && <Dashboard />}
        {view === 'board' && <Board />}
        {view === 'list' && <ListView />}
      </main>
      <TaskModal />
      <TaskDetail />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
