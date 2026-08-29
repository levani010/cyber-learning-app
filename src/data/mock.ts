// Shared domain types for the Sentinel prototype.

export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type WorkspaceTab = 'slack' | 'email' | 'browser';
export type ViewKey = 'dashboard' | 'workspace' | 'training' | 'employees';

export interface RiskEvent {
  id: string;
  title: string;
  severity: Severity;
  channel: WorkspaceTab;
  user: string;
  department: string;
  timeAgo: string;
  status: 'blocked' | 'coached' | 'resolved';
  description: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  category: string;
  durationMin: number;
  completionRate: number;
  icon: string;
}

export interface EmployeeRisk {
  id: string;
  name: string;
  role: string;
  department: string;
  avatarColor: string;
  riskScore: number; // 0-100
  incidents: number;
  modulesCompleted: number;
  status: 'safe' | 'watch' | 'at-risk';
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MicroLesson {
  id: string;
  threatType: string;
  title: string;
  subtitle: string;
  severity: Severity;
  icon: string;
  intro: string;
  doDont: { do: string[]; dont: string[] };
  quiz: QuizQuestion[];
  takeaway: string;
}

// ---- Mock data ---------------------------------------------------------

export const INITIAL_ALERTS: RiskEvent[] = [
  {
    id: 'evt-001',
    title: 'Sensitive file shared to external channel',
    severity: 'high',
    channel: 'slack',
    user: 'Marcus Lee',
    department: 'Finance',
    timeAgo: '2m ago',
    status: 'coached',
    description: 'Attempted to post "Q4-Board-Compensation.xlsx" to #vendor-logistics. Action intercepted, micro-lesson delivered.',
  },
  {
    id: 'evt-002',
    title: 'Phishing simulation — credentials entered',
    severity: 'critical',
    channel: 'email',
    user: 'Priya Nair',
    department: 'Sales',
    timeAgo: '9m ago',
    status: 'blocked',
    description: 'Credential harvest link detected in "DocuSign: Please review". Form submission blocked at browser layer.',
  },
  {
    id: 'evt-003',
    title: 'Untrusted download from new domain',
    severity: 'medium',
    channel: 'browser',
    user: 'Dan Okafor',
    department: 'Engineering',
    timeAgo: '21m ago',
    status: 'coached',
    description: 'Executable download from freshly registered domain "update-adobe-portal.cc". Sandbox coaching prompt shown.',
  },
  {
    id: 'evt-004',
    title: 'MFA fatigue push accepted',
    severity: 'high',
    channel: 'browser',
    user: 'Sofia Reyes',
    department: 'HR',
    timeAgo: '38m ago',
    status: 'resolved',
    description: 'Unusual-location MFA prompt approved. Session frozen and Just-in-Time lesson on MFA fatigue delivered.',
  },
  {
    id: 'evt-005',
    title: 'Reply-chain impersonation attempt',
    severity: 'medium',
    channel: 'email',
    user: 'Tom Becker',
    department: 'Legal',
    timeAgo: '1h ago',
    status: 'coached',
    description: 'Lookalike domain replied to a vendor thread requesting updated banking details. Flagged and coached.',
  },
  {
    id: 'evt-006',
    title: 'Public link to internal roadmap',
    severity: 'low',
    channel: 'slack',
    user: 'Aisha Khan',
    department: 'Product',
    timeAgo: '2h ago',
    status: 'resolved',
    description: 'Shared a public-link to "H1-Roadmap-Confidential.pdf" in a customer-facing channel. Visibility corrected.',
  },
];

export const TRAINING_MODULES: TrainingModule[] = [
  { id: 'tm-1', title: 'Spotting phishing emails', category: 'Email', durationMin: 3, completionRate: 92, icon: 'Mail' },
  { id: 'tm-2', title: 'Safe file sharing', category: 'Slack', durationMin: 2, completionRate: 78, icon: 'Share2' },
  { id: 'tm-3', title: 'MFA fatigue defense', category: 'Identity', durationMin: 2, completionRate: 64, icon: 'Smartphone' },
  { id: 'tm-4', title: 'Risky download detection', category: 'Browser', durationMin: 4, completionRate: 71, icon: 'Download' },
  { id: 'tm-5', title: 'Business email compromise', category: 'Email', durationMin: 5, completionRate: 53, icon: 'UserX' },
  { id: 'tm-6', title: 'Password & secrets hygiene', category: 'Identity', durationMin: 3, completionRate: 88, icon: 'KeyRound' },
];

export const EMPLOYEES: EmployeeRisk[] = [
  { id: 'emp-1', name: 'Priya Nair', role: 'Account Exec', department: 'Sales', avatarColor: '#f59e0b', riskScore: 82, incidents: 4, modulesCompleted: 3, status: 'at-risk' },
  { id: 'emp-2', name: 'Sofia Reyes', role: 'Recruiter', department: 'HR', avatarColor: '#ef4444', riskScore: 71, incidents: 3, modulesCompleted: 4, status: 'at-risk' },
  { id: 'emp-3', name: 'Marcus Lee', role: 'Analyst', department: 'Finance', avatarColor: '#0ba5ec', riskScore: 48, incidents: 2, modulesCompleted: 6, status: 'watch' },
  { id: 'emp-4', name: 'Dan Okafor', role: 'Engineer', department: 'Engineering', avatarColor: '#34d399', riskScore: 39, incidents: 1, modulesCompleted: 7, status: 'watch' },
  { id: 'emp-5', name: 'Tom Becker', role: 'Counsel', department: 'Legal', avatarColor: '#a78bfa', riskScore: 28, incidents: 1, modulesCompleted: 8, status: 'safe' },
  { id: 'emp-6', name: 'Aisha Khan', role: 'PM', department: 'Product', avatarColor: '#f472b6', riskScore: 19, incidents: 0, modulesCompleted: 9, status: 'safe' },
];

// ---- Micro-lessons -----------------------------------------------------

export const MICRO_LESSONS: Record<string, MicroLesson> = {
  fileShare: {
    id: 'lesson-file-share',
    threatType: 'Data Exfiltration',
    title: 'Sharing sensitive files safely',
    subtitle: 'A quick lesson on what to check before posting a file',
    severity: 'high',
    icon: 'Share2',
    intro:
      'You were about to share a file marked Confidential into a channel that includes external members. Files classified as Confidential or Restricted must stay in internal, access-controlled spaces.',
    doDont: {
      do: [
        'Check the file classification badge before sharing.',
        'Share in private channels where only verified members exist.',
        'Use the secure file vault link instead of an attachment.',
      ],
      dont: [
        'Don\u2019t post Confidential files in channels with external guests.',
        'Don\u2019t share compensation, customer PII, or roadmap docs externally.',
        'Don\u2019t assume "it\u2019s fine because it\u2019s an old vendor".',
      ],
    },
    quiz: [
      {
        id: 'q1',
        prompt: 'You need to send a Confidential board deck to a vendor. What\u2019s the right move?',
        options: [
          'Attach it in the #vendor-logistics channel',
          'Use the secure file vault and grant view-only access to that vendor',
          'Email it from your personal account',
          'Post a public link and delete it later',
        ],
        correctIndex: 1,
        explanation: 'The secure vault gives auditable, revocable, view-only access without exposing the file in a shared channel.',
      },
    ],
    takeaway: 'Confidential files stay in access-controlled spaces. When in doubt, use the secure vault.',
  },
  phishing: {
    id: 'lesson-phishing',
    threatType: 'Phishing',
    title: 'Recognizing a credential-harvest email',
    subtitle: 'What the red flags in that message really mean',
    severity: 'critical',
    icon: 'Mail',
    intro:
      'That DocuSign email was a simulated phishing attack. It used a lookalike sender, urgency, and a link to a fake login page designed to capture your password. You entered credentials into it \u2014 the platform blocked the submission before it left your device.',
    doDont: {
      do: [
        'Hover over links to inspect the real destination URL.',
        'Check the sender domain character-by-character.',
        'Report suspicious mail with the "Report phishing" button.',
      ],
      dont: [
        'Don\u2019t enter your password into a page a link brought you to.',
        'Don\u2019t trust the logo \u2014 logos are trivially copied.',
        'Don\u2019t act on "urgent" threats without verifying out-of-band.',
      ],
    },
    quiz: [
      {
        id: 'q1',
        prompt: 'Which is the strongest signal this DocuSign email is fake?',
        options: [
          'It has a DocuSign logo',
          'The sender domain is docuslgn-secure.co, not docusign.com',
          'It arrived in your inbox',
          'It asks you to review a document',
        ],
        correctIndex: 1,
        explanation: 'Lookalike domains are the tell. Always read the domain slowly \u2014 swapped letters are the #1 phishing trick.',
      },
    ],
    takeaway: 'Never enter credentials on a page a link brought you to. Verify the sender domain character-by-character.',
  },
  download: {
    id: 'lesson-download',
    threatType: 'Malware Delivery',
    title: 'Risky downloads from new domains',
    subtitle: 'Why that "update" site is dangerous',
    severity: 'medium',
    icon: 'Download',
    intro:
      'You started a download from update-adobe-portal.cc \u2014 a domain registered 2 days ago that mimics Adobe. Newly-registered domains serving installers are a top malware delivery vector.',
    doDont: {
      do: [
        'Download software only from the vendor\u2019s official site.',
        'Check the domain age badge Sentinel shows on browser pages.',
        'Let IT push updates through the managed software center.',
      ],
      dont: [
        'Don\u2019t run installers from search-ad links.',
        'Don\u2019t trust "your player is out of date" popups.',
        'Don\u2019t bypass browser warnings to reach a download.',
      ],
    },
    quiz: [
      {
        id: 'q1',
        prompt: 'A search ad offers "Adobe Flash update". What\u2019s the safest action?',
        options: [
          'Download it \u2014 it\u2019s at the top of the results',
          'Close it and update from Adobe\u2019s official site or IT software center',
          'Run it and let antivirus catch anything bad',
          'Forward it to coworkers so they update too',
        ],
        correctIndex: 1,
        explanation: 'Flash is long dead; any "update" is almost certainly malware. Always source installers from the vendor directly.',
      },
    ],
    takeaway: 'Newly-registered domains serving installers are malware. Get software from the vendor or IT \u2014 never search ads.',
  },
};

export const WORKSPACE_LABEL: Record<WorkspaceTab, string> = {
  slack: 'Slack',
  email: 'Email',
  browser: 'Browser',
};

export const SEVERITY_STYLE: Record<Severity, { label: string; text: string; bg: string; border: string; dot: string }> = {
  critical: { label: 'Critical', text: 'text-danger-400', bg: 'bg-danger-500/10', border: 'border-danger-500/30', dot: 'bg-danger-500' },
  high: { label: 'High', text: 'text-warn-400', bg: 'bg-warn-500/10', border: 'border-warn-500/30', dot: 'bg-warn-500' },
  medium: { label: 'Medium', text: 'text-brand-300', bg: 'bg-brand-500/10', border: 'border-brand-500/30', dot: 'bg-brand-400' },
  low: { label: 'Low', text: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30', dot: 'bg-slate-500' },
};
