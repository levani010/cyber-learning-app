import { GraduationCap, Clock, CheckCircle2, Play, type LucideIcon } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { TRAINING_MODULES } from '@/data/mock';
import { ICON_BY_NAME } from '@/components/iconMap';
import { Card, SectionTitle, Badge } from '@/components/ui';
import { ProgressBar } from '@/components/ProgressBar';

export function Training() {
  const { trainingLog } = useApp();
  const avg = Math.round(TRAINING_MODULES.reduce((s, m) => s + m.completionRate, 0) / TRAINING_MODULES.length);

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <SectionTitle
          title="Just-in-Time micro-lessons"
          subtitle="Short, contextual modules delivered the instant a risky action is detected"
          action={<Badge className="bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/30">Avg {avg}% complete</Badge>}
        />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_MODULES.map((m, i) => {
            const Icon: LucideIcon = ICON_BY_NAME[m.icon] ?? GraduationCap;
            return (
              <div
                key={m.id}
                className="group animate-slide-up rounded-xl border border-ink-700/60 bg-ink-850/60 p-4 transition-all hover:border-brand-500/40 hover:bg-ink-800/60"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/12 ring-1 ring-brand-500/25">
                    <Icon className="h-5 w-5 text-brand-400" />
                  </div>
                  <Badge className="bg-ink-800 text-slate-400">{m.category}</Badge>
                </div>
                <p className="mt-3 text-sm font-medium text-slate-100">{m.title}</p>
                <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {m.durationMin} min</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> {m.completionRate}%</span>
                </div>
                <div className="mt-3">
                  <ProgressBar
                    value={m.completionRate}
                    colorClass={m.completionRate >= 80 ? 'bg-accent-500' : m.completionRate >= 60 ? 'bg-brand-400' : 'bg-warn-500'}
                  />
                </div>
                <button className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
                  <Play className="h-3 w-3" /> Preview lesson
                </button>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Recent coaching activity" subtitle="Live log of micro-lessons delivered across the org" />
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 font-medium">Employee</th>
                <th className="pb-3 font-medium">Lesson</th>
                <th className="hidden pb-3 font-medium sm:table-cell">Threat type</th>
                <th className="pb-3 font-medium">When</th>
                <th className="pb-3 text-right font-medium">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800/60">
              {trainingLog.map((t) => (
                <tr key={t.id} className="animate-fade-in">
                  <td className="py-3 text-slate-200">{t.employee}</td>
                  <td className="py-3 text-slate-300">{t.lessonTitle}</td>
                  <td className="hidden py-3 text-slate-400 sm:table-cell">{t.threatType}</td>
                  <td className="py-3 text-slate-500">{t.timeAgo}</td>
                  <td className="py-3 text-right">
                    {t.result === 'passed' ? (
                      <Badge className="bg-accent-500/12 text-accent-400">Passed</Badge>
                    ) : (
                      <Badge className="bg-brand-500/12 text-brand-300">Completed</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
