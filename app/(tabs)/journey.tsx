import React from 'react';
import { Pressable, ScrollView, Share, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Award, BookOpen, Flag, Moon, Share2, Sparkles, Umbrella } from 'lucide-react-native';
import { Button, Card, SectionTitle, Tag, ty } from '@/components/ui';
import { Greg } from '@/components/Greg';
import { RoomScene } from '@/components/RoomScene';
import { STAGE_BLURB, STAGE_NAMES, STAGE_OUTFIT, TOOLS, TOOL_ORDER } from '@/lib/content';
import { EPISODES } from '@/lib/episodes';
import { fmtDate } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';
import { Stage } from '@/lib/types';

const ICON: Record<string, any> = { stage: Flag, rest: Umbrella, episode: Sparkles, bed: Moon, notebook: BookOpen };

function Frame({ label, stage, name }: { label: string; stage: Stage; name: string }) {
  return (
    <View style={{ flex: 1, gap: 6 }}>
      <RoomScene stage={stage} night={false} scrim={false} style={{ height: 210, borderRadius: radius.sm, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 10 }}>
        <Greg size={84} mood={stage === 1 ? 'lazy' : stage === 2 ? 'focused' : 'overconfident'} stage={stage} badge={false} />
      </RoomScene>
      <Text style={ty.label}>{label}</Text>
      <Text style={{ color: colors.cream, fontFamily: fonts.bold, fontSize: 14 }}>{STAGE_NAMES[stage]}</Text>
      <Text style={ty.dim}>{name}: {STAGE_OUTFIT[stage]}</Text>
    </View>
  );
}

export default function Journey() {
  const g = useGame();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, stage, levels } = g;
  const days = Math.max(1, Math.floor((Date.now() - state.startedAt) / 86400000) + 1);
  const seenCount = Object.keys(state.seen).length;
  const log = state.log.slice(0, 12);
  const next = (stage < 3 ? stage + 1 : null) as Stage | null;
  const { grounded, cheerleader } = state.traits;
  const trait = !grounded && !cheerleader ? 'Still forming' : grounded > cheerleader ? 'Slightly more grounded' : cheerleader > grounded ? 'Dangerously confident' : 'Perfectly balanced chaos';

  const share = () =>
    Share.share({ message: `${days} day${days === 1 ? '' : 's'} of fixing my disgusting roommate. ${state.name} is now in ${STAGE_NAMES[stage]}. #ROOMMATE` }).catch(() => {});

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20, paddingTop: insets.top + 16, paddingBottom: 40, gap: 16 }} showsVerticalScrollIndicator={false}>
      <View>
        <Text style={ty.label}>Room diary</Text>
        <Text style={ty.display}>Journey</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Frame label="Day 1" stage={1} name={state.name} />
        <Frame label={`Day ${days}`} stage={stage} name={state.name} />
      </View>
      <Text style={ty.dim}>{STAGE_BLURB[stage]}</Text>
      {state.demoStage ? (
        <Button label={`Exit demo preview (stage ${state.demoStage})`} variant="secondary" onPress={() => g.setDemoStage(null)} />
      ) : next ? (
        <Button label={`Preview ${STAGE_NAMES[next]} (demo)`} variant="secondary" onPress={() => g.setDemoStage(next)} />
      ) : null}

      <SectionTitle>The apartment</SectionTitle>
      <Card>
        {TOOL_ORDER.map((t) => {
          const m = TOOLS[t];
          return (
            <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <m.icon size={18} color={colors.creamDim} />
              <Text style={[ty.body, { flex: 1 }]}>{m.object}</Text>
              <Text style={[ty.dim, { color: levels[t] === 2 ? colors.ok : colors.creamDim }]}>{m.states[levels[t]]}</Text>
              <View style={{ flexDirection: 'row', gap: 3 }}>
                {[0, 1, 2].map((i) => (
                  <View key={i} style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: i <= levels[t] ? colors.amber : colors.surfaceHi }} />
                ))}
              </View>
            </View>
          );
        })}
      </Card>

      <SectionTitle>Timeline</SectionTitle>
      {log.length === 0 ? (
        <Text style={ty.dim}>Nothing yet. Fix one small thing and it lands here.</Text>
      ) : (
        <View style={{ gap: 0 }}>
          {log.map((l) => {
            const Icon = ICON[l.kind] ?? (l.kind in TOOLS ? TOOLS[l.kind as keyof typeof TOOLS].icon : Award);
            return (
              <View key={l.id} style={{ flexDirection: 'row', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.line, alignItems: 'center' }}>
                <Icon size={18} color={l.kind === 'stage' ? colors.amber : colors.creamDim} />
                <Text style={[ty.body, { flex: 1 }]}>{l.text}</Text>
                {l.demo ? <Tag label="Demo" /> : null}
                <Text style={ty.dim}>{fmtDate(l.ts)}</Text>
              </View>
            );
          })}
        </View>
      )}

      <SectionTitle>{`Episodes · ${seenCount} of ${EPISODES.length}`}</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {EPISODES.map((e, i) => {
          const seen = !!state.seen[e.id];
          return (
            <Pressable
              key={e.id}
              disabled={!seen}
              onPress={() => router.push({ pathname: '/episode', params: { id: e.id } } as any)}
              accessibilityRole="button"
              accessibilityLabel={seen ? e.title : 'Locked episode'}
              style={{ width: '48.5%', minHeight: 64, padding: 10, borderRadius: radius.sm, backgroundColor: seen ? colors.surface : 'transparent', borderWidth: 1, borderColor: seen ? colors.line : colors.surfaceHi, justifyContent: 'center' }}
            >
              <Text style={ty.label}>No. {i + 1}</Text>
              <Text style={{ color: seen ? colors.cream : colors.creamFaint, fontFamily: fonts.bold, fontSize: 13 }} numberOfLines={2}>{seen ? e.title : 'Locked'}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={ty.dim}>Personality: {trait}</Text>

      <SectionTitle>Share card</SectionTitle>
      <Card style={{ backgroundColor: colors.cream }}>
        <Text style={{ fontFamily: fonts.display, fontSize: 26, lineHeight: 30, color: colors.ink }}>
          {days} day{days === 1 ? '' : 's'} of fixing my disgusting roommate.
        </Text>
        <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.brown }}>{state.name} · {STAGE_NAMES[stage]}</Text>
        <Text style={{ fontFamily: fonts.bold, fontSize: 11, letterSpacing: 2, color: colors.ink }}>ROOMMATE</Text>
      </Card>
      <Text style={ty.dim}>Shares text only. Journal entries and money never appear in it.</Text>
      <Button label="Share" icon={Share2} variant="secondary" onPress={share} />
    </ScrollView>
  );
}
