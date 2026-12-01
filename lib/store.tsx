import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DONE_MOOD, STAGE_NAMES, TOOLS, TOOL_ORDER } from './content';
import { pickLine } from './dialogue';
import { EPISODES, episodeById, nextEpisode } from './episodes';
import {
  deriveGreg, effectiveStage, periodOf, realStage, remainingMs, todayKey, toolLevel, effCounts, totalOf,
} from './logic';
import {
  GameState, Humor, Mood, ProfileId, Routine, SessionKind, Stage, ToolId,
} from './types';

const KEY = 'roommate.game.v1';
const zero = (): Record<ToolId, number> => ({ phone: 0, focus: 0, breathe: 0, piggy: 0, bed: 0, notebook: 0 });
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function makeInitial(): GameState {
  return {
    onboarded: false,
    name: 'Greg',
    dominant: 'scroller',
    secondary: 'procrastinator',
    weights: { scroller: 0, procrastinator: 0, overthinker: 0, impulse: 0, nightowl: 0, slob: 0 },
    goals: [],
    routine: 'steady',
    humor: 'sarcastic',
    haptics: true,
    reminders: false,
    startedAt: Date.now(),
    counts: zero(),
    demoCounts: zero(),
    demoMode: true,
    demoStage: null,
    stagesReached: {},
    mood: 'lazy',
    moodUntil: 0,
    line: "Oh. You're here. I was just about to do nothing.",
    lineAt: 0,
    recent: {},
    active: null,
    lastResult: null,
    pendingEpisode: null,
    seen: {},
    traits: { grounded: 0, cheerleader: 0 },
    log: [],
    savings: { goal: null, saved: 0, avoided: 0, goalDone: false, entries: [], wait: null },
    bed: { bedtime: '23:00', reminder: 30, blockSocial: true, steps: [false, false, false, false], asleep: false },
    journal: [],
    restDay: null,
    restCount: 0,
  };
}

function speak(s: GameState, event: string, mood?: Mood, moodMs = 90000): Partial<GameState> {
  const r = pickLine(event, s.recent[event] ?? [], s.humor);
  return {
    line: r.line,
    lineAt: Date.now(),
    recent: { ...s.recent, [event]: r.recent },
    ...(mood ? { mood, moodUntil: Date.now() + moodMs } : {}),
  };
}

function complete(
  s: GameState,
  kind: ToolId,
  o: { demo: boolean; event?: string; logText: string },
): GameState {
  const levelBefore = toolLevel(kind, s);
  const stageBefore = effectiveStage(s);
  const realBefore = realStage(s);
  let n: GameState = {
    ...s,
    counts: o.demo ? s.counts : { ...s.counts, [kind]: s.counts[kind] + 1 },
    demoCounts: o.demo ? { ...s.demoCounts, [kind]: s.demoCounts[kind] + 1 } : s.demoCounts,
    active: null,
    restDay: null,
  };
  const levelAfter = toolLevel(kind, n);
  const stageAfter = effectiveStage(n);
  const meta = TOOLS[kind];
  let change =
    levelAfter > levelBefore
      ? `${meta.object}: ${meta.states[levelBefore]} → ${meta.states[levelAfter]}`
      : `${meta.object} stays ${meta.states[levelAfter].toLowerCase()}. Greg is quietly getting used to this.`;
  if (stageAfter > stageBefore) change += `\nGreg has entered ${STAGE_NAMES[stageAfter]}.`;
  const log = [{ id: uid(), ts: Date.now(), kind, text: o.logText, demo: o.demo }, ...s.log];
  const rs = realStage(n);
  const stagesReached = { ...s.stagesReached };
  if (!o.demo && rs > realBefore && rs > 1) {
    stagesReached[rs as 2 | 3] = Date.now();
    log.unshift({ id: uid(), ts: Date.now(), kind: 'stage', text: `Reached ${STAGE_NAMES[rs]}` });
  }
  let pending = n.pendingEpisode;
  if (!pending) pending = nextEpisode(kind, Object.keys(n.seen));
  n = {
    ...n,
    log: log.slice(0, 200),
    stagesReached,
    pendingEpisode: pending,
    ...speak(n, o.event ?? `${kind}_done`, DONE_MOOD[kind], 120000),
  };
  n.lastResult = { kind, line: n.line, change, episodeId: pending, demo: o.demo, ts: Date.now() };
  return n;
}

