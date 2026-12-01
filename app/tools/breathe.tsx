import React, { useEffect, useRef, useState } from 'react';
import { Platform, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Wind } from 'lucide-react-native';
import { Button, Chip, Screen, SectionTitle, ToggleRow, Card, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { CompletionCard } from '@/components/CompletionCard';
import { useNow } from '@/components/Timer';
import { TOOLS } from '@/lib/content';
import { fmtClock, remainingMs } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts } from '@/lib/theme';

const IN = 4000;
const CYCLE = 10000;
const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)));

export default function BreatheTool() {
  const g = useGame();
  const { state, stage, greg, levels } = g;
  const active = state.active?.kind === 'breathe' ? state.active : null;
  const busy = !!state.active && !active;
  const [mins, setMins] = useState(1);
  const [haptics, setHaptics] = useState(state.haptics);
  const now = useNow(100, !!active);
  const done = !state.active && state.lastResult?.kind === 'breathe';
  const rem = active ? remainingMs(active, now) : 0;
  const elapsed = active ? active.durationMs - rem : 0;
  const t = elapsed % CYCLE;
  const inhale = t < IN;
  const scale = inhale ? 0.5 + 0.5 * ease(t / IN) : 1 - 0.5 * ease((t - IN) / (CYCLE - IN));
  const last = useRef<boolean | null>(null);
  useEffect(() => {
    if (!active || !(active.meta.haptics ?? false) || Platform.OS === 'web') return;
    if (last.current !== inhale) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    last.current = inhale;
  }, [inhale, active]);

  const D = 240;
  return (
    <Screen title="Breathing" eyebrow="Plant">
      {done ? (
        <CompletionCard />
      ) : active ? (
        <>
          <View style={{ height: D + 20, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ width: D, height: D, borderRadius: D / 2, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' }}>
              <View
                style={{
                  width: D * scale, height: D * scale, borderRadius: D, backgroundColor: colors.olive, opacity: 0.9,
                  alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.ink }}>{inhale ? 'Inhale' : 'Exhale'}</Text>
              </View>
            </View>
          </View>
          <Text style={{ textAlign: 'center', fontFamily: fonts.display, fontSize: 32, color: colors.cream }}>{fmtClock(rem)}</Text>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Button label="End early" variant="ghost" onPress={g.cancelSession} />
          {state.demoMode ? <Button label="Demo: finish now" variant="ghost" onPress={g.skipToEnd} /> : null}
        </>
      ) : (
        <>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Card>
            <Text style={ty.label}>The plant today</Text>
            <Text style={ty.h3}>{TOOLS.breathe.states[levels.breathe]}</Text>
            <Text style={ty.dim}>Each finished session helps it grow: wilted, growing, flowering.</Text>
          </Card>
          <SectionTitle>Length</SectionTitle>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Chip label="1 minute" selected={mins === 1} onPress={() => setMins(1)} />
            <Chip label="3 minutes" selected={mins === 3} onPress={() => setMins(3)} />
          </View>
          <Card>
            <ToggleRow label="Soft haptic cue" hint="A gentle tap when the breath changes (phones only)." value={haptics} onChange={setHaptics} />
          </Card>
          {busy ? <Text style={ty.dim}>Another activity is running. Finish or end it first.</Text> : null}
          <Button label={`Breathe for ${mins} min`} icon={Wind} disabled={busy} onPress={() => g.startSession('breathe', mins, { haptics })} />
        </>
      )}
    </Screen>
  );
}
