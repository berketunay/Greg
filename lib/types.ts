export type ProfileId = 'scroller' | 'procrastinator' | 'overthinker' | 'impulse' | 'nightowl' | 'slob';
export type ToolId = 'phone' | 'focus' | 'breathe' | 'piggy' | 'bed' | 'notebook';
export type SessionKind = 'phone' | 'focus' | 'breathe';
export type Mood =
  | 'lazy' | 'scrolling' | 'annoyed' | 'angry' | 'negotiating' | 'bored'
  | 'focused' | 'relaxed' | 'sleepy' | 'proud' | 'overconfident' | 'resting';
export type Humor = 'gentle' | 'sarcastic' | 'chaotic';
export type Stage = 1 | 2 | 3;
export type Spot = 'couch' | 'desk' | 'bed' | 'plant';
export type Routine = 'tiny' | 'steady' | 'ambitious';

export interface Session {
  kind: SessionKind;
  startedAt: number;
  durationMs: number;
  pausedAt: number | null;
  pausedTotal: number;
  meta: { apps?: string[]; block?: boolean; haptics?: boolean };
}

export interface LogEntry {
  id: string;
  ts: number;
  kind: ToolId | 'rest' | 'episode' | 'stage';
  text: string;
  demo?: boolean;
}

export interface LastResult {
  kind: ToolId;
  line: string;
  change: string;
  episodeId: string | null;
  demo: boolean;
  ts: number;
}

export interface SavingsEntry {
  id: string;
  ts: number;
  amount: number;
  kind: 'save' | 'avoided';
  note: string;
}

export interface JournalEntry {
  id: string;
  ts: number;
  prompt: string;
  text: string;
}

export interface GameState {
  onboarded: boolean;
  name: string;
  dominant: ProfileId;
  secondary: ProfileId;
  weights: Record<ProfileId, number>;
  goals: string[];
  routine: Routine;
  humor: Humor;
  haptics: boolean;
  reminders: boolean;
  startedAt: number;

  counts: Record<ToolId, number>;
  demoCounts: Record<ToolId, number>;
  demoMode: boolean;
  demoStage: Stage | null;
  stagesReached: Partial<Record<2 | 3, number>>;

  mood: Mood;
  moodUntil: number;
  line: string;
  lineAt: number;
  recent: Record<string, number[]>;

  active: Session | null;
  lastResult: LastResult | null;

  pendingEpisode: string | null;
  seen: Record<string, { choice: 'a' | 'b'; ts: number }>;
  traits: { grounded: number; cheerleader: number };
  log: LogEntry[];

  savings: {
    goal: { name: string; target: number } | null;
    saved: number;
    avoided: number;
    goalDone: boolean;
    entries: SavingsEntry[];
    wait: { item: string; until: number } | null;
  };
  bed: { bedtime: string; reminder: number; blockSocial: boolean; steps: boolean[]; asleep: boolean };
  journal: JournalEntry[];
  restDay: string | null;
  restCount: number;
}
