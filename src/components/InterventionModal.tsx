import { useState } from 'react';
import {
  ShieldAlert,
  Check,
  X,
  Lightbulb,
  ThumbsUp,
  ArrowRight,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { SEVERITY_STYLE } from '@/data/mock';
import { ICON_BY_NAME } from '@/components/iconMap';

type Phase = 'intro' | 'dodont' | 'quiz' | 'result' | 'takeaway';

export function InterventionModal() {
  const { intervention, completeIntervention, closeIntervention } = useApp();
  const [phase, setPhase] = useState<Phase>('intro');
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  if (!intervention.open || !intervention.lesson) return null;
  const lesson = intervention.lesson;
  const sev = SEVERITY_STYLE[lesson.severity];
  const Icon: LucideIcon = ICON_BY_NAME[lesson.icon] ?? ShieldAlert;
  const quiz = lesson.quiz[0];

  const reset = () => {
    setPhase('intro');
    setSelected(null);
    setAnswered(false);
  };

  const close = () => {
    closeIntervention();
    setTimeout(reset, 300);
  };

  const handleAnswer = () => {
    if (selected === null) return;
    setAnswered(true);
  };

  const handleContinue = () => {
    if (selected === quiz.correctIndex) {
      setPhase('takeaway');
    } else {
      setPhase('result');
    }
  };

  const phases: Phase[] = ['intro', 'dodont', 'quiz', 'result', 'takeaway'];
  const stepIndex = phases.indexOf(phase);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 animate-fade-in bg-ink-950/80 backdrop-blur-md"
        onClick={close}
      />
      <div
        className="relative z-10 w-full max-w-lg animate-scale-in overflow-hidden rounded-2xl border border-ink-600/70 bg-ink-850 shadow-2xl"
        style={{ boxShadow: '0 0 0 1px rgba(239,68,68,0.25), 0 24px 60px rgba(0,0,0,0.5)' }}
      >
        {/* header */}
        <div className={`relative flex items-start gap-3 border-b border-ink-700/60 p-5 ${sev.bg}`}>
          <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${sev.bg} ${sev.border} border-2`}>
            <Icon className={`h-5 w-5 ${sev.text}`} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${sev.bg} ${sev.text} ring-1 ${sev.border}`}>
                <ShieldAlert className="h-3 w-3" /> {lesson.threatType}
              </span>
              <span className={`text-[11px] font-semibold ${sev.text}`}>{sev.label} risk</span>
            </div>
            <h3 className="mt-1.5 text-base font-semibold text-white">{lesson.title}</h3>
            <p className="text-xs text-slate-400">{lesson.subtitle}</p>
          </div>
          <button
            onClick={close}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 hover:bg-ink-800 hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* step indicator */}
        <div className="flex items-center gap-1.5 px-5 pt-4">
          {['Detect', 'Explain', 'Coach', 'Confirm'].map((label, i) => {
            const active = i <= stepIndex || phase === 'takeaway';
            return (
              <div key={label} className="flex flex-1 items-center gap-1.5">
                <div
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    active ? 'bg-brand-400' : 'bg-ink-700'
                  }`}
                />
                <span className={`hidden text-[10px] sm:block ${active ? 'text-brand-300' : 'text-slate-600'}`}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* body */}
        <div className="max-h-[55vh] overflow-y-auto px-5 py-5 scrollbar-thin">
          {phase === 'intro' && (
            <div className="animate-fade-in space-y-3">
              <div className="flex items-start gap-2 rounded-xl border border-warn-500/20 bg-warn-500/10 p-3.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warn-400" />
                <p className="text-sm leading-relaxed text-slate-200">{lesson.intro}</p>
              </div>
              <p className="text-xs text-slate-500">
                This 60-second micro-lesson is shown instead of blocking your work. Let&apos;s make sure the next time is safe.
              </p>
            </div>
          )}

          {phase === 'dodont' && (
            <div className="animate-fade-in grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-accent-500/25 bg-accent-500/8 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-accent-400">
                  <ThumbsUp className="h-4 w-4" /> Do
                </div>
                <ul className="mt-3 space-y-2.5">
                  {lesson.doDont.do.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-danger-500/25 bg-danger-500/8 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-danger-400">
                  <X className="h-4 w-4" /> Don&apos;t
                </div>
                <ul className="mt-3 space-y-2.5">
                  {lesson.doDont.dont.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger-500" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {phase === 'quiz' && (
            <div className="animate-fade-in space-y-3">
              <p className="text-sm font-medium text-slate-100">{quiz.prompt}</p>
              <div className="space-y-2">
                {quiz.options.map((opt, i) => {
                  const isSel = selected === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelected(i)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-all ${
                        isSel
                          ? 'border-brand-500/50 bg-brand-500/12 text-white'
                          : 'border-ink-700/60 bg-ink-850/60 text-slate-300 hover:border-ink-600 hover:bg-ink-800/60'
                      }`}
                    >
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[11px] font-semibold ${
                          isSel ? 'border-brand-400 bg-brand-400 text-ink-900' : 'border-ink-600 text-slate-500'
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {phase === 'result' && (
            <div className="animate-fade-in space-y-3">
              <div className="flex items-start gap-2.5 rounded-xl border border-danger-500/25 bg-danger-500/10 p-4">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-danger-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Not quite — here&apos;s the right answer.</p>
                  <p className="mt-1 text-sm text-slate-300">{quiz.options[quiz.correctIndex]}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-brand-500/25 bg-brand-500/10 p-4">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <p className="text-sm text-slate-300">{quiz.explanation}</p>
              </div>
            </div>
          )}

          {phase === 'takeaway' && (
            <div className="animate-scale-in flex flex-col items-center py-2 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-accent-500/15 ring-1 ring-accent-500/40">
                <Check className="h-7 w-7 text-accent-400" />
              </div>
              <p className="mt-3 text-sm font-semibold text-white">Lesson complete</p>
              <p className="mt-1 max-w-sm text-sm text-slate-400">{lesson.takeaway}</p>
            </div>
          )}
        </div>

        {/* footer */}
        <div className="flex items-center justify-between gap-3 border-t border-ink-700/60 p-4">
          <button
            onClick={close}
            className="text-xs font-medium text-slate-500 hover:text-slate-300"
          >
            Skip for now
          </button>
          <div className="flex items-center gap-2">
            {phase === 'intro' && (
              <button
                onClick={() => setPhase('dodont')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600"
              >
                Got it <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {phase === 'dodont' && (
              <button
                onClick={() => setPhase('quiz')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600"
              >
                Test me <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {phase === 'quiz' && (
              <button
                onClick={handleAnswer}
                disabled={selected === null}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {answered ? 'Submit' : 'Submit answer'}
              </button>
            )}
            {phase === 'result' && (
              <button
                onClick={() => { setPhase('quiz'); setSelected(null); setAnswered(false); }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink-700 px-3 py-2 text-sm font-medium text-slate-200 hover:bg-ink-600"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retry
              </button>
            )}
            {phase === 'result' && (
              <button
                onClick={() => completeIntervention('completed')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {phase === 'takeaway' && (
              <button
                onClick={() => completeIntervention('passed')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-500 px-4 py-2 text-sm font-medium text-ink-950 hover:bg-accent-400"
              >
                Finish lesson <Check className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* when answered in quiz phase, show continue */}
        {phase === 'quiz' && answered && (
          <div className="absolute bottom-[68px] right-4 animate-fade-in">
            <button
              onClick={handleContinue}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white shadow-glow hover:bg-brand-600"
            >
              See result <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
