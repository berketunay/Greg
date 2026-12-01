import React, { useState } from 'react';
import { Image, Modal, Text, View } from 'react-native';
import { Bird, Gamepad2, Rat, Squirrel } from 'lucide-react-native';
import { Button, Card, Notice, Screen, SectionTitle, Tag, ty } from '@/components/ui';
import { ShieldScreen } from '@/components/ShieldScreen';
import { GREG_ART } from '@/lib/art';
import { colors, fonts } from '@/lib/theme';

function Widget({ line, caption, stage }: { line: string; caption: string; stage: 1 | 3 }) {
  return (
    <View style={{ flex: 1, aspectRatio: 1, borderRadius: 24, overflow: 'hidden', backgroundColor: stage === 1 ? '#3A2A18' : '#4E4A2C', padding: 12, justifyContent: 'space-between' }}>
      <View style={{ width: 56, height: 56, borderRadius: 28, overflow: 'hidden', backgroundColor: '#2A2823', borderWidth: 2, borderColor: stage === 1 ? colors.danger : colors.amber }}>
        <Image source={GREG_ART[stage]} style={{ width: 66, height: 66, marginLeft: -5 }} />
      </View>
      <View style={{ gap: 2 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 10, letterSpacing: 1, color: colors.creamFaint, textTransform: 'uppercase' }}>{caption}</Text>
        <Text style={{ fontFamily: fonts.display, fontSize: 16, lineHeight: 19, color: colors.cream }}>{line}</Text>
      </View>
    </View>
  );
}

const FUTURE = [
  { name: 'Tony', kind: 'Rat', line: 'An impulse buyer who thinks he is a millionaire.', icon: Rat },
  { name: 'Kevin', kind: 'Frog', line: 'A gamer who refuses to sleep.', icon: Gamepad2 },
  { name: 'Dave', kind: 'Pigeon', line: 'A professional procrastinator.', icon: Bird },
  { name: 'Frank', kind: 'Raccoon', line: 'Collects useless things. Chaos incarnate.', icon: Squirrel },
];

export default function Previews() {
  const [shield, setShield] = useState(false);
  return (
    <Screen title="Future previews" tag="Concepts">
      <Notice title="Not live yet" text="These are concepts for a future native build. A normal app can't install home-screen widgets or intercept other apps." />
      <SectionTitle>iPhone widget</SectionTitle>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Widget stage={1} caption="Greg" line="Still mad about TikTok." />
        <Widget stage={3} caption="Greg" line="Apparently we're productive now." />
      </View>
      <SectionTitle>App shield screen</SectionTitle>
      <ShieldScreen compact />
      <Button label="Open full-screen shield" variant="secondary" onPress={() => setShield(true)} />
      <SectionTitle>Future roommates</SectionTitle>
      {FUTURE.map((f) => (
        <Card key={f.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.surfaceHi, alignItems: 'center', justifyContent: 'center' }}>
            <f.icon size={24} color={colors.creamDim} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Text style={ty.h3}>{f.name} · {f.kind}</Text>
              <Tag label="Soon" />
            </View>
            <Text style={ty.dim}>{f.line}</Text>
          </View>
        </Card>
      ))}
      <Modal visible={shield} animationType="fade" onRequestClose={() => setShield(false)}>
        <ShieldScreen onClose={() => setShield(false)} />
      </Modal>
    </Screen>
  );
}
