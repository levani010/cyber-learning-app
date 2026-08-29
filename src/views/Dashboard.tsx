import {
  ShieldAlert,
  GraduationCap,
  Users,
  Activity,
  TrendingDown,
  TrendingUp,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { type ViewKey, SEVERITY_STYLE } from '@/data/mock';
import { Card, SectionTitle, Badge } from '@/components/ui';
import { RiskGauge } from '@/components/RiskGauge';
import { ProgressBar } from '@/components/ProgressBar';
import { AlertFeed } from '@/components/AlertFeed';

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  deltaUp,
  accent,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
  delta: string;
  deltaUp: boolean;
  accent: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className={`grid h-9 w-9 place-items-center rounded-lg ${accent}`}>
          <Icon className="h-[18px] w-[18px]" />
        </div>
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium ${
            deltaUp ? 'text-accent-400' : 'text-danger-400'
          }`}
        >
          {deltaUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          {delta}
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-white tabular-nums">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </Card>
  );
}

const DEPT_RISK = [
  { dept: 'Sales', risk: 74, people: 38 },
  { dept: 'HR', risk: 63, people: 12 },
  { dept: 'Finance', risk: 48, people: 18 },
  { dept: 'Engineering', risk: 39, people: 64 },
  { dept: 'Legal', risk: 28, people: 9 },
  { dept: 'Product', risk: 19, people: 22 },
];

// 7-day blocked-vs-coached sparkline data (counts)
const SPARK = [
  { d: 'Mon', blocked: 6, coached: 9 },
  { d: 'Tue', blocked: 4, coached: 12 },
  { d: 'Wed', blocked: 8, coached: 7 },
  { d: 'Thu', blocked: 3, coached: 14 },
  { d: 'Fri', blocked: 5, coached: 11 },
  { d: 'Sat', blocked: 2, coached: 4 },
  { d: 'Sun', blocked: 1, coached: 3 },
];

export function Dashboard({
  onNavigate,
}: {
  onNavigate: (v: ViewKey) => void;
}) {
  const { alerts, orgRiskScore, coachedToday } = useApp();
  const critical = alerts.filter((a) => a.severity === 'critical' && a.status !== 'resolved').length;
  const open = alerts.filter((a) => a.status !== 'resolved').length;
  const resolved = alerts.filter((a) => a.status === 'resolved').length;
  const completionRate = 76;

  const maxSpark = Math.max(...SPARK.map((s) => s.blocked + s.coached));

  return (
    <div className="space-y-5">
      {/* Top row: gauge + KPIs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card glow className="relative overflow-hidden p-6">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute inset-0 bg-radial-glow" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Organizational Risk Score</p>
                <p className="mt-0.5 text-xs text-slate-500">Composite of open threats, severity &amp; training gaps</p>
              </div>
              <Badge className="bg-danger-500/10 text-danger-400 ring-1 ring-danger-500/30">
                <Zap className="h-3 w-3" /> Live
              </Badge>
            </div>
            <div className="mt-2 flex items-center justify-center py-2">
              <RiskGauge value={orgRiskScore} label="Risk index" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-ink-800/60 py-2">
                <p className="text-base font-semibold text-danger-400">{critical}</p>
                <p className="text-[11px] text-slate-500">Critical</p>
              </div>
              <div className="rounded-lg bg-ink-800/60 py-2">
                <p className="text-base font-semibold text-warn-400">{open}</p>
                <p className="text-[11px] text-slate-500">Open alerts</p>
              </div>
              <div className="rounded-lg bg-ink-800/60 py-2">
                <p className="text-base font-semibold text-accent-400">{resolved}</p>
                <p className="text-[11px] text-slate-500">Resolved</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-5 lg:col-span-2">
          <KpiCard
            icon={ShieldAlert}
            label="Threats intercepted (7d)"
            value="47"
            delta="12%"
            deltaUp
            accent="bg-danger-500/15 text-danger-400"
          />
          <KpiCard
            icon={GraduationCap}
            label="Training completion"
            value={`${completionRate}%`}
            delta="8%"
            deltaUp
            accent="bg-brand-500/15 text-brand-400"
          />
          <KpiCard
            icon={Users}
            label="Employees protected"
            value="163"
            delta="3"
            deltaUp
            accent="bg-accent-500/15 text-accent-400"
          />
          <KpiCard
            icon={Activity}
            label="Avg. response time"
            value="1.4s"
            delta="0.3s"
            deltaUp={false}
            accent="bg-warn-500/15 text-warn-400"
          />
        </div>
      </div>

      {/* Middle row: alerts + sparkline */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <SectionTitle
            title="Real-time alert feed"
            subtitle="Threats Sentinel intercepted and coached in the last few hours"
            action={
              <button
                onClick={() => onNavigate('workspace')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500/15 px-3 py-1.5 text-xs font-medium text-brand-300 ring-1 ring-brand-500/30 transition-colors hover:bg-brand-500/25"
              >
                Open live workspace <ArrowRight className="h-3.5 w-3.5" />
              </button>
            }
          />
          <div className="mt-4">
            <AlertFeed />
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <SectionTitle title="Interventions this week" subtitle="Blocked vs. coached" />
            <div className="mt-4 flex items-end justify-between gap-2">
              {SPARK.map((s, i) => {
                const total = s.blocked + s.coached;
                const h = (total / maxSpark) * 120;
                const blockedH = (s.blocked / total) * h;
                const coachedH = h - blockedH;
                return (
                  <div key={s.d} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="relative flex h-[120px] w-full items-end justify-center">
                      <div
                        className="group relative w-full max-w-[26px] overflow-hidden rounded-md"
                        style={{ height: h, animation: `slide-up 0.5s ease-out ${i * 60}ms both` }}
                      >
                        <div className="absolute bottom-0 w-full bg-warn-500/70" style={{ height: coachedH }} />
                        <div className="absolute w-full bg-danger-500/80" style={{ bottom: coachedH, height: blockedH }} />
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-500">{s.d}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="h-2 w-2 rounded-sm bg-danger-500/80" /> Blocked
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="h-2 w-2 rounded-sm bg-warn-500/70" /> Coached
              </span>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Just-in-Time lessons today</p>
              <span className="text-2xl font-bold text-brand-400 tabular-nums">{coachedToday}</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Micro-lessons delivered at the exact moment of risk.
            </p>
            <div className="mt-3">
              <ProgressBar value={completionRate} colorClass="bg-gradient-to-r from-brand-500 to-brand-300" />
              <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
                <span>Goal 80%</span>
                <span>{completionRate}% complete</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom row: department risk */}
      <Card className="p-5">
        <SectionTitle
          title="Risk by department"
          subtitle="Where coaching effort should concentrate"
          action={
            <button
              onClick={() => onNavigate('employees')}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-400 hover:text-brand-300"
            >
              View employees <ArrowRight className="h-3.5 w-3.5" />
            </button>
          }
        />
        <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {DEPT_RISK.map((d) => {
            const sev = d.risk >= 60 ? SEVERITY_STYLE.high : d.risk >= 40 ? SEVERITY_STYLE.medium : SEVERITY_STYLE.low;
            const barColor = d.risk >= 60 ? 'bg-warn-500' : d.risk >= 40 ? 'bg-brand-400' : 'bg-accent-500';
            return (
              <div key={d.dept}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-200">{d.dept}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">{d.people} people</span>
                    <span className={`font-semibold tabular-nums ${sev.text}`}>{d.risk}</span>
                  </span>
                </div>
                <ProgressBar value={d.risk} colorClass={barColor} className="mt-1.5" />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
