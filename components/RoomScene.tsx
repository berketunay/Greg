import React, { useState } from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ROOM_ART } from '@/lib/art';
import { Stage } from '@/lib/types';
import { colors } from '@/lib/theme';

// The apartment plate with stage + time-of-day lighting. Children (pins, Greg) sit on top.
export function RoomScene({
  stage, night = false, evening = false, children, style, scrim = true,
}: { stage: Stage; night?: boolean; evening?: boolean; children?: React.ReactNode; style?: StyleProp<ViewStyle>; scrim?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <View style={[{ overflow: 'hidden', backgroundColor: colors.surface }, style]}>
      <LinearGradient colors={['#5A3D22', '#2A2620']} style={StyleSheet.absoluteFill} />
      {!failed ? (
        <Image
          source={ROOM_ART[stage]}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onError={() => setFailed(true)}
          accessibilityLabel="Greg's apartment"
        />
      ) : null}
      {stage === 1 ? (
        <>
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(66,42,18,0.42)' }]} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(28,26,22,0.28)' }]} />
        </>
      ) : null}
      {stage === 2 ? <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(229,166,75,0.12)' }]} /> : null}
      {stage === 3 ? (
        <>
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,236,190,0.16)' }]} />
          <LinearGradient colors={['rgba(255,214,140,0.5)', 'rgba(255,214,140,0)']} start={{ x: 0.1, y: 0 }} end={{ x: 0.7, y: 0.7 }} style={StyleSheet.absoluteFill} />
        </>
      ) : null}
      {evening && !night ? <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(229,140,50,0.16)' }]} /> : null}
      {night ? <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,16,38,0.62)' }]} /> : null}
      {scrim ? (
        <>
          <LinearGradient colors={['rgba(28,26,22,0.85)', 'rgba(28,26,22,0)']} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 120 }} pointerEvents="none" />
          <LinearGradient colors={['rgba(28,26,22,0)', 'rgba(28,26,22,0.9)']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 90 }} pointerEvents="none" />
        </>
      ) : null}
      {children}
    </View>
  );
}
