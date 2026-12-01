import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Button, Card, Chip, Notice, Screen, SectionTitle, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { CompletionCard } from '@/components/CompletionCard';
import { useNow } from '@/components/Timer';
import { TOOLS } from '@/lib/content';
import { fmtDate, money } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';

function Field(props: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput
      placeholderTextColor={colors.creamFaint}
      {...props}
      style={[
        { minHeight: 48, borderRadius: radius.sm, backgroundColor: colors.surfaceHi, borderWidth: 1, borderColor: colors.line, color: colors.cream, fontFamily: fonts.semibold, fontSize: 16, paddingHorizontal: 14 },
        props.style,
      ]}
    />
  );
}

export default function PiggyTool() {
  const g = useGame();
  const { state, stage, greg, levels } = g;
  const sv = state.savings;
  const now = useNow(1000, !!sv.wait);
  const [gName, setGName] = useState('');
  const [gTarget, setGTarget] = useState('');
  const [amt, setAmt] = useState('');
  const [skipItem, setSkipItem] = useState('');
  const [skipAmt, setSkipAmt] = useState('');
  const [waitItem, setWaitItem] = useState('');
  const done = state.lastResult?.kind === 'piggy';

  const add = (v: number) => { if (v > 0) { g.addSaving(v, ''); setAmt(''); } };
  const pct = sv.goal ? Math.min(1, sv.saved / sv.goal.target) : 0;
  const waitLeft = sv.wait ? Math.max(0, sv.wait.until - now) : 0;
  const hrs = Math.floor(waitLeft / 3600000);
  const mins = Math.ceil((waitLeft % 3600000) / 60000);

  return (
    <Screen title="Financial Glow-Up" eyebrow="Piggy bank" tag="Manual">
      {done ? (
        <CompletionCard />
      ) : (
        <>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Notice tone="olive" title="Private & manual" text="No bank connections. Amounts stay on this device. Skipping a purchase counts just as much as saving." />

          <Card>
            <Text style={ty.label}>Piggy bank · {TOOLS.piggy.states[levels.piggy]}</Text>
            <Text style={{ fontFamily: fonts.display, fontSize: 40, color: colors.cream }}>{money(sv.saved)}</Text>
            {sv.goal ? (
              <>
                <Text style={ty.dim}>Goal: {sv.goal.name} · {money(sv.goal.target)}</Text>
                <View style={{ height: 14, backgroundColor: colors.surfaceHi, borderRadius: 2, overflow: 'hidden' }}>
                  <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: sv.goalDone ? colors.ok : colors.amber }} />
                </View>
                <Text style={ty.dim}>{sv.goalDone ? 'Goal reached. Greg is calling a press conference.' : `${money(Math.max(0, sv.goal.target - sv.saved))} to go`}</Text>
              </>
            ) : (
              <Text style={ty.dim}>No goal yet. Give the piggy something to aim at.</Text>
            )}
            <Text style={ty.dim}>{sv.avoided} impulse purchase{sv.avoided === 1 ? '' : 's'} skipped</Text>
          </Card>

          {!sv.goal ? (
            <Card>
              <Text style={ty.h3}>Create a savings goal</Text>
              <Field value={gName} onChangeText={setGName} placeholder="What for? (e.g. Weekend trip)" maxLength={30} accessibilityLabel="Goal name" />
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {[25, 50, 100, 250, 500].map((v) => (
                  <Chip key={v} label={`$${v}`} selected={gTarget === String(v)} onPress={() => setGTarget(String(v))} />
                ))}
              </View>
              <Field value={gTarget} onChangeText={setGTarget} placeholder="Or type a target" keyboardType="decimal-pad" accessibilityLabel="Target amount" />
              <Button
                label="Set goal"
                disabled={!(parseFloat(gTarget) > 0)}
                onPress={() => g.setGoal(gName.trim() || 'Piggy goal', parseFloat(gTarget))}
              />
            </Card>
          ) : null}

          <Card>
            <Text style={ty.h3}>Put some money away</Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {[1, 5, 10, 20].map((v) => (
                <Chip key={v} label={`+$${v}`} onPress={() => add(v)} />
              ))}
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Field style={{ flex: 1 }} value={amt} onChangeText={setAmt} placeholder="Custom amount" keyboardType="decimal-pad" accessibilityLabel="Custom amount" />
              <Button label="Add" disabled={!(parseFloat(amt) > 0)} onPress={() => add(parseFloat(amt))} />
            </View>
          </Card>

          <Card>
            <Text style={ty.h3}>I skipped a purchase</Text>
            <Text style={ty.dim}>No amount needed. Noticing the urge is the win.</Text>
            <Field value={skipItem} onChangeText={setSkipItem} placeholder="What was it? (optional)" maxLength={40} accessibilityLabel="Skipped item" />
            <Field value={skipAmt} onChangeText={setSkipAmt} placeholder="Roughly how much? (optional)" keyboardType="decimal-pad" accessibilityLabel="Skipped amount" />
            <Button
              label="Log a no-spend"
              variant="olive"
              onPress={() => { g.addAvoided(skipItem.trim(), parseFloat(skipAmt) || 0); setSkipItem(''); setSkipAmt(''); }}
            />
          </Card>

          <Card>
            <Text style={ty.h3}>24-hour wait</Text>
            {sv.wait ? (
              <>
                <Text style={ty.body}>Waiting on: {sv.wait.item}</Text>
                <Text style={ty.dim}>{waitLeft > 0 ? `${hrs}h ${mins}m left before you decide` : 'Time is up. Do you still want it?'}</Text>
                {waitLeft > 0 ? (
                  state.demoMode ? <Button label="Demo: skip the wait" variant="ghost" small onPress={g.skipWait} /> : null
                ) : (
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Button label="Still want it" variant="secondary" small style={{ flex: 1 }} onPress={() => g.resolveWait(false)} />
                    <Button label="I'll skip it" variant="olive" small style={{ flex: 1 }} onPress={() => g.resolveWait(true)} />
                  </View>
                )}
              </>
            ) : (
              <>
                <Text style={ty.dim}>Park a tempting purchase for a day. Greg will wait too.</Text>
                <Field value={waitItem} onChangeText={setWaitItem} placeholder="What are you tempted by?" maxLength={40} accessibilityLabel="Item to wait on" />
                <Button label="Start 24-hour wait" variant="secondary" disabled={!waitItem.trim()} onPress={() => { g.startWait(waitItem.trim()); setWaitItem(''); }} />
              </>
            )}
          </Card>

          {sv.entries.length ? (
            <>
              <SectionTitle>Recent</SectionTitle>
              {sv.entries.slice(0, 8).map((e) => (
                <View key={e.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.line }}>
                  <Text style={ty.body}>{e.kind === 'save' ? 'Saved' : `Skipped${e.note ? ': ' + e.note : ''}`}</Text>
                  <Text style={ty.dim}>{e.amount > 0 ? money(e.amount) + ' · ' : ''}{fmtDate(e.ts)}</Text>
                </View>
              ))}
            </>
          ) : null}
        </>
      )}
    </Screen>
  );
}
