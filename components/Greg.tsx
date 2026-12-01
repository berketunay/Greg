import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { GREG_ART } from '@/lib/art';
import { MOOD_META } from '@/lib/content';
import { Mood, Stage } from '@/lib/types';
import { colors, fonts, radius } from '@/lib/theme';

const nd = Platform.OS !== 'web';

// How each mood moves: [duration ms, vertical bob px, tilt degrees]
const MOTION: Record<Mood, [number, number, number]> = {
  lazy: [2400, 3, 1], scrolling: [2600, 2, 5], annoyed: [500, 2, 2], angry: [90, 2, 4],
  negotiating: [800, 4, 3], bored: [2800, 2, 2], focused: [2200, 1, 0], relaxed: [3200, 5, 1],
  sleepy: [3200, 4, 3], proud: [900, 7, 0], overconfident: [1000, 6, 2], resting: [3800, 3, 1],
};
const TINT: Partial<Record<Mood, string>> = {
  angry: 'rgba(208,100,74,0.30)', annoyed: 'rgba(208,100,74,0.14)', sleepy: 'rgba(14,20,36,0.38)',
  relaxed: 'rgba(140,150,88,0.18)', resting: 'rgba(14,20,36,0.22)', proud: 'rgba(229,166,75,0.16)', overconfident: 'rgba(229,166,75,0.2)',
};
const RING: Record<Stage, string> = { 1: colors.brown, 2: colors.olive, 3: colors.amber };

export function Greg({
  size = 112, mood, stage, onPress, style, badge = true,
}: { size?: number; mood: Mood; stage: Stage; onPress?: () => void; style?: StyleProp<ViewStyle>; badge?: boolean }) {
  const v = useRef(new Animated.Value(0)).current;
  const [dur, amp, tilt] = MOTION[mood];
  useEffect(() => {
    v.setValue(0);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: dur, easing: Easing.inOut(Easing.quad), useNativeDriver: nd }),
        Animated.timing(v, { toValue: 0, duration: dur, easing: Easing.inOut(Easing.quad), useNativeDriver: nd }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [dur, v]);
  const ty = v.interpolate({ inputRange: [0, 1], outputRange: [0, -amp] });
  const rot = v.interpolate({ inputRange: [0, 1], outputRange: [`${-tilt}deg`, `${tilt}deg`] });
  const Icon = MOOD_META[mood].icon;
  const tint = TINT[mood];
  const content = (
    <Animated.View style={[{ width: size, height: size, transform: [{ translateY: ty }, { rotate: rot }] }, style]}>
      <View
        style={{
          width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: '#2A2823',
          borderWidth: 3, borderColor: RING[stage],
          ...(stage === 3 ? { shadowColor: colors.amber, shadowOpacity: 0.7, shadowRadius: 14, shadowOffset: { width: 0, height: 0 } } : {}),
        }}
      >
        <Image source={GREG_ART[stage]} style={{ width: size * 1.18, height: size * 1.18, marginLeft: -size * 0.09, marginTop: -size * 0.04 }} resizeMode="cover" accessibilityLabel="Greg the cockroach" />
        {stage === 1 ? <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(80,50,20,0.28)' }]} /> : null}
        {tint ? <View style={[StyleSheet.absoluteFill, { backgroundColor: tint }]} /> : null}
      </View>
      {badge ? (
        <View
          style={{
            position: 'absolute', right: -2, bottom: -2, width: Math.max(26, size * 0.28), height: Math.max(26, size * 0.28),
            borderRadius: 99, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Icon size={Math.max(14, size * 0.16)} color={colors.ink} />
        </View>
      ) : null}
    </Animated.View>
  );
  if (!onPress) return content;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Poke Greg" hitSlop={8}>
      {content}
    </Pressable>
  );
}

export function GregBubble({
  line, mood, stage, name = 'Greg', size = 64,
}: { line: string; mood: Mood; stage: Stage; name?: string; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <Greg size={size} mood={mood} stage={stage} badge={false} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.4, color: colors.amber, textTransform: 'uppercase', marginBottom: 4 }}>
          {name} · {MOOD_META[mood].label}
        </Text>
        <View style={{ backgroundColor: colors.cream, borderRadius: radius.md, borderTopLeftRadius: 2, paddingHorizontal: 14, paddingVertical: 10 }}>
          <Text style={{ fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22, color: colors.ink }}>{line}</Text>
        </View>
      </View>
    </View>
  );
}
