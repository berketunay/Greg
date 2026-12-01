import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, Easing, Platform, Pressable, Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AlarmClock, ChevronRight, Settings, Sparkles } from 'lucide-react-native';
import { Greg, GregBubble } from '@/components/Greg';
import { RoomScene } from '@/components/RoomScene';
import { Button, Tag } from '@/components/ui';
import { useNow } from '@/components/Timer';
import { STAGE_NAMES, TOOLS, TOOL_ORDER } from '@/lib/content';
import { episodeById } from '@/lib/episodes';
import { fmtClock, periodOf, remainingMs, suggestedTool, todayKey } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';
import { Spot, ToolId } from '@/lib/types';

const nd = Platform.OS !== 'web';
const SPOTS: Record<Spot, { x: number; y: number }> = {
  couch: { x: 0.5, y: 0.62 },
  desk: { x: 0.6, y: 0.5 },
  bed: { x: 0.36, y: 0.38 },
  plant: { x: 0.34, y: 0.56 },
};

function Pulse({ active }: { active: boolean }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!active) return;
    const l = Animated.loop(Animated.timing(v, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: nd }));
    l.start();
    return () => l.stop();
  }, [active, v]);
  if (!active) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: colors.amber,
        opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.9, 0] }),
        transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] }) }],
      }}
    />
  );
}

