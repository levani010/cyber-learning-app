import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react';
import { EMPLOYEES, type EmployeeRisk } from '@/data/mock';
import { Card, SectionTitle, Badge } from '@/components/ui';
import { ProgressBar } from '@/components/ProgressBar';

const STATUS_META: Record<EmployeeRisk['status'], { label: string; icon: typeof ShieldCheck; cls: string }> = {
  safe: { label: 'Safe', icon: ShieldCheck, cls: 'bg-accent-500/12 text-accent-400' },
  watch: { label: 'Watch', icon: AlertTriangle, cls: 'bg-warn-500/12 text-warn-400' },
  'at-risk': { label: 'At risk', icon: ShieldAlert, cls: 'bg-danger-500/12 text-danger-400' },
};

export function Employees() {
  const sorted = [...EMPLOYEES].sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <SectionTitle
          title="Employee risk profiles"
          subtitle="Risk scores blend recent incidents, severity, and training completion"
        />
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {sorted.map((e, i) => {
            const st = STATUS_META[e.status];
            const barColor =
              e.riskScore >= 60 ? 'bg-danger-500' : e.riskScore >= 40 ? 'bg-warn-500' : 'bg-accent-500';
            return (
              <div
                key={e.id}
                className="animate-slide-up rounded-xl border border-ink-700/60 bg-ink-850/60 p-4 transition-colors hover:border-ink-600"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-ink-950"
                    style={{ backgroundColor: e.avatarColor }}
                  >
                    {e.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{e.name}</p>
                    <p className="truncate text-xs text-slate-500">{e.role} · {e.department}</p>
                  </div>
                  <Badge className={st.cls}>
                    <st.icon className="h-3 w-3" /> {st.label}
                  </Badge>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Risk score</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      e.riskScore >= 60 ? 'text-danger-400' : e.riskScore >= 40 ? 'text-warn-400' : 'text-accent-400'
                    }`}
                  >
                    {e.riskScore}
                  </span>
                </div>
                <ProgressBar value={e.riskScore} colorClass={barColor} className="mt-1.5" />
                <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-lg bg-ink-800/60 py-2">
                    <p className="text-sm font-semibold text-slate-200">{e.incidents}</p>
                    <p className="text-[10px] text-slate-500">Incidents</p>
                  </div>
                  <div className="rounded-lg bg-ink-800/60 py-2">
                    <p className="text-sm font-semibold text-slate-200">{e.modulesCompleted}</p>
                    <p className="text-[10px] text-slate-500">Lessons done</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
