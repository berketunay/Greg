import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AlarmClock, ChevronRight, Sparkles, Umbrella } from 'lucide-react-native';
import { Screen, SectionTitle, Tag, ty } from '@/components/ui';
import { TOOLS, TOOL_ORDER } from '@/lib/content';
import { suggestedTool, todayKey } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';

function Row({ icon: Icon, title, sub, onPress, tag }: { icon: any; title: string; sub: string; onPress: () => void; tag?: string }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${sub}`}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 68, padding: 12, borderRadius: radius.sm,
        backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, opacity: pressed ? 0.8 : 1,
      })}
    >
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.surfaceHi, alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={22} color={colors.cream} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={{ color: colors.cream, fontFamily: fonts.bold, fontSize: 16 }}>{title}</Text>
          {tag ? <Tag label={tag} /> : null}
        </View>
        <Text style={ty.dim}>{sub}</Text>
      </View>
      <ChevronRight size={20} color={colors.creamFaint} />
    </Pressable>
  );
}

export default function Activities() {
  const g = useGame();
  const router = useRouter();
  const sug = suggestedTool(g.state);
  const go = (r: string) => router.push(r as any);
  return (
    <Screen title="All activities">
      <Text style={ty.dim}>Every object in the room, in one list.</Text>
      {TOOL_ORDER.map((t) => {
        const m = TOOLS[t];
        return (
          <Row key={t} icon={m.icon} title={`${m.title}`} sub={`${m.object} · ${m.states[g.levels[t]]}`} tag={sug === t ? 'Suggested' : undefined} onPress={() => go(m.route)} />
        );
      })}
      <Row icon={AlarmClock} title="Alarm Clock" sub="Math wake-up challenge" tag="Preview" onPress={() => go('/tools/alarm')} />
      <SectionTitle>Take it easy</SectionTitle>
      <Row
        icon={Umbrella}
        title={g.state.restDay === todayKey() ? 'Rest day is on' : 'Not today · rest day'}
        sub="No guilt, no lost progress."
        onPress={() => { if (g.state.restDay === todayKey()) g.endRest(); else g.takeRest(); router.back(); }}
      />
      <SectionTitle>More</SectionTitle>
      <Row icon={Sparkles} title="Future previews" sub="Widgets, shield screen, new roommates" onPress={() => go('/previews')} />
    </Screen>
  );
}
