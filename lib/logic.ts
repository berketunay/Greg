import { GOALS, PROFILES, TOOL_ORDER } from './content';
import { GameState, Mood, Session, Spot, Stage, ToolId } from './types';

export const todayKey = (t: number = Date.now()) => new Date(t).toDateString();

export function effCounts(s: GameState): Record<ToolId, number> {
  const out = {} as Record<ToolId, number>;
  TOOL_ORDER.forEach((k) => {
    out[k] = s.counts[k] + (s.demoMode ? s.demoCounts[k] : 0);
  });
  return out;
}

export const totalOf = (c: Record<ToolId, number>) => TOOL_ORDER.reduce((a, k) => a + c[k], 0);

export function stageFromTotal(t: number): Stage {
  return t >= 10 ? 3 : t >= 4 ? 2 : 1;
}

export const realStage = (s: GameState): Stage => stageFromTotal(totalOf(s.counts));

export function effectiveStage(s: GameState): Stage {
  return s.demoStage ?? stageFromTotal(totalOf(effCounts(s)));
}

export function toolLevel(tool: ToolId, s: GameState): 0 | 1 | 2 {
  if (s.demoStage) return (s.demoStage - 1) as 0 | 1 | 2;
  const c = effCounts(s)[tool];
  if (tool === 'piggy') return s.savings.goalDone ? 2 : c > 0 ? 1 : 0;
  return c === 0 ? 0 : c < 3 ? 1 : 2;
}

export function remainingMs(sess: Session, now: number): number {
  const elapsed = (sess.pausedAt ?? now) - sess.startedAt - sess.pausedTotal;
  return Math.max(0, sess.durationMs - elapsed);
}

export function periodOf(d: Date): 'morning' | 'afternoon' | 'evening' | 'night' {
  const h = d.getHours();
  if (h >= 5 && h < 11) return 'morning';
  if (h >= 11 && h < 18) return 'afternoon';
  if (h >= 18 && h < 23) return 'evening';
  return 'night';
}

const spotFor = (m: Mood): Spot =>
  m === 'focused' ? 'desk' : m === 'relaxed' ? 'plant' : m === 'sleepy' || m === 'resting' ? 'bed' : 'couch';

// Greg's displayed mood + where he sits. Derived from session progress, recent events and time of day.
export function deriveGreg(s: GameState, nowMs: number): { mood: Mood; spot: Spot } {
  const a = s.active;
  if (a) {
    const p = 1 - remainingMs(a, nowMs) / a.durationMs;
    if (a.kind === 'phone') return { mood: p < 0.25 ? 'angry' : p < 0.6 ? 'bored' : p < 0.9 ? 'relaxed' : 'proud', spot: 'couch' };
    if (a.kind === 'focus') return { mood: p < 0.15 ? 'annoyed' : p < 0.85 ? 'focused' : 'proud', spot: 'desk' };
    return { mood: p < 0.2 ? 'annoyed' : 'relaxed', spot: 'plant' };
  }
  if (s.bed.asleep) return { mood: 'sleepy', spot: 'bed' };
  const now = new Date(nowMs);
  if (s.restDay === now.toDateString()) return { mood: 'resting', spot: 'bed' };
  if (nowMs < s.moodUntil) return { mood: s.mood, spot: spotFor(s.mood) };
  const stage = effectiveStage(s);
  const period = periodOf(now);
  if (period === 'morning') return { mood: 'sleepy', spot: 'bed' };
  if (period === 'afternoon') {
    if (stage === 3) return { mood: 'overconfident', spot: 'desk' };
    if (stage === 2) return { mood: 'focused', spot: 'desk' };
    return { mood: 'scrolling', spot: 'couch' };
  }
  if (period === 'evening') return stage > 1 ? { mood: 'relaxed', spot: 'plant' } : { mood: 'lazy', spot: 'couch' };
  // night (23:00–05:00): negotiating a later bedtime until 2 AM, then asleep
  const h = now.getHours();
  return h >= 23 || h < 2 ? { mood: 'negotiating', spot: 'couch' } : { mood: 'sleepy', spot: 'bed' };
}

export function suggestedTool(s: GameState): ToolId {
  const dom = PROFILES[s.dominant].tools;
  const sec = PROFILES[s.secondary].tools;
  const goalTools = GOALS.filter((g) => s.goals.includes(g.id)).map((g) => g.tool);
  const order = Array.from(new Set<ToolId>([dom[0], sec[0], ...goalTools, ...dom, ...TOOL_ORDER]));
  const today = todayKey();
  const doneToday = (t: ToolId) => s.log.some((l) => l.kind === t && todayKey(l.ts) === today);
  return order.find((t) => !doneToday(t)) ?? order[0];
}

export const money = (n: number) => '$' + (Math.round(n * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });

export const fmtClock = (ms: number) => {
  const t = Math.ceil(ms / 1000);
  const m = Math.floor(t / 60);
  const sec = t % 60;
  return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
};

export const fmtDate = (ts: number) =>
  new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
