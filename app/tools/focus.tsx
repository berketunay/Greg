import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Pause, Play, ShieldCheck } from 'lucide-react-native';
import { Button, Card, Chip, Screen, SectionTitle, ToggleRow, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { CompletionCard } from '@/components/CompletionCard';
import { Ring, useNow } from '@/components/Timer';
import { fmtClock, remainingMs } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts } from '@/lib/theme';

const STATUS = [
  'Staring at a blank document',
  'Typed a title. Taking a moment',
  'Opening 14 tabs for research',
  'Pretending to take notes',
  'Actually working. Alarming',
  'Almost done and suspiciously proud',
];

export default function FocusTool() {
  const g = useGame();
  const { state, stage, greg } = g;
  const active = state.active?.kind === 'focus' ? state.active : null;
  const busy = !!state.active && !active;
  const [mins, setMins] = useState(state.routine === 'tiny' ? 5 : 25);
  const [block, setBlock] = useState(true);
  const now = useNow(500, !!active);
  const done = !state.active && state.lastResult?.kind === 'focus';
  const rem = active ? remainingMs(active, now) : 0;
  const p = active ? 1 - rem / active.durationMs : 0;

  return (
    <Screen title="Focus Mode" eyebrow="Desk">
      {done ? (
        <CompletionCard />
      ) : active ? (
        <>
          <Ring progress={p} label={fmtClock(rem)} sub={active.pausedAt ? 'paused' : 'in focus'} />
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Card>
            <Text style={ty.label}>Greg's status</Text>
            <Text style={{ color: colors.cream, fontFamily: fonts.semibold, fontSize: 16 }}>{STATUS[Math.min(STATUS.length - 1, Math.floor(p * STATUS.length))]}</Text>
            {active.meta.block ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={14} color={colors.ok} />
                <Text style={ty.dim}>Distractions blocked (simulated)</Text>
              </View>
            ) : null}
          </Card>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {active.pausedAt ? (
              <Button label="Resume" icon={Play} style={{ flex: 1 }} onPress={g.resumeSession} />
            ) : (
              <Button label="Pause" icon={Pause} variant="secondary" style={{ flex: 1 }} onPress={g.pauseSession} />
            )}
            <Button label="Cancel" variant="ghost" style={{ flex: 1 }} onPress={g.cancelSession} />
          </View>
          {state.demoMode ? <Button label="Demo: finish now" variant="ghost" onPress={g.skipToEnd} /> : null}
        </>
      ) : (
        <>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <SectionTitle>Session length</SectionTitle>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {[5, 15, 25, 50].map((m) => (
              <Chip key={m} label={`${m} min`} selected={mins === m} onPress={() => setMins(m)} />
            ))}
          </View>
          <Card>
            <ToggleRow label="Block distractions" hint="Simulated. Shows a shield-style status, nothing is really blocked." value={block} onChange={setBlock} />
          </Card>
          {busy ? <Text style={ty.dim}>Another activity is running. Finish or end it first.</Text> : null}
          <Button label={`Start ${mins} min focus`} icon={Play} disabled={busy} onPress={() => g.startSession('focus', mins, { block })} />
          <Text style={ty.dim}>The timer uses real clock time, so it stays accurate if you leave the app.</Text>
        </>
      )}
    </Screen>
  );
}
