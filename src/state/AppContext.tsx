import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_ALERTS,
  MICRO_LESSONS,
  type MicroLesson,
  type RiskEvent,
} from '@/data/mock';

export interface TrainingRecord {
  id: string;
  employee: string;
  lessonTitle: string;
  threatType: string;
  timeAgo: string;
  result: 'passed' | 'completed';
}

interface InterventionState {
  open: boolean;
  lesson: MicroLesson | null;
  triggerEventId: string | null;
}

interface AppContextValue {
  alerts: RiskEvent[];
  addAlert: (evt: RiskEvent) => void;
  resolveAlert: (id: string) => void;
  trainingLog: TrainingRecord[];
  intervention: InterventionState;
  triggerIntervention: (lessonKey: keyof typeof MICRO_LESSONS, previewEvent: Omit<RiskEvent, 'id' | 'timeAgo' | 'status'>) => void;
  completeIntervention: (result: 'passed' | 'completed') => void;
  closeIntervention: () => void;
  /** count of pending interventions that would fire from the workspace */
  orgRiskScore: number;
  coachedToday: number;
}

const AppContext = createContext<AppContextValue | null>(null);

let idCounter = 100;
const nextId = () => `evt-${++idCounter}`;

export function AppProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<RiskEvent[]>(INITIAL_ALERTS);
  const [trainingLog, setTrainingLog] = useState<TrainingRecord[]>([
    { id: 'tr-1', employee: 'Marcus Lee', lessonTitle: 'Sharing sensitive files safely', threatType: 'Data Exfiltration', timeAgo: '2m ago', result: 'passed' },
    { id: 'tr-2', employee: 'Dan Okafor', lessonTitle: 'Risky downloads from new domains', threatType: 'Malware Delivery', timeAgo: '21m ago', result: 'completed' },
    { id: 'tr-3', employee: 'Sofia Reyes', lessonTitle: 'MFA fatigue defense', threatType: 'Identity', timeAgo: '38m ago', result: 'passed' },
    { id: 'tr-4', employee: 'Tom Becker', lessonTitle: 'Business email compromise', threatType: 'Email', timeAgo: '1h ago', result: 'completed' },
  ]);
  const [intervention, setIntervention] = useState<InterventionState>({
    open: false,
    lesson: null,
    triggerEventId: null,
  });

  const addAlert = useCallback((evt: RiskEvent) => {
    setAlerts((prev) => [evt, ...prev].slice(0, 24));
  }, []);

  const resolveAlert = useCallback((id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'resolved' } : a)),
    );
  }, []);

  const triggerIntervention = useCallback(
    (
      lessonKey: keyof typeof MICRO_LESSONS,
      previewEvent: Omit<RiskEvent, 'id' | 'timeAgo' | 'status'>,
    ) => {
      const lesson = MICRO_LESSONS[lessonKey];
      if (!lesson) return;
      const id = nextId();
      const evt: RiskEvent = {
        ...previewEvent,
        id,
        timeAgo: 'just now',
        status: 'coached',
      };
      setAlerts((prev) => [evt, ...prev].slice(0, 24));
      setIntervention({ open: true, lesson, triggerEventId: id });
    },
    [],
  );

  const completeIntervention = useCallback(
    (result: 'passed' | 'completed') => {
      const { lesson, triggerEventId } = intervention;
      if (!lesson) return;
      setTrainingLog((prev) =>
        [
          {
            id: `tr-${Date.now()}`,
            employee: 'You (live demo)',
            lessonTitle: lesson.title,
            threatType: lesson.threatType,
            timeAgo: 'just now',
            result,
          },
          ...prev,
        ].slice(0, 12),
      );
      if (triggerEventId) {
        setAlerts((prev) =>
          prev.map((a) => (a.id === triggerEventId ? { ...a, status: 'resolved' } : a)),
        );
      }
      setIntervention({ open: false, lesson: null, triggerEventId: null });
    },
    [intervention],
  );

  const closeIntervention = useCallback(() => {
    setIntervention({ open: false, lesson: null, triggerEventId: null });
  }, []);

  const coachedToday = trainingLog.length;
  const orgRiskScore = useMemo(() => {
    const sevWeight: Record<string, number> = { critical: 30, high: 20, medium: 12, low: 6 };
    const live = alerts.filter((a) => a.status !== 'resolved');
    const raw = live.reduce((sum, a) => sum + sevWeight[a.severity], 0);
    // bounded 12..86
    return Math.max(12, Math.min(86, 34 + raw - coachedToday));
  }, [alerts, coachedToday]);

  const value: AppContextValue = {
    alerts,
    addAlert,
    resolveAlert,
    trainingLog,
    intervention,
    triggerIntervention,
    completeIntervention,
    closeIntervention,
    orgRiskScore,
    coachedToday,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
