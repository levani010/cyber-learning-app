import {
  LayoutDashboard,
  MonitorSmartphone,
  GraduationCap,
  Users,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { type ViewKey } from '@/data/mock';

const NAV: { key: ViewKey; label: string; icon: LucideIcon; hint: string }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, hint: 'Organizational risk overview' },
  { key: 'workspace', label: 'Live Workspace', icon: MonitorSmartphone, hint: 'Simulated employee environment' },
  { key: 'training', label: 'Training', icon: GraduationCap, hint: 'Micro-lesson catalog' },
  { key: 'employees', label: 'Employees', icon: Users, hint: 'Per-person risk scores' },
];

export function Sidebar({
  view,
  onNavigate,
  open,
  onClose,
}: {
  view: ViewKey;
  onNavigate: (v: ViewKey) => void;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-ink-950/70 backdrop-blur-sm md:hidden animate-fade-in"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed md:sticky top-0 z-40 h-screen w-64 shrink-0 border-r border-ink-700/70 bg-ink-900/95 backdrop-blur-xl transition-transform duration-300 md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 px-5 border-b border-ink-700/60">
          <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/40">
            <ShieldCheck className="h-5 w-5 text-brand-400" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-2 ring-ink-900" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">Sentinel</p>
            <p className="text-[11px] text-slate-500">Just-in-Time Security</p>
          </div>
        </div>

        <nav className="px-3 py-4 space-y-1">
          {NAV.map((item) => {
            const active = view === item.key;
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => {
                  onNavigate(item.key);
                  onClose();
                }}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                  active
                    ? 'bg-brand-500/12 text-white ring-1 ring-brand-500/30'
                    : 'text-slate-400 hover:bg-ink-800/70 hover:text-slate-200'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand-400" />
                )}
                <Icon
                  className={`h-[18px] w-[18px] ${active ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'}`}
                />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mx-3 mt-2 rounded-xl border border-ink-700/60 bg-ink-850/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Protection engine
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-accent-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              Active
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Real-time interception across Slack, email and browser is live.
          </p>
        </div>

        <div className="absolute bottom-4 left-3 right-3 flex items-center gap-2.5 rounded-xl border border-ink-700/50 bg-ink-850/50 p-3">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-brand-500/15 text-xs font-semibold text-brand-300">
            SK
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-medium text-slate-200">Sarah Kim</p>
            <p className="truncate text-[11px] text-slate-500">Security Manager</p>
          </div>
        </div>
      </aside>
    </>
  );
}
