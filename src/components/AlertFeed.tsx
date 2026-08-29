import {
  Mail,
  Share2,
  Download,
  type LucideIcon,
  ShieldX,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { SEVERITY_STYLE, type RiskEvent, type WorkspaceTab } from '@/data/mock';
import { Badge } from '@/components/ui';

const CHANNEL_ICON: Record<WorkspaceTab, LucideIcon> = {
  slack: Share2,
  email: Mail,
  browser: Download,
};

const STATUS_META: Record<RiskEvent['status'], { label: string; icon: LucideIcon; cls: string }> = {
  blocked: { label: 'Blocked', icon: ShieldX, cls: 'text-danger-400 bg-danger-500/10' },
  coached: { label: 'Coached', icon: GraduationCap, cls: 'text-warn-400 bg-warn-500/10' },
  resolved: { label: 'Resolved', icon: ShieldCheck, cls: 'text-accent-400 bg-accent-500/10' },
};

export function AlertFeed({
  filter,
  onSelect,
  emptyHint,
}: {
  filter?: (e: RiskEvent) => boolean;
  onSelect?: (e: RiskEvent) => void;
  emptyHint?: string;
}) {
  const { alerts, resolveAlert } = useApp();
  const list = (filter ? alerts.filter(filter) : alerts).slice(0, 8);

  if (list.length === 0) {
    return (
      <div className="grid place-items-center py-12 text-center">
        <ShieldCheck className="h-8 w-8 text-accent-500/60" />
        <p className="mt-3 text-sm text-slate-400">{emptyHint ?? 'No alerts in this view.'}</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {list.map((evt, i) => {
        const sev = SEVERITY_STYLE[evt.severity];
        const Chan = CHANNEL_ICON[evt.channel];
        const st = STATUS_META[evt.status];
        return (
          <li
            key={evt.id}
            className="group animate-slide-up rounded-xl border border-ink-700/60 bg-ink-850/60 p-3.5 transition-colors hover:border-ink-600/80 hover:bg-ink-800/60"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start gap-3">
              <div className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg ${sev.bg} ${sev.border} border`}>
                <Chan className={`h-[18px] w-[18px] ${sev.text}`} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={`${sev.bg} ${sev.text} ring-1 ${sev.border}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${sev.dot}`} />
                    {sev.label}
                  </Badge>
                  <Badge className={st.cls}>
                    <st.icon className="h-3 w-3" />
                    {st.label}
                  </Badge>
                  <span className="text-[11px] text-slate-500">{evt.timeAgo}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-100">{evt.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">{evt.description}</p>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
                  <span className="rounded-md bg-ink-800 px-2 py-0.5 font-medium text-slate-300">{evt.user}</span>
                  <span>·</span>
                  <span>{evt.department}</span>
                  {onSelect && evt.status !== 'resolved' && (
                    <button
                      onClick={() => onSelect(evt)}
                      className="ml-auto inline-flex items-center gap-1 text-brand-400 hover:text-brand-300"
                    >
                      Review <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                  {!onSelect && evt.status !== 'resolved' && (
                    <button
                      onClick={() => resolveAlert(evt.id)}
                      className="ml-auto text-accent-400 hover:text-accent-500"
                    >
                      Mark resolved
                    </button>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
