import { useState } from 'react';
import { AppProvider } from '@/state/AppContext';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { InterventionModal } from '@/components/InterventionModal';
import { Dashboard } from '@/views/Dashboard';
import { Workspace } from '@/views/Workspace';
import { Training } from '@/views/Training';
import { Employees } from '@/views/Employees';
import { type ViewKey } from '@/data/mock';

function App() {
  const [view, setView] = useState<ViewKey>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AppProvider>
      <div className="flex min-h-screen bg-ink-950">
        <Sidebar
          view={view}
          onNavigate={setView}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar view={view} onMenu={() => setSidebarOpen(true)} onNavigate={setView} />
          <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6">
            <div className="mx-auto max-w-7xl">
              {view === 'dashboard' && <Dashboard onNavigate={setView} />}
              {view === 'workspace' && <Workspace />}
              {view === 'training' && <Training />}
              {view === 'employees' && <Employees />}
            </div>
          </main>
        </div>
        <InterventionModal />
      </div>
    </AppProvider>
  );
}

export default App;
