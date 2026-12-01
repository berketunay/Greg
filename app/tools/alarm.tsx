import React, { useMemo, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { AlarmClock } from 'lucide-react-native';
import { Button, Card, Notice, Screen, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';

const makeQ = () => {
  const a = 3 + Math.floor(Math.random() * 7);
  const b = 3 + Math.floor(Math.random() * 7);
  return { a, b, ans: a * b };
};

export default function AlarmTool() {
  const g = useGame();
  const { state, stage, greg } = g;
  const [q, setQ] = useState(makeQ);
  const [val, setVal] = useState('');
  const [result, setResult] = useState<'ok' | 'bad' | null>(null);
  const [ringing, setRinging] = useState(false);

  const check = () => {
    const ok = parseInt(val, 10) === q.ans;
    setResult(ok ? 'ok' : 'bad');
    g.say(ok ? 'alarm_ok' : 'alarm_bad', ok ? 'proud' : 'annoyed');
    if (ok) setTimeout(() => { setRinging(false); setResult(null); setVal(''); setQ(makeQ()); }, 1200);
  };

  return (
    <Screen title="Alarm Clock" eyebrow="Future feature" tag="Preview">
      <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
      <Notice
        title="Future native feature"
        text="Reliable wake-up alarms need native alarm APIs. This is only a preview of the math wake-up challenge. Nothing will actually ring."
      />
      {!ringing ? (
        <Card style={{ alignItems: 'center' }}>
          <AlarmClock size={48} color={colors.amber} />
          <Text style={{ fontFamily: fonts.display, fontSize: 44, color: colors.cream }}>07:00</Text>
          <Button label="Preview the wake-up challenge" onPress={() => { setRinging(true); setQ(makeQ()); setResult(null); g.say('greet_morning', 'annoyed'); }} style={{ alignSelf: 'stretch' }} />
        </Card>
      ) : (
        <Card>
          <Text style={ty.label}>Solve to silence the alarm</Text>
          <Text style={{ fontFamily: fonts.display, fontSize: 44, color: colors.cream, textAlign: 'center' }}>{q.a} × {q.b} = ?</Text>
          <TextInput
            value={val}
            onChangeText={setVal}
            keyboardType="number-pad"
            placeholder="Your answer"
            placeholderTextColor={colors.creamFaint}
            accessibilityLabel="Answer"
            style={{ minHeight: 56, textAlign: 'center', borderRadius: radius.sm, backgroundColor: colors.surfaceHi, color: colors.cream, fontFamily: fonts.display, fontSize: 24 }}
          />
          {result === 'bad' ? <Text style={{ color: colors.danger, fontFamily: fonts.bold }}>Not quite. Try again.</Text> : null}
          {result === 'ok' ? <Text style={{ color: colors.ok, fontFamily: fonts.bold }}>Correct. Alarm silenced.</Text> : null}
          <Button label="Check answer" disabled={!val} onPress={check} />
          <Button label="Close preview" variant="ghost" onPress={() => setRinging(false)} />
        </Card>
      )}
    </Screen>
  );
}
