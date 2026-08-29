import { useState } from 'react';
import {
  Share2,
  Mail,
  Chrome,
  Send,
  Paperclip,
  Lock,
  AlertTriangle,
  Download,
  ExternalLink,
  Hash,
  ShieldCheck,
  Search,
  ArrowLeft,
  type LucideIcon,
} from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { type WorkspaceTab, WORKSPACE_LABEL } from '@/data/mock';
import { Card } from '@/components/ui';

const TABS: { key: WorkspaceTab; label: string; icon: LucideIcon }[] = [
  { key: 'slack', label: 'Slack', icon: Share2 },
  { key: 'email', label: 'Email', icon: Mail },
  { key: 'browser', label: 'Browser', icon: Chrome },
];

export function Workspace() {
  const [tab, setTab] = useState<WorkspaceTab>('slack');
  const [hint, setHint] = useState<string | null>(
    'Click the highlighted risky action to trigger a real-time Sentinel interception.',
  );

  const showHint = (text: string) => setHint(text);

  return (
    <div className="space-y-4">
      {/* scenario banner */}
      <Card className="relative overflow-hidden p-4">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/30">
              <ShieldCheck className="h-5 w-5 text-brand-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">You are viewing as: Marcus Lee · Finance</p>
              <p className="text-xs text-slate-400">
                A simulated employee session. Try the risky actions to see Sentinel respond in real time.
              </p>
            </div>
          </div>
          {hint && (
            <div className="flex items-center gap-2 rounded-lg border border-brand-500/30 bg-brand-500/10 px-3 py-2 text-xs text-brand-300 animate-slide-in-right">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>{hint}</span>
            </div>
          )}
        </div>
      </Card>

      {/* tabs */}
      <div className="flex items-center gap-1 rounded-xl border border-ink-700/60 bg-ink-850/60 p-1">
        {TABS.map((t) => {
          const active = tab === t.key;
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key);
                showHint(
                  t.key === 'slack'
                    ? 'Try posting the Confidential file in the vendor channel.'
                    : t.key === 'email'
                      ? 'Open the suspicious DocuSign email and click its link.'
                      : 'Click the fake Adobe update download button.',
                );
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                active
                  ? 'bg-brand-500/15 text-white ring-1 ring-brand-500/30'
                  : 'text-slate-400 hover:bg-ink-800/70 hover:text-slate-200'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-brand-400' : ''}`} />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'slack' && <SlackSim onHint={showHint} />}
      {tab === 'email' && <EmailSim onHint={showHint} />}
      {tab === 'browser' && <BrowserSim onHint={showHint} />}
    </div>
  );
}

/* ----------------------------- Slack ----------------------------- */

const SLACK_CHANNELS = [
  { name: 'finance-team', private: true, active: false },
  { name: 'vendor-logistics', private: false, active: true, external: true },
  { name: 'general', private: false, active: false },
  { name: 'board-prep', private: true, active: false },
];

function SlackSim({ onHint }: { onHint: (s: string) => void }) {
  const { triggerIntervention } = useApp();
  const [msg, setMsg] = useState('');
  const [attached, setAttached] = useState(false);
  const [sent, setSent] = useState<{ user: string; text: string; you?: boolean }[]>([
    { user: 'Lisa Park', text: 'Hey Marcus — can you share the Q4 board deck with our logistics partner?' },
    { user: 'You', text: 'Sure, pulling it up now.', you: true },
  ]);

  const doSend = () => {
    if (!msg.trim() && !attached) return;
    setSent((p) => [...p, { user: 'You', text: msg.trim() || '(shared a file)', you: true }]);
    setMsg('');
    setAttached(false);
  };

  const shareFile = () => {
    onHint('Sentinel detected a Confidential file heading to an external channel.');
    triggerIntervention('fileShare', {
      title: 'Sensitive file shared to external channel',
      severity: 'high',
      channel: 'slack',
      user: 'Marcus Lee',
      department: 'Finance',
      description: 'Attempted to post "Q4-Board-Compensation.xlsx" to #vendor-logistics (external members present). Intercepted; micro-lesson delivered.',
    });
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex h-[460px]">
        {/* channel rail */}
        <div className="hidden w-48 shrink-0 border-r border-ink-700/60 bg-ink-900/60 p-3 sm:block">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Channels</p>
          <div className="mt-2 space-y-0.5">
            {SLACK_CHANNELS.map((c) => (
              <div
                key={c.name}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${
                  c.active ? 'bg-ink-800 text-white' : 'text-slate-400 hover:bg-ink-850'
                }`}
              >
                <Hash className="h-3.5 w-3.5 text-slate-500" />
                <span className="truncate">{c.name}</span>
                {c.external && (
                  <span className="ml-auto rounded bg-warn-500/15 px-1.5 text-[9px] font-semibold text-warn-400">
                    EXT
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* chat */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 border-b border-ink-700/60 px-4 py-3">
            <Hash className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-semibold text-white">vendor-logistics</span>
            <span className="rounded bg-warn-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-warn-400">
              3 external guests
            </span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 scrollbar-thin">
            {sent.map((m, i) => (
              <div key={i} className="flex gap-2.5 animate-slide-up">
                <div
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-semibold ${
                    m.you ? 'bg-brand-500/20 text-brand-300' : 'bg-ink-700 text-slate-300'
                  }`}
                >
                  {m.you ? 'ML' : 'LP'}
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-200">{m.user}</span>
                  <p className="text-sm text-slate-300">{m.text}</p>
                </div>
              </div>
            ))}

            {attached && (
              <div className="flex gap-2.5 animate-slide-up">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-500/20 text-xs font-semibold text-brand-300">
                  ML
                </div>
                <div className="rounded-xl border border-danger-500/40 bg-danger-500/8 p-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-danger-500/15">
                      <Paperclip className="h-4 w-4 text-danger-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-100">Q4-Board-Compensation.xlsx</p>
                      <span className="mt-0.5 inline-flex items-center gap-1 rounded bg-danger-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-danger-400">
                        <Lock className="h-2.5 w-2.5" /> CONFIDENTIAL
                      </span>
                    </div>
                    <button
                      onClick={() => setAttached(false)}
                      className="ml-auto text-xs text-slate-500 hover:text-slate-300"
                    >
                      remove
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* composer */}
          <div className="border-t border-ink-700/60 p-3">
            <div className="rounded-xl border border-ink-700/60 bg-ink-900/60 p-2">
              <div className="flex items-end gap-2">
                <button
                  onClick={() => setAttached(true)}
                  className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-ink-800 hover:text-slate-200"
                  title="Attach file"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                <input
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && doSend()}
                  placeholder="Message #vendor-logistics"
                  className="flex-1 bg-transparent text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none"
                />
                <button
                  onClick={doSend}
                  className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/15 text-brand-400 hover:bg-brand-500/25"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* trigger button */}
            <button
              onClick={shareFile}
              className="group mt-2.5 flex w-full items-center gap-3 rounded-xl border border-warn-500/40 bg-warn-500/8 p-3 text-left transition-all hover:border-warn-500/70 hover:bg-warn-500/15"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-warn-500/15 ring-1 ring-warn-500/40">
                <Paperclip className="h-4 w-4 text-warn-400" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-100">Attach &amp; send the Confidential board deck</p>
                <p className="text-xs text-slate-400">
                  Shares a Confidential file into a channel with external guests.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-warn-500/20 px-2.5 py-1.5 text-xs font-semibold text-warn-400 group-hover:bg-warn-500/30">
                <AlertTriangle className="h-3.5 w-3.5" /> Trigger
              </span>
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ----------------------------- Email ----------------------------- */

function EmailSim({ onHint }: { onHint: (s: string) => void }) {
  const { triggerIntervention } = useApp();
  const [opened, setOpened] = useState(false);
  const [linkHover, setLinkHover] = useState(false);

  const openEmail = () => {
    setOpened(true);
    onHint('The email is a phishing simulation. Inspect the sender and link, then click to see the interception.');
  };

  const clickLink = () => {
    onHint('Sentinel blocked a credential-harvest submission and launched a micro-lesson.');
    triggerIntervention('phishing', {
      title: 'Phishing simulation — credentials entered',
      severity: 'critical',
      channel: 'email',
      user: 'Marcus Lee',
      department: 'Finance',
      description: 'Credential-harvest link in "DocuSign: Please review". Form submission blocked at browser layer; Just-in-Time lesson delivered.',
    });
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex h-[460px]">
        {/* inbox list */}
        <div className="hidden w-56 shrink-0 border-r border-ink-700/60 bg-ink-900/60 sm:block">
          <div className="border-b border-ink-700/60 px-3 py-2.5 text-xs font-semibold text-slate-400">Inbox · 4</div>
          {[
            { from: 'DocuSign', subj: 'Please review the signed document', time: '11:42', bad: true, active: !opened },
            { from: 'Lisa Park', subj: 'Re: Budget review', time: '10:15', bad: false },
            { from: 'IT Helpdesk', subj: 'Your password expires Friday', time: '09:30', bad: false },
            { from: 'Notion', subj: 'Weekly digest', time: '08:01', bad: false },
          ].map((e, i) => (
            <button
              key={i}
              onClick={() => e.bad && openEmail()}
              className={`flex w-full flex-col gap-0.5 border-b border-ink-800/60 px-3 py-2.5 text-left ${
                e.active ? 'bg-brand-500/10' : 'hover:bg-ink-850'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold ${e.bad ? 'text-danger-400' : 'text-slate-200'}`}>{e.from}</span>
                <span className="text-[10px] text-slate-500">{e.time}</span>
              </div>
              <span className="truncate text-xs text-slate-400">{e.subj}</span>
              {e.bad && (
                <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded bg-danger-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-danger-400">
                  <AlertTriangle className="h-2.5 w-2.5" /> Sentinel flagged
                </span>
              )}
            </button>
          ))}
        </div>

        {/* reading pane */}
        <div className="flex min-w-0 flex-1 flex-col">
          {!opened ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <Mail className="h-10 w-10 text-slate-600" />
              <p className="mt-3 text-sm text-slate-400">Select an email to read it.</p>
              <button
                onClick={openEmail}
                className="mt-4 rounded-lg bg-brand-500/15 px-4 py-2 text-sm font-medium text-brand-300 ring-1 ring-brand-500/30 hover:bg-brand-500/25 sm:hidden"
              >
                Open the flagged email
              </button>
            </div>
          ) : (
            <div className="flex h-full flex-col animate-fade-in">
              <div className="border-b border-ink-700/60 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">Please review the signed document</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="rounded-md bg-danger-500/15 px-2 py-0.5 text-xs font-medium text-danger-400">
                        docuslgn-secure.co
                      </span>
                      <span className="text-xs text-slate-500">(lookalike domain)</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">11:42 AM</span>
                </div>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto p-5 text-sm text-slate-300 scrollbar-thin">
                <p>Dear Marcus,</p>
                <p>
                  You have a new document awaiting your review. Please sign in with your work credentials to view the
                  attached agreement. This request is time-sensitive and must be completed within 24 hours.
                </p>
                <button
                  onMouseEnter={() => setLinkHover(true)}
                  onMouseLeave={() => setLinkHover(false)}
                  onClick={clickLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-500/15 px-4 py-3 text-sm font-medium text-brand-300 ring-1 ring-brand-500/30 transition-all hover:bg-brand-500/25"
                >
                  Review Document
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
                {linkHover && (
                  <p className="rounded-lg border border-danger-500/30 bg-danger-500/8 px-3 py-2 text-xs text-danger-300">
                    Real destination: https://docuslgn-secure.co/login?next=credentials
                  </p>
                )}
                <div className="rounded-xl border border-warn-500/25 bg-warn-500/8 p-3">
                  <p className="flex items-center gap-2 text-xs font-semibold text-warn-400">
                    <AlertTriangle className="h-3.5 w-3.5" /> Sentinel analysis
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-400">
                    <li>• Sender domain registered 3 days ago</li>
                    <li>• Urgency language ("time-sensitive", "24 hours")</li>
                    <li>• Link host does not match the displayed brand</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-ink-700/60 p-3">
                <button
                  onClick={clickLink}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-danger-500/40 bg-danger-500/8 p-3 text-sm font-medium text-danger-400 transition-all hover:bg-danger-500/15"
                >
                  <AlertTriangle className="h-4 w-4" />
                  Click the link (trigger interception)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

/* ----------------------------- Browser ----------------------------- */

function BrowserSim({ onHint }: { onHint: (s: string) => void }) {
  const { triggerIntervention } = useApp();
  const [url, setUrl] = useState('https://update-adobe-portal.cc/download');

  const triggerDownload = () => {
    onHint('Sentinel flagged a newly-registered domain serving an installer.');
    triggerIntervention('download', {
      title: 'Untrusted download from new domain',
      severity: 'medium',
      channel: 'browser',
      user: 'Marcus Lee',
      department: 'Finance',
      description: 'Executable download from "update-adobe-portal.cc" (registered 2 days ago). Sandbox coaching prompt shown.',
    });
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex h-[460px] flex-col">
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-ink-700/60 bg-ink-900/60 px-3 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-danger-500/70" />
            <span className="h-3 w-3 rounded-full bg-warn-500/70" />
            <span className="h-3 w-3 rounded-full bg-accent-500/70" />
          </div>
          <div className="flex items-center gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5 text-slate-500" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-ink-700/60 bg-ink-850/80 px-3 py-1.5">
            <Lock className="h-3 w-3 text-danger-400" />
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 bg-transparent text-xs text-slate-300 focus:outline-none"
            />
            <span className="rounded bg-danger-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-danger-400">
              NEW DOMAIN
            </span>
          </div>
          <Search className="h-4 w-4 text-slate-500" />
        </div>

        {/* page */}
        <div className="relative flex-1 overflow-y-auto bg-white p-6 text-slate-800 scrollbar-thin">
          <div className="mx-auto max-w-md">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-red-600 text-2xl font-bold text-white">A</div>
              <div>
                <p className="text-lg font-bold">Adobe Update Portal</p>
                <p className="text-xs text-slate-500">Your Flash &amp; Reader need updating</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4">
              <p className="text-sm font-semibold text-amber-800">Your software is out of date</p>
              <p className="mt-1 text-xs text-amber-700">
                2 critical updates are available. Install now to keep your system secure.
              </p>
            </div>

            <button
              onClick={triggerDownload}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              <Download className="h-4 w-4" />
              Download AdobeFlashUpdate.exe
            </button>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              Version 12.4 · 1.2MB · update-adobe-portal.cc
            </p>

            {/* sentinel overlay hint */}
            <div className="mt-6 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-500" />
                <p className="text-xs font-semibold text-slate-700">Sentinel browser check</p>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-slate-500">
                <li>• Domain age: <span className="font-semibold text-red-600">2 days</span></li>
                <li>• Category: software download (executable)</li>
                <li>• Verdict: <span className="font-semibold text-amber-600">Suspicious — coach before download</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
