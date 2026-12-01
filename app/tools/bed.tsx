import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Check, Moon, Sun } from 'lucide-react-native';
import { Button, Card, Chip, Notice, Screen, SectionTitle, ToggleRow, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { CompletionCard } from '@/components/CompletionCard';
import { BEDTIMES, WIND_DOWN } from '@/lib/content';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';

const minus = (hhmm: string, m: number) => {
  const [h, mm] = hhmm.split(':').map(Number);
  const t = (h * 60 + mm - m + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

export default function BedTool() {
  const g = useGame();
  const { state, stage, greg } = g;
  const b = state.bed;
  const done = state.lastResult?.kind === 'bed';

  return (
    <Screen title="Sleep Routine" eyebrow="Bed">
      {done ? (
        <CompletionCard />
      ) : b.asleep ? (
        <>
          <GregBubble line={state.line} mood="sleepy" stage={stage} name={state.name} />
          <Card>
            <Moon size={28} color={colors.amber} />
            <Text style={ty.h2}>Greg is asleep</Text>
            <Text style={ty.dim}>The room lights are low. Rest mode stays on until you wake him.</Text>
          </Card>
          <Button label="Good morning, Greg" icon={Sun} onPress={g.wake} />
        </>
      ) : (
        <>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <SectionTitle>Target bedtime</SectionTitle>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {BEDTIMES.map((t) => (
              <Chip key={t} label={t} selected={b.bedtime === t} onPress={() => g.setBed({ bedtime: t })} />
            ))}
          </View>
          <SectionTitle>Remind me</SectionTitle>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[15, 30, 60].map((m) => (
              <Chip key={m} label={`${m} min before`} selected={b.reminder === m} onPress={() => g.setBed({ reminder: m })} />
            ))}
          </View>
          <Text style={ty.dim}>Reminder preview: {minus(b.bedtime, b.reminder)}</Text>
          <Card>
            <ToggleRow label="Evening social media block" hint="Simulated. Greg will complain either way." value={b.blockSocial} onChange={(v) => g.setBed({ blockSocial: v })} />
          </Card>
          <SectionTitle>Wind-down</SectionTitle>
          <View style={{ gap: 8 }}>
            {WIND_DOWN.map((w, i) => (
              <Pressable
                key={w}
                onPress={() => g.toggleStep(i)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: b.steps[i] }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingHorizontal: 14, borderRadius: radius.sm, backgroundColor: colors.surface, borderWidth: 1, borderColor: b.steps[i] ? colors.olive : colors.line }}
              >
                <View style={{ width: 24, height: 24, borderRadius: 4, borderWidth: 1.5, borderColor: b.steps[i] ? colors.olive : colors.creamFaint, backgroundColor: b.steps[i] ? colors.olive : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                  {b.steps[i] ? <Check size={16} color={colors.ink} /> : null}
                </View>
                <Text style={{ color: colors.cream, fontFamily: fonts.semibold, fontSize: 16 }}>{w}</Text>
              </Pressable>
            ))}
          </View>
          <Button label="Tuck Greg in" icon={Moon} onPress={g.tuckIn} />
          <Notice title="Heads up" text="Reminders are a preview here; real notifications arrive with the native build. This is a gentle routine, not medical or sleep advice." />
        </>
      )}
    </Screen>
  );
}
