import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Check, Crown } from 'lucide-react-native';
import { Button, Card, Notice, Screen, SectionTitle, Segmented, Tag, ty } from '@/components/ui';
import { colors, fonts } from '@/lib/theme';

const FREE = [
  'Your personal roommate and room transformation', 'Digital detox simulation', 'Focus timer', 'Breathing',
  'Journal and savings tracker', 'Basic night routine', 'Daily episodes and Room Diary',
];
const PLUS = [
  'Advanced blocking schedules', 'Automated routines', 'More roommate reactions', 'Exclusive comedy storylines',
  'Accessories and room themes', 'More relaxation sounds', 'Premium widget designs', 'Future roommates',
];

function List({ items, icon: Icon, color }: { items: string[]; icon: any; color: string }) {
  return (
    <View style={{ gap: 10 }}>
      {items.map((i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
          <Icon size={18} color={color} style={{ marginTop: 2 }} />
          <Text style={[ty.body, { flex: 1 }]}>{i}</Text>
        </View>
      ))}
    </View>
  );
}

export default function Plus() {
  const [plan, setPlan] = useState<'m' | 'y'>('y');
  const [joined, setJoined] = useState(false);
  return (
    <Screen title="ROOMMATE Plus" tag="Preview">
      <Notice title="Concept only" text="No payments are implemented and nothing is charged. These prices are unvalidated tests." />
      <Card>
        <Text style={ty.label}>Free forever</Text>
        <Text style={ty.dim}>Everything you need to get attached to Greg and improve for real.</Text>
        <List items={FREE} icon={Check} color={colors.ok} />
      </Card>
      <Card style={{ borderColor: colors.amber }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Crown size={18} color={colors.amber} />
          <Text style={[ty.label, { color: colors.amber }]}>Plus, proposed</Text>
        </View>
        <List items={PLUS} icon={Crown} color={colors.amber} />
        <Text style={ty.dim}>Real personal development is never behind the paywall.</Text>
      </Card>
      <SectionTitle>Test pricing</SectionTitle>
      <Segmented value={plan} onChange={setPlan} options={[{ value: 'm', label: 'Monthly' }, { value: 'y', label: 'Annual' }]} />
      <Text style={{ fontFamily: fonts.display, fontSize: 36, color: colors.cream }}>{plan === 'm' ? '$4.99' : '$29.99'}<Text style={ty.dim}>{plan === 'm' ? ' / month' : ' / year'}</Text></Text>
      {joined ? (
        <Tag label="Noted. Nothing was charged." tone="olive" />
      ) : (
        <Button label="I'd be interested" onPress={() => setJoined(true)} />
      )}
    </Screen>
  );
}