interface Store {
  state: GameState;
  loaded: boolean;
  now: number;
  stage: Stage;
  realStage: Stage;
  counts: Record<ToolId, number>;
  levels: Record<ToolId, 0 | 1 | 2>;
  greg: { mood: Mood; spot: ReturnType<typeof deriveGreg>['spot'] };
  patch: (p: Partial<GameState>) => void;
  finishOnboarding: (d: {
    name: string; dominant: ProfileId; secondary: ProfileId; weights: Record<ProfileId, number>;
    goals: string[]; routine: Routine; humor: Humor;
  }) => void;
  say: (event: string, mood?: Mood) => void;
  refreshGreeting: () => void;
  startSession: (kind: SessionKind, minutes: number, meta?: any) => void;
  pauseSession: () => void;
  resumeSession: () => void;
  cancelSession: () => void;
  skipToEnd: () => void;
  dismissResult: () => void;
  setGoal: (name: string, target: number) => void;
  addSaving: (amount: number, note: string) => void;
  addAvoided: (note: string, amount?: number) => void;
  startWait: (item: string) => void;
  skipWait: () => void;
  resolveWait: (skipped: boolean) => void;
  setBed: (p: Partial<GameState['bed']>) => void;
  toggleStep: (i: number) => void;
  tuckIn: () => void;
  wake: () => void;
  addJournal: (prompt: string, text: string) => void;
  deleteJournal: (id: string) => void;
  chooseEpisode: (id: string, choice: 'a' | 'b') => void;
  takeRest: () => void;
  endRest: () => void;
  setDemoStage: (s: Stage | null) => void;
  resetDemo: () => void;
  resetAll: () => Promise<void>;
  clearSavings: () => void;
  clearJournal: () => void;
}

