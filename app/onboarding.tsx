import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, DoorClosed } from 'lucide-react-native';
import { Button, Chip, ty } from '@/components/ui';
import { Greg } from '@/components/Greg';
import { RoomScene } from '@/components/RoomScene';
import { PROFILES, PROFILE_ORDER, QUESTIONS, GOALS } from '@/lib/content';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';
import { Humor, ProfileId, Routine } from '@/lib/types';

function FadeIn({ children, k }: { children: React.ReactNode; k: string | number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    v.setValue(0);
    Animated.timing(v, { toValue: 1, duration: 420, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [k, v]);
  return (
    <Animated.View style={{ flex: 1, opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }}>
      {children}
    </Animated.View>
  );
}

const ANALYZE = ['Sniffing the pizza boxes…', 'Reading the crumbs…', 'Counting unwashed mugs…', 'Consulting the couch…'];

export default function Onboarding() {
  const g = useGame();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0); // 0 door, 1 intro, 2..8 questions, 9 analyzing, 10 result
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [name, setName] = useState('Greg');
  const [dominant, setDominant] = useState<ProfileId>('scroller');
  const [secondary, setSecondary] = useState<ProfileId>('procrastinator');
  const [weights, setWeights] = useState<Record<ProfileId, number>>({ scroller: 0, procrastinator: 0, overthinker: 0, impulse: 0, nightowl: 0, slob: 0 });
  const [picking, setPicking] = useState(false);
  const [msg, setMsg] = useState(0);
  const qCount = QUESTIONS.length;

  const compute = (a: Record<number, number>) => {
    const w: Record<ProfileId, number> = { scroller: 0, procrastinator: 0, overthinker: 0, impulse: 0, nightowl: 0, slob: 0 };
    Object.entries(a).forEach(([qi, oi]) => {
      const o = QUESTIONS[+qi].options[oi];
      Object.entries(o.w ?? {}).forEach(([p, v]) => (w[p as ProfileId] += v as number));
    });
    const sorted = [...PROFILE_ORDER].sort((x, y) => w[y] - w[x]);
    setWeights(w);
    setDominant(sorted[0]);
    setSecondary(sorted[1]);
  };

  useEffect(() => {
    if (step !== 9) return;
    const t1 = setInterval(() => setMsg((m) => (m + 1) % ANALYZE.length), 500);
    const t2 = setTimeout(() => setStep(10), 2000);
    return () => { clearInterval(t1); clearTimeout(t2); };
  }, [step]);

  const choose = (qi: number, oi: number) => {
    const next = { ...answers, [qi]: oi };
    setAnswers(next);
    setTimeout(() => {
      if (qi === qCount - 1) { compute(next); setStep(9); } else setStep(qi + 3);
    }, 200);
  };
  const skip = (qi: number) => {
    if (qi === qCount - 1) { compute(answers); setStep(9); } else setStep(qi + 3);
  };

  const start = () => {
    const goals = Object.entries(answers)
      .map(([qi, oi]) => QUESTIONS[+qi].options[oi].goal)
      .filter(Boolean) as string[];
    const routine = (Object.entries(answers).map(([qi, oi]) => QUESTIONS[+qi].options[oi].routine).find(Boolean) ?? 'steady') as Routine;
    const humor = (Object.entries(answers).map(([qi, oi]) => QUESTIONS[+qi].options[oi].humor).find(Boolean) ?? 'sarcastic') as Humor;
    g.finishOnboarding({ name: name.trim() || 'Greg', dominant, secondary, weights, goals, routine, humor });
    router.replace('/');
  };

  const dark = step <= 1;
  const prof = PROFILES[dominant];
  const qi = step - 2;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {dark ? (
        <RoomScene stage={1} night style={StyleSheet.absoluteFill} />
      ) : null}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <FadeIn k={step}>
          {step === 0 && (
            <View style={[s.full, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
              <Text style={ty.label}>ROOMMATE</Text>
              <View style={{ flex: 1, justifyContent: 'center', gap: 20 }}>
                <DoorClosed size={56} color={colors.amber} />
                <Text style={[ty.display, { fontSize: 38, lineHeight: 42 }]}>Unfortunately, you have a new roommate.</Text>
                <Text style={[ty.body, { color: colors.creamDim }]}>Your bad habits just moved in.</Text>
              </View>
              <Button label="Open the door" onPress={() => setStep(1)} />
            </View>
          )}
          {step === 1 && (
            <View style={[s.full, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
              <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
                <Text style={[ty.display, { fontSize: 36, lineHeight: 40 }]}>Let's find out what kind of disaster just moved in.</Text>
                <Text style={[ty.body, { color: colors.creamDim }]}>Seven quick questions. All optional. No account, nothing leaves your phone.</Text>
              </View>
              <Button label="Let's find out" onPress={() => setStep(2)} />
            </View>
          )}
          {step >= 2 && step <= 8 && (
            <View style={[s.full, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 20 }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Pressable onPress={() => setStep(step - 1)} style={{ width: 44, height: 44, justifyContent: 'center' }} accessibilityLabel="Back" accessibilityRole="button">
                  <ChevronLeft color={colors.cream} size={24} />
                </Pressable>
                <View style={{ flex: 1, flexDirection: 'row', gap: 4 }}>
                  {QUESTIONS.map((_, i) => (
                    <View key={i} style={{ flex: 1, height: 3, backgroundColor: i <= qi ? colors.amber : colors.surfaceHi }} />
                  ))}
                </View>
                <Pressable onPress={() => skip(qi)} style={{ minHeight: 44, justifyContent: 'center', paddingLeft: 12 }} accessibilityRole="button" accessibilityLabel="Skip question">
                  <Text style={{ color: colors.creamDim, fontFamily: fonts.semibold }}>Skip</Text>
                </Pressable>
              </View>
              <ScrollView contentContainerStyle={{ paddingVertical: 24, gap: 12 }} showsVerticalScrollIndicator={false}>
                <Text style={ty.label}>Question {qi + 1} of {qCount}</Text>
                <Text style={[ty.display, { fontSize: 28, lineHeight: 32, marginBottom: 8 }]}>{QUESTIONS[qi].prompt}</Text>
                {QUESTIONS[qi].hint ? <Text style={ty.dim}>{QUESTIONS[qi].hint}</Text> : null}
                {QUESTIONS[qi].options.map((o, oi) => {
                  const on = answers[qi] === oi;
                  return (
                    <Pressable
                      key={o.label}
                      onPress={() => choose(qi, oi)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: on }}
                      style={({ pressed }) => ({
                        minHeight: 56, paddingHorizontal: 16, paddingVertical: 12, justifyContent: 'center', borderRadius: radius.sm,
                        backgroundColor: on ? colors.cream : colors.surface, borderWidth: 1, borderColor: on ? colors.cream : colors.line,
                        opacity: pressed ? 0.85 : 1,
                      })}
                    >
                      <Text style={{ fontFamily: fonts.semibold, fontSize: 16, color: on ? colors.ink : colors.cream }}>{o.label}</Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          )}
          {step === 9 && (
            <View style={[s.full, { justifyContent: 'center', alignItems: 'center', gap: 24 }]}>
              <Greg size={140} mood="scrolling" stage={1} badge={false} />
              <Text style={[ty.h2, { textAlign: 'center' }]}>{ANALYZE[msg]}</Text>
              <Text style={ty.dim}>Matching you with a roommate…</Text>
            </View>
          )}
          {step === 10 && (
            <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              <RoomScene stage={1} style={{ height: 300, paddingTop: insets.top }}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 12 }}>
                  <Greg size={160} mood="lazy" stage={1} badge={false} />
                </View>
              </RoomScene>
              <View style={{ padding: 20, gap: 14 }}>
                <Text style={ty.label}>Your new roommate</Text>
                <Text style={[ty.display, { fontSize: 40, lineHeight: 44 }]}>Meet {name.trim() || 'Greg'}.</Text>
                <Text style={[ty.h2, { color: colors.amber }]}>{prof.title}</Text>
                <Text style={[ty.body, { color: colors.creamDim }]}>{prof.desc}</Text>
                <Text style={ty.dim}>Side tendency: {PROFILES[secondary].short}. A fictional game profile, not a diagnosis.</Text>

                <Text style={[ty.label, { marginTop: 8 }]}>Rename him</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  maxLength={16}
                  placeholder="Greg"
                  placeholderTextColor={colors.creamFaint}
                  accessibilityLabel="Roommate name"
                  style={{ minHeight: 52, borderRadius: radius.sm, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, color: colors.cream, fontFamily: fonts.semibold, fontSize: 18, paddingHorizontal: 16 }}
                />
                <Pressable onPress={() => setPicking(!picking)} style={{ minHeight: 44, justifyContent: 'center' }} accessibilityRole="button">
                  <Text style={{ color: colors.amber, fontFamily: fonts.bold }}>{picking ? 'Keep this profile' : 'Not quite him? Change profile'}</Text>
                </Pressable>
                {picking ? (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {PROFILE_ORDER.map((p) => (
                      <Chip
                        key={p}
                        label={PROFILES[p].short}
                        selected={dominant === p}
                        onPress={() => {
                          setDominant(p);
                          if (secondary === p) setSecondary(PROFILE_ORDER.find((x) => x !== p)!);
                        }}
                      />
                    ))}
                  </View>
                ) : null}
                <Button label="Accept roommate & start" onPress={start} style={{ marginTop: 8 }} />
              </View>
            </ScrollView>
          )}
        </FadeIn>
      </KeyboardAvoidingView>
    </View>
  );
}

const s = StyleSheet.create({ full: { flex: 1, paddingHorizontal: 24 } });
