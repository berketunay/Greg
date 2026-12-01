import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Tag } from './ui';
import { GREG_ART } from '@/lib/art';
import { colors, fonts } from '@/lib/theme';

// Simulated app-blocking shield. A future native build would present this through iOS ManagedSettings.
export function ShieldScreen({ onClose, closeLabel = 'Nice try, Greg.', compact }: { onClose?: () => void; closeLabel?: string; compact?: boolean }) {
  return (
    <View style={[{ backgroundColor: colors.ink, overflow: 'hidden' }, compact ? { borderRadius: 8, padding: 20, gap: 12 } : { flex: 1, padding: 28, gap: 20, justifyContent: 'center' }]}>
      <LinearGradient colors={['rgba(185,122,34,0.35)', 'rgba(22,20,15,0)']} style={StyleSheet.absoluteFill} />
      <View style={{ alignItems: 'center', gap: 16 }}>
        <Tag label="Simulated shield" />
        <View style={{ width: compact ? 120 : 200, height: compact ? 120 : 200, borderRadius: 999, overflow: 'hidden', borderWidth: 3, borderColor: colors.danger, backgroundColor: '#2A2823' }}>
          <Image source={GREG_ART[1]} style={{ width: '118%', height: '118%', marginLeft: '-9%' }} resizeMode="cover" />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(208,100,74,0.28)' }]} />
        </View>
        <Text style={{ fontFamily: fonts.display, color: colors.cream, fontSize: compact ? 22 : 30, textAlign: 'center', lineHeight: compact ? 26 : 36 }}>
          ARE YOU ACTUALLY SERIOUS?!
        </Text>
        <Text style={{ fontFamily: fonts.semibold, color: colors.creamDim, fontSize: 16, textAlign: 'center', lineHeight: 24 }}>
          BRO. UNLOCK IT. I was literally about to watch something important. Probably.
        </Text>
      </View>
      {onClose ? <Button label={closeLabel} onPress={onClose} /> : null}
    </View>
  );
}
