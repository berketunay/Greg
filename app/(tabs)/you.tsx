import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronRight, Crown, Sparkles } from 'lucide-react-native';
import { Button, Card, Chip, Notice, SectionTitle, Segmented, Tag, ToggleRow, ty } from '@/components/ui';
import { GOALS, PROFILES, PROFILE_ORDER, STAGE_NAMES } from '@/lib/content';
import { todayKey } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';
import { Humor, Stage } from '@/lib/types';

function confirm(title: string, msg: string, ok: () => void) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(`${title}\n\n${msg}`)) ok();
    return;
  }
  Alert.alert(title, msg, [{ text: 'Cancel', style: 'cancel' }, { text: 'Confirm', style: 'destructive', onPress: ok }]);
}

export default function You() {
  const g = useGame();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state } = g;
  const [name, setName] = useState(state.name);
  const resting = state.restDay === todayKey();

  const toggleGoal = (id: string) =>
    g.patch({ goals: state.goals.includes(id) ? state.goals.filter((x) => x !== id) : [...state.goals, id] });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20, paddingTop: insets.top + 16, paddingBottom: 48, gap: 16 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View>
        <Text style={ty.label}>Settings</Text>
        <Text style={ty.display}>You</Text>
      </View>

      <SectionTitle>Your roommate</SectionTitle>
      <Card>
        <TextInput
          value={name}
          onChangeText={setName}
          onBlur={() => g.patch({ name: name.trim() || 'Greg' })}
          onSubmitEditing={() => g.patch({ name: name.trim() || 'Greg' })}
          maxLength={16}
          accessibilityLabel="Roommate name"
          placeholderTextColor={colors.creamFaint}
          style={{ minHeight: 48, borderRadius: radius.sm, backgroundColor: colors.surfaceHi, color: colors.cream, fontFamily: fonts.bold, fontSize: 18, paddingHorizontal: 14 }}
        />
        <Text style={ty.label}>Main profile</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {PROFILE_ORDER.map((p) => (
            <Chip key={p} label={PROFILES[p].short} selected={state.dominant === p} onPress={() => g.patch({ dominant: p, secondary: state.secondary === p ? state.dominant : state.secondary })} />
          ))}
        </View>
        <Text style={ty.label}>Side tendency</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {PROFILE_ORDER.filter((p) => p !== state.dominant).map((p) => (
            <Chip key={p} label={PROFILES[p].short} selected={state.secondary === p} onPress={() => g.patch({ secondary: p })} />
          ))}
        </View>
        <Text style={ty.dim}>{PROFILES[state.dominant].title}. A fictional game profile, not a diagnosis.</Text>
      </Card>

      <SectionTitle>Goals</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {GOALS.map((x) => (
          <Chip key={x.id} label={x.label} selected={state.goals.includes(x.id)} onPress={() => toggleGoal(x.id)} />
        ))}
      </View>

      <SectionTitle>Humor intensity</SectionTitle>
      <Segmented<Humor>
        value={state.humor}
        onChange={(h) => g.patch({ humor: h })}
        options={[{ value: 'gentle', label: 'Gentle' }, { value: 'sarcastic', label: 'Sarcastic' }, { value: 'chaotic', label: 'Chaotic' }]}
      />
      <Text style={ty.dim}>Greg only ever complains about his own inconvenience, at any level.</Text>

      <SectionTitle>Preferences</SectionTitle>
      <Card>
        <ToggleRow label="Haptics" hint="Soft taps in breathing and moments of celebration." value={state.haptics} onChange={(v) => g.patch({ haptics: v })} />
        <ToggleRow label="Reminders" hint="Preview only. Real notifications come with the native build." value={state.reminders} onChange={(v) => g.patch({ reminders: v })} />
        <ToggleRow label="Rest day" hint="Greg takes a holiday. Nothing is lost." value={resting} onChange={(v) => (v ? g.takeRest() : g.endRest())} />
      </Card>

      <SectionTitle>Demo mode</SectionTitle>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Tag label="Demo" />
          <Text style={ty.dim}>Demo actions never count as real progress.</Text>
        </View>
        <ToggleRow label="Demo controls" hint="Adds “finish now” buttons that show visual changes immediately." value={state.demoMode} onChange={(v) => g.patch({ demoMode: v })} />
        <Text style={ty.label}>Preview an evolution stage</Text>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {([1, 2, 3] as Stage[]).map((s) => (
            <Chip key={s} label={`${s} · ${STAGE_NAMES[s].replace('The ', '')}`} selected={state.demoStage === s} onPress={() => { g.setDemoStage(s); router.navigate('/'); }} />
          ))}
        </View>
        <Button label="Exit preview & clear demo progress" variant="secondary" small onPress={g.resetDemo} />
      </Card>

      <SectionTitle>More</SectionTitle>
      <Pressable
        onPress={() => router.push('/plus' as any)}
        accessibilityRole="button"
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, padding: 14, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.amber, backgroundColor: colors.surface }}
      >
        <Crown size={22} color={colors.amber} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.cream, fontFamily: fonts.bold, fontSize: 16 }}>ROOMMATE Plus</Text>
          <Text style={ty.dim}>Concept preview. Nothing to buy.</Text>
        </View>
        <ChevronRight size={20} color={colors.amber} />
      </Pressable>
      <Pressable
        onPress={() => router.push('/previews' as any)}
        accessibilityRole="button"
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, padding: 14, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface }}
      >
        <Sparkles size={22} color={colors.cream} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.cream, fontFamily: fonts.bold, fontSize: 16 }}>Future previews</Text>
          <Text style={ty.dim}>Widgets, shield screen, new roommates</Text>
        </View>
        <ChevronRight size={20} color={colors.creamFaint} />
      </Pressable>

      <SectionTitle>Private data</SectionTitle>
      <Notice tone="olive" title="On this device only" text="Everything is stored locally. No account, no cloud, no tracking." />
      <Button label="Clear journal entries" variant="secondary" small onPress={() => confirm('Clear journal?', 'All entries will be deleted from this device.', g.clearJournal)} />
      <Button label="Clear savings data" variant="secondary" small onPress={() => confirm('Clear savings?', 'Your goal and savings log will be removed.', g.clearSavings)} />
      <Button
        label="Reset everything"
        variant="ghost"
        small
        onPress={() => confirm('Reset ROOMMATE?', 'This erases all progress and starts onboarding again.', async () => { await g.resetAll(); router.replace('/onboarding'); })}
      />
    </ScrollView>
  );
}
