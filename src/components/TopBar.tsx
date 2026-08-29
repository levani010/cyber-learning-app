import { Menu, Bell, Search } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { type ViewKey, WORKSPACE_LABEL } from '@/data/mock';

const TITLES: Record<ViewKey, { title: string; subtitle: string }> = {
  dashboard: { title: 'Security Manager Dashboard', subtitle: 'Organizational risk posture in real time' },
  workspace: { title: 'Live Workspace Simulation', subtitle: 'Watch Sentinel intercept threats as employees work' },
  training: { title: 'Micro-Lesson Catalog', subtitle: 'Just-in-Time modules delivered in the flow of work' },
  employees: { title: 'Employee Risk Profiles', subtitle: 'Individual risk scores and training history' },
};

export function TopBar({
  view,
  onMenu,
  onNavigate,
}: {
  view: ViewKey;
  onMenu: () => void;
  onNavigate: (v: ViewKey) => void;
}) {
  const { alerts, orgRiskScore } = useApp();
  const liveAlerts = alerts.filter((a) => a.status !== 'resolved').length;
  const meta = TITLES[view];

  return (
    <header className="sticky top-0 z-20 border-b border-ink-700/60 bg-ink-950/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          onClick={onMenu}
          className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-ink-800 hover:text-slate-200 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-semibold text-white sm:text-lg">{meta.title}</h1>
          <p className="hidden truncate text-xs text-slate-500 sm:block">{meta.subtitle}</p>
        </div>

        <div className="hidden items-center gap-2 rounded-xl border border-ink-700/60 bg-ink-850/60 px-3 py-2 lg:flex">
          <Search className="h-4 w-4 text-slate-500" />
          <input
            placeholder="Search alerts, people..."
            className="w-40 bg-transparent text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-ink-700/60 bg-ink-850/60 px-3 py-2">
          <span className="text-xs text-slate-500">Org risk</span>
          <span
            className={`text-sm font-semibold ${
              orgRiskScore >= 60 ? 'text-danger-400' : orgRiskScore >= 40 ? 'text-warn-400' : 'text-accent-400'
            }`}
          >
            {orgRiskScore}
          </span>
        </div>

        <button
          onClick={() => onNavigate('dashboard')}
          className="relative grid h-9 w-9 place-items-center rounded-xl border border-ink-700/60 bg-ink-850/60 text-slate-300 hover:text-white"
        >
          <Bell className="h-[18px] w-[18px]" />
          {liveAlerts > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-danger-500 px-1 text-[10px] font-bold text-white ring-2 ring-ink-950">
              {liveAlerts}
            </span>
          )}
        </button>
      </div>
      {/* live ticker */}
      <div className="flex items-center gap-2 overflow-x-auto border-t border-ink-800/60 px-4 py-1.5 no-scrollbar sm:px-6">
        <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-accent-400">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> LIVE
        </span>
        <span className="text-[11px] text-slate-500">
          Monitoring {WORKSPACE_LABEL.slack}, {WORKSPACE_LABEL.email}, {WORKSPACE_LABEL.browser} · {liveAlerts} open alerts ·
        </span>
        <span className="text-[11px] text-slate-400">Last scan 2s ago</span>
      </div>
    </header>
  );
}
