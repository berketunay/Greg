import React from 'react';
import {
  Pressable, ScrollView, StyleSheet, Switch, Text, TextStyle, View, ViewStyle, StyleProp,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { colors, fonts, radius, size } from '@/lib/theme';

export const ty = StyleSheet.create({
  display: { fontFamily: fonts.display, color: colors.cream, fontSize: size.xxl, lineHeight: 36, letterSpacing: -0.5 },
  h2: { fontFamily: fonts.display, color: colors.cream, fontSize: size.xl, lineHeight: 28 },
  h3: { fontFamily: fonts.bold, color: colors.cream, fontSize: size.lg },
  body: { fontFamily: fonts.body, color: colors.cream, fontSize: size.md, lineHeight: 24 },
  dim: { fontFamily: fonts.body, color: colors.creamDim, fontSize: size.sm, lineHeight: 20 },
  label: { fontFamily: fonts.bold, color: colors.creamFaint, fontSize: size.xs, letterSpacing: 1.4, textTransform: 'uppercase' },
});

export function Screen({
  title, eyebrow, right, children, scroll = true, onBack, contentStyle, tag,
}: {
  title: string; eyebrow?: string; right?: React.ReactNode; children: React.ReactNode;
  scroll?: boolean; onBack?: () => void; contentStyle?: StyleProp<ViewStyle>; tag?: string;
}) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const back = () => (onBack ? onBack() : router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, paddingTop: insets.top }}>
      <View style={st.header}>
        <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Go back" style={st.iconBtn} hitSlop={8}>
          <ChevronLeft color={colors.cream} size={24} />
        </Pressable>
        <View style={{ flex: 1 }}>
          {eyebrow ? <Text style={ty.label}>{eyebrow}</Text> : null}
          <Text style={[ty.h2, { fontSize: size.lg, lineHeight: 24 }]} numberOfLines={1}>{title}</Text>
        </View>
        {tag ? <Tag label={tag} /> : null}
        {right}
      </View>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[{ padding: 20, paddingBottom: insets.bottom + 48, gap: 16 }, contentStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, contentStyle]}>{children}</View>
      )}
    </View>
  );
}

export function Tag({ label, tone = 'amber' }: { label: string; tone?: 'amber' | 'olive' | 'danger' }) {
  const c = tone === 'amber' ? colors.amber : tone === 'olive' ? colors.ok : colors.danger;
  return (
    <View style={{ borderColor: c, borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 2 }}>
      <Text style={{ color: c, fontFamily: fonts.bold, fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase' }}>{label}</Text>
    </View>
  );
}

export function Button({
  label, onPress, variant = 'primary', icon: Icon, disabled, style, small,
}: {
  label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'ghost' | 'olive';
  icon?: any; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean;
}) {
  const bg = variant === 'primary' ? colors.amber : variant === 'olive' ? colors.olive : 'transparent';
  const fg = variant === 'primary' || variant === 'olive' ? colors.ink : variant === 'ghost' ? colors.creamDim : colors.cream;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        {
          minHeight: small ? 44 : 54, paddingHorizontal: 20, borderRadius: radius.sm, backgroundColor: bg,
          borderWidth: variant === 'secondary' ? 1.5 : 0, borderColor: colors.creamDim,
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
          opacity: disabled ? 0.4 : pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      {Icon ? <Icon size={18} color={fg} /> : null}
      <Text style={{ color: fg, fontFamily: fonts.bold, fontSize: small ? size.sm : size.md }}>{label}</Text>
    </Pressable>
  );
}

export function Chip({
  label, selected, onPress, icon: Icon,
}: { label: string; selected?: boolean; onPress: () => void; icon?: any }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={({ pressed }) => [
        {
          minHeight: 44, paddingHorizontal: 16, borderRadius: radius.pill, flexDirection: 'row', alignItems: 'center', gap: 6,
          backgroundColor: selected ? colors.cream : colors.surfaceHi,
          borderWidth: 1, borderColor: selected ? colors.cream : colors.line, opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      {Icon ? <Icon size={16} color={selected ? colors.ink : colors.cream} /> : null}
      <Text style={{ color: selected ? colors.ink : colors.cream, fontFamily: fonts.semibold, fontSize: size.sm }}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 16, gap: 12, borderWidth: 1, borderColor: colors.line }, style]}>
      {children}
    </View>
  );
}

export function Notice({ title, text, tone = 'amber' }: { title: string; text: string; tone?: 'amber' | 'olive' }) {
  return (
    <View style={{ backgroundColor: colors.surfaceHi, borderRadius: radius.sm, padding: 12, gap: 4, borderWidth: 1, borderColor: colors.line }}>
      <Tag label={title} tone={tone} />
      <Text style={ty.dim}>{text}</Text>
    </View>
  );
}

export function ToggleRow({
  label, hint, value, onChange,
}: { label: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 }}>
      <View style={{ flex: 1 }}>
        <Text style={[ty.body, { fontFamily: fonts.semibold }]}>{label}</Text>
        {hint ? <Text style={ty.dim}>{hint}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.olive, false: colors.surfaceHi }}
        thumbColor={colors.cream}
        accessibilityLabel={label}
      />
    </View>
  );
}

export function Segmented<T extends string | number>({
  options, value, onChange,
}: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: colors.surfaceHi, borderRadius: radius.sm, padding: 3 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={{ flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, backgroundColor: on ? colors.cream : 'transparent' }}
          >
            <Text style={{ fontFamily: fonts.bold, fontSize: size.sm, color: on ? colors.ink : colors.creamDim }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return <Text style={[ty.label, { marginTop: 8 }]}>{children}</Text>;
}

export function TextStyleSpacer() {
  return null;
}

const st = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8, minHeight: 56 },
  iconBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});

export type { TextStyle };
