import React, { useState } from 'react';
import { Modal, Text, View } from 'react-native';
import { Button, Card, Chip, Notice, Screen, SectionTitle, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { CompletionCard } from '@/components/CompletionCard';
import { Ring, useNow } from '@/components/Timer';
import { ShieldScreen } from '@/components/ShieldScreen';
import { APPS } from '@/lib/content';
import { fmtClock, remainingMs } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts } from '@/lib/theme';
import { ShieldCheck, Eye } from 'lucide-react-native';

export default function PhoneTool() {
  const g = useGame();
  const { state, stage, greg } = g;
  const active = state.active?.kind === 'phone' ? state.active : null;
  const busy = !!state.active && !active;
  const [apps, setApps] = useState<string[]>(['TikTok', 'Instagram']);
  const [mins, setMins] = useState(state.routine === 'tiny' ? 15 : 30);
  const [shield, setShield] = useState(false);
  const now = useNow(500, !!active);
  const done = !state.active && state.lastResult?.kind === 'phone';
  const toggle = (a: string) => setApps((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));

  return (
    <Screen title="Digital Detox" eyebrow="Smartphone" tag="Simulation">
      {done ? (
        <CompletionCard />
      ) : active ? (
        <>
          <Ring
            progress={1 - remainingMs(active, now) / active.durationMs}
            label={fmtClock(remainingMs(active, now))}
            sub="blocking in progress"
          />
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Card>
            <Text style={ty.label}>Blocked (simulated)</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {(active.meta.apps ?? []).map((a) => (
                <View key={a} style={{ backgroundColor: colors.surfaceHi, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 4 }}>
                  <Text style={{ color: colors.cream, fontFamily: fonts.semibold }}>{a}</Text>
                </View>
              ))}
            </View>
          </Card>
          <Button label="Peek at Greg's shield screen" variant="secondary" icon={Eye} onPress={() => setShield(true)} />
          <Button label="End early" variant="ghost" onPress={g.cancelSession} />
          {state.demoMode ? <Button label="Demo: finish now" variant="ghost" onPress={g.skipToEnd} /> : null}
        </>
      ) : (
        <>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Notice
            title="Simulation"
            text="ROOMMATE can't block other apps in this build. A native iOS version could use Screen Time APIs. For now it's a practice run with a real timer."
          />
          <SectionTitle>Apps Greg loves</SectionTitle>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {APPS.map((a) => (
              <Chip key={a} label={a} selected={apps.includes(a)} onPress={() => toggle(a)} />
            ))}
          </View>
          <SectionTitle>How long</SectionTitle>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {[15, 30, 60, 120].map((m) => (
              <Chip key={m} label={m === 120 ? '2 h' : `${m} min`} selected={mins === m} onPress={() => setMins(m)} />
            ))}
          </View>
          {busy ? <Text style={ty.dim}>Another activity is running. Finish or end it first.</Text> : null}
          <Button
            label={apps.length ? `Block ${apps.length} app${apps.length > 1 ? 's' : ''} for ${mins === 120 ? '2 h' : mins + ' min'}` : 'Pick at least one app'}
            icon={ShieldCheck}
            disabled={!apps.length || busy}
            onPress={() => g.startSession('phone', mins, { apps })}
          />
        </>
      )}
      <Modal visible={shield} animationType="fade" onRequestClose={() => setShield(false)}>
        <ShieldScreen onClose={() => setShield(false)} />
      </Modal>
    </Screen>
  );
}