function Pin({ tool, suggested, level, onPress }: { tool: ToolId; suggested: boolean; level: number; onPress: () => void }) {
  const m = TOOLS[tool];
  const Icon = m.icon;
  return (
    <View style={{ position: 'absolute', left: `${m.pin.x * 100}%`, top: `${m.pin.y * 100}%`, width: 104, marginLeft: -52, marginTop: -28, alignItems: 'center' }}>
      <Pulse active={suggested} />
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${m.object}: ${m.title}. Currently ${m.states[level]}`}
        style={({ pressed }) => ({
          width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center',
          backgroundColor: suggested ? colors.amber : 'rgba(28,26,22,0.82)',
          borderWidth: 1.5, borderColor: suggested ? colors.cream : 'rgba(242,233,214,0.5)',
          transform: [{ scale: pressed ? 0.94 : 1 }],
        })}
      >
        <Icon size={24} color={suggested ? colors.ink : colors.cream} />
      </Pressable>
      <View style={{ marginTop: 4, backgroundColor: 'rgba(28,26,22,0.85)', borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 3, alignItems: 'center' }}>
        <Text style={{ color: colors.cream, fontFamily: fonts.bold, fontSize: 11 }}>{m.object}</Text>
        <Text style={{ color: colors.creamDim, fontFamily: fonts.body, fontSize: 10 }} numberOfLines={1}>{m.states[level]}</Text>
      </View>
    </View>
  );
}

export default function Room() {
  const g = useGame();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, stage, greg, levels } = g;
  const now = useNow(1000, !!state.active);
  const suggested = suggestedTool(state);
  const day = Math.floor((Date.now() - state.startedAt) / 86400000) + 1;
  const period = periodOf(new Date());
  const night = state.bed.asleep || period === 'night';
  const resting = state.restDay === todayKey();
  const ep = episodeById(state.pendingEpisode);

  const x = useRef(new Animated.Value(SPOTS.couch.x)).current;
  const y = useRef(new Animated.Value(SPOTS.couch.y)).current;
  useEffect(() => {
    const t = SPOTS[greg.spot];
    Animated.parallel([
      Animated.timing(x, { toValue: t.x, duration: 900, easing: Easing.inOut(Easing.cubic), useNativeDriver: false }),
      Animated.timing(y, { toValue: t.y, duration: 900, easing: Easing.inOut(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, [greg.spot, x, y]);
  useEffect(() => { g.refreshGreeting(); }, []);
  useFocusEffect(
    useCallback(() => {
      g.dismissResult();
    }, []),
  );

  const go = (route: string) => router.push(route as any);
  const active = state.active;
  const activeTool: ToolId | null = active ? active.kind : null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ flex: 1 }}>
        <RoomScene stage={stage} night={night} evening={period === 'evening'} style={{ flex: 1 }}>
          <Animated.View
            style={{
              position: 'absolute', width: 112, height: 112, marginLeft: -56, marginTop: -56,
              left: x.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
              top: y.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
            }}
          >
            <Greg size={112} mood={greg.mood} stage={stage} onPress={() => g.say('poke', 'annoyed')} />
          </Animated.View>
          {TOOL_ORDER.map((t) => (
            <Pin key={t} tool={t} level={levels[t]} suggested={!resting && (activeTool ? activeTool === t : suggested === t)} onPress={() => go(TOOLS[t].route)} />
          ))}
          <View style={{ position: 'absolute', left: '82%', top: '22%', width: 104, marginLeft: -52, marginTop: -28, alignItems: 'center' }}>
            <Pressable
              onPress={() => go('/tools/alarm')}
              accessibilityRole="button"
              accessibilityLabel="Alarm clock: future feature preview"
              style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(28,26,22,0.82)', borderWidth: 1.5, borderColor: 'rgba(242,233,214,0.5)' }}
            >
              <AlarmClock size={24} color={colors.cream} />
            </Pressable>
            <View style={{ marginTop: 4, backgroundColor: 'rgba(28,26,22,0.85)', borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 3, alignItems: 'center' }}>
              <Text style={{ color: colors.cream, fontFamily: fonts.bold, fontSize: 11 }}>Alarm clock</Text>
              <Text style={{ color: colors.creamDim, fontFamily: fonts.body, fontSize: 10 }}>Coming soon</Text>
            </View>
          </View>
        </RoomScene>

        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top + 8, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.display, fontSize: 18, letterSpacing: 3, color: colors.cream }}>ROOMMATE</Text>
            <Text style={{ fontFamily: fonts.bold, fontSize: 12, color: colors.amber, letterSpacing: 1.2 }}>
              DAY {String(day).padStart(2, '0')} · {STAGE_NAMES[stage].toUpperCase()}
            </Text>
          </View>
          <Pressable onPress={() => router.push('/you')} accessibilityRole="button" accessibilityLabel="Settings" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Settings size={22} color={colors.cream} />
          </Pressable>
        </View>
        {state.demoStage ? (
          <Pressable onPress={() => g.setDemoStage(null)} style={{ position: 'absolute', top: insets.top + 64, alignSelf: 'center' }} accessibilityRole="button" accessibilityLabel="Exit stage preview">
            <View style={{ backgroundColor: colors.amber, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.sm }}>
              <Text style={{ fontFamily: fonts.bold, fontSize: 12, color: colors.ink }}>DEMO PREVIEW · STAGE {state.demoStage} · TAP TO EXIT</Text>
            </View>
          </Pressable>
        ) : null}
      </View>

      <View style={{ backgroundColor: colors.bg, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, gap: 12 }}>
        {ep ? (
          <Pressable
            onPress={() => router.push({ pathname: '/episode', params: { id: ep.id } } as any)}
            accessibilityRole="button"
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.amber, paddingHorizontal: 12 }}
          >
            <Sparkles size={16} color={colors.amber} />
            <Text style={{ flex: 1, color: colors.cream, fontFamily: fonts.bold, fontSize: 14 }} numberOfLines={1}>New episode · {ep.title}</Text>
            <ChevronRight size={18} color={colors.amber} />
          </Pressable>
        ) : null}
        <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
        {active && activeTool ? (
          <Button label={`Back to session · ${fmtClock(remainingMs(active, now))}`} onPress={() => go(TOOLS[activeTool].route)} />
        ) : (
          <Button
            label={resting ? 'Greg is on holiday. Fix something anyway' : 'Fix something today'}
            onPress={() => go(TOOLS[suggested].route)}
          />
        )}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Button label="All activities" variant="secondary" small style={{ flex: 1 }} onPress={() => go('/activities')} />
          {resting ? (
            <Button label="End rest day" variant="ghost" small style={{ flex: 1 }} onPress={g.endRest} />
          ) : (
            <Button label="Not today" variant="ghost" small style={{ flex: 1 }} onPress={g.takeRest} />
          )}
        </View>
      </View>
    </View>
  );
}