const Ctx = createContext<Store>(null as unknown as Store);
export const useGame = () => useContext(Ctx);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(makeInitial);
  const [loaded, setLoaded] = useState(false);
  const [now, setNow] = useState(Date.now());
  const ref = useRef(state);
  ref.current = state;
  const midAt = useRef(Date.now());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          const base = makeInitial();
          setState({
            ...base, ...parsed,
            counts: { ...base.counts, ...parsed.counts },
            demoCounts: { ...base.demoCounts, ...parsed.demoCounts },
            savings: { ...base.savings, ...parsed.savings },
            bed: { ...base.bed, ...parsed.bed },
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const actions = useMemo(() => {
    const commit = (fn: (s: GameState) => GameState) => setState((p) => fn(p));
    const finish = (demo: boolean) =>
      commit((s) => {
        const a = s.active;
        if (!a) return s;
        const mins = Math.round(a.durationMs / 60000);
        const text =
          a.kind === 'phone'
            ? `Blocked ${a.meta.apps?.length ?? 0} apps for ${mins} min (simulated)`
            : a.kind === 'focus'
              ? `Focused for ${mins} min`
              : `Breathed for ${mins} min`;
        return complete(s, a.kind, { demo, logText: text });
      });

    const a: Omit<Store, 'state' | 'loaded' | 'now' | 'stage' | 'realStage' | 'counts' | 'levels' | 'greg'> & { _finish: (d: boolean) => void } = {
      _finish: finish,
      patch: (p) => commit((s) => ({ ...s, ...p })),
      finishOnboarding: (d) =>
        commit((s) => ({
          ...s, ...d, onboarded: true, startedAt: Date.now(),
          ...speak({ ...s, humor: d.humor }, 'greet_' + periodOf(new Date()), 'lazy'),
        })),
      say: (event, mood) => commit((s) => ({ ...s, ...speak(s, event, mood) })),
      refreshGreeting: () =>
        commit((s) => {
          if (s.active || Date.now() - s.lineAt < 20 * 60000) return s;
          if (s.restDay === todayKey()) return { ...s, ...speak(s, 'rest') };
          const useIdle = Math.random() < 0.5;
          return { ...s, ...speak(s, useIdle ? 'idle_' + s.dominant : 'greet_' + periodOf(new Date())) };
        }),
      startSession: (kind, minutes, meta = {}) => {
        midAt.current = Date.now();
        commit((s) =>
          s.active
            ? s
            : {
                ...s,
                lastResult: null,
                active: { kind, startedAt: Date.now(), durationMs: minutes * 60000, pausedAt: null, pausedTotal: 0, meta },
                ...speak(s, `${kind}_start`),
              },
        );
      },
      pauseSession: () => commit((s) => (s.active && !s.active.pausedAt ? { ...s, active: { ...s.active, pausedAt: Date.now() } } : s)),
      resumeSession: () =>
        commit((s) =>
          s.active && s.active.pausedAt
            ? { ...s, active: { ...s.active, pausedTotal: s.active.pausedTotal + (Date.now() - s.active.pausedAt), pausedAt: null } }
            : s,
        ),
      cancelSession: () =>
        commit((s) => (s.active ? { ...s, active: null, ...speak(s, s.active.kind === 'phone' ? 'phone_cancel' : 'session_cancel', 'lazy') } : s)),
      skipToEnd: () => finish(true),
      dismissResult: () => commit((s) => ({ ...s, lastResult: null })),

      setGoal: (name, target) =>
        commit((s) => ({
          ...s,
          savings: { ...s.savings, goal: { name, target }, goalDone: target > 0 && s.savings.saved >= target },
        })),
      addSaving: (amount, note) =>
        commit((s) => {
          if (!(amount > 0)) return s;
          const saved = s.savings.saved + amount;
          const goalDone = !!s.savings.goal && saved >= s.savings.goal.target;
          const justDone = goalDone && !s.savings.goalDone;
          const n = {
            ...s,
            savings: {
              ...s.savings, saved, goalDone,
              entries: [{ id: uid(), ts: Date.now(), amount, kind: 'save' as const, note }, ...s.savings.entries].slice(0, 100),
            },
          };
          return complete(n, 'piggy', { demo: false, event: justDone ? 'piggy_goal' : 'piggy_save', logText: justDone ? 'Reached the savings goal' : 'Added to the piggy bank' });
        }),
      addAvoided: (note, amount = 0) =>
        commit((s) => {
          const n = {
            ...s,
            savings: {
              ...s.savings, avoided: s.savings.avoided + 1,
              entries: [{ id: uid(), ts: Date.now(), amount, kind: 'avoided' as const, note }, ...s.savings.entries].slice(0, 100),
            },
          };
          return complete(n, 'piggy', { demo: false, event: 'piggy_avoid', logText: 'Skipped an impulse purchase' });
        }),
      startWait: (item) => commit((s) => ({ ...s, savings: { ...s.savings, wait: { item, until: Date.now() + 24 * 3600000 } } })),
      skipWait: () => commit((s) => (s.savings.wait ? { ...s, savings: { ...s.savings, wait: { ...s.savings.wait, until: Date.now() } } } : s)),
      resolveWait: (skipped) => {
        const w = ref.current.savings.wait;
        if (!w) return;
        commit((s) => ({ ...s, savings: { ...s.savings, wait: null }, ...(skipped ? {} : speak(s, 'wait_end')) }));
        if (skipped) a.addAvoided(w.item);
      },

      setBed: (p) => commit((s) => ({ ...s, bed: { ...s.bed, ...p } })),
      toggleStep: (i) =>
        commit((s) => {
          const steps = s.bed.steps.map((v, k) => (k === i ? !v : v));
          const first = !s.bed.steps.some(Boolean) && steps.some(Boolean);
          return { ...s, bed: { ...s.bed, steps }, ...(first ? speak(s, 'bed_start', 'negotiating') : {}) };
        }),
      tuckIn: () =>
        commit((s) =>
          s.bed.asleep ? s : complete({ ...s, bed: { ...s.bed, asleep: true } }, 'bed', { demo: false, logText: 'Tucked Greg in for the night' }),
        ),
      wake: () =>
        commit((s) => ({ ...s, bed: { ...s.bed, asleep: false, steps: [false, false, false, false] }, ...speak(s, 'greet_morning', 'sleepy') })),

      addJournal: (prompt, text) =>
        commit((s) => {
          const t = text.trim();
          if (!t) return s;
          const n = { ...s, journal: [{ id: uid(), ts: Date.now(), prompt, text: t }, ...s.journal] };
          return complete(n, 'notebook', { demo: false, logText: 'Wrote in the Thought Dump' });
        }),
      deleteJournal: (id) => commit((s) => ({ ...s, journal: s.journal.filter((j) => j.id !== id) })),

      chooseEpisode: (id, choice) =>
        commit((s) => {
          if (s.seen[id]) return s;
          const ep = episodeById(id);
          return {
            ...s,
            seen: { ...s.seen, [id]: { choice, ts: Date.now() } },
            pendingEpisode: s.pendingEpisode === id ? null : s.pendingEpisode,
            traits: {
              grounded: s.traits.grounded + (choice === 'a' ? 1 : 0),
              cheerleader: s.traits.cheerleader + (choice === 'b' ? 1 : 0),
            },
            log: [{ id: uid(), ts: Date.now(), kind: 'episode' as const, text: ep ? ep.title : 'Episode' }, ...s.log].slice(0, 200),
            mood: 'proud' as Mood,
            moodUntil: Date.now() + 60000,
          };
        }),

      takeRest: () =>
        commit((s) => ({
          ...s, restDay: todayKey(), restCount: s.restCount + 1,
          log: [{ id: uid(), ts: Date.now(), kind: 'rest' as const, text: 'Took a rest day. No guilt.' }, ...s.log].slice(0, 200),
          ...speak(s, 'rest', 'resting', 12 * 3600000),
        })),
      endRest: () => commit((s) => ({ ...s, restDay: null, ...speak(s, 'rest_end', 'lazy') })),

      setDemoStage: (st) => commit((s) => ({ ...s, demoStage: st })),
      resetDemo: () => commit((s) => ({ ...s, demoCounts: zero(), demoStage: null })),
      resetAll: async () => {
        await AsyncStorage.removeItem(KEY).catch(() => {});
        setState(makeInitial());
      },
      clearSavings: () => commit((s) => ({ ...s, savings: makeInitial().savings })),
      clearJournal: () => commit((s) => ({ ...s, journal: [] })),
    };
    return a;
  }, []);

  // One heartbeat: finishes timed sessions (even after a refresh), rotates mid-session lines, refreshes "now".
  useEffect(() => {
    const t = setInterval(() => {
      const s = ref.current;
      const n = Date.now();
      const act = s.active;
      if (act && !act.pausedAt) {
        if (remainingMs(act, n) <= 0) {
          actions._finish(false);
        } else if (n - midAt.current > 30000) {
          midAt.current = n;
          actions.say(`${act.kind}_mid`);
        }
      }
      setNow((p) => (act || n - p > 20000 ? n : p));
    }, 1000);
    return () => clearInterval(t);
  }, [actions]);

  const value = useMemo<Store>(() => {
    const levels = {} as Record<ToolId, 0 | 1 | 2>;
    TOOL_ORDER.forEach((k) => (levels[k] = toolLevel(k, state)));
    const { _finish, ...rest } = actions;
    return {
      ...rest,
      state, loaded, now,
      stage: effectiveStage(state),
      realStage: realStage(state),
      counts: effCounts(state),
      levels,
      greg: deriveGreg(state, now),
    };
  }, [state, loaded, now, actions]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export { EPISODES, totalOf };
