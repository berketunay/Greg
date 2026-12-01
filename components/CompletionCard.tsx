import React from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Sparkles } from 'lucide-react-native';
import { Button, Tag, ty } from './ui';
import { GregBubble } from './Greg';
import { colors, fonts, radius } from '@/lib/theme';
import { episodeById } from '@/lib/episodes';
import { useGame } from '@/lib/store';

// Shown after any completed activity: Greg's reaction, the room change, and the episode unlock.
export function CompletionCard() {
  const g = useGame();
  const router = useRouter();
  const r = g.state.lastResult;
  if (!r) return null;
  const ep = episodeById(r.episodeId);
  const close = () => {
    g.dismissResult();
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };
  return (
    <View style={{ gap: 16 }}>
      <GregBubble line={r.line} mood={g.greg.mood} stage={g.stage} name={g.state.name} size={72} />
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 16, gap: 8, borderWidth: 1, borderColor: colors.olive }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Sparkles size={16} color={colors.ok} />
          <Text style={[ty.label, { color: colors.ok }]}>Room update</Text>
          {r.demo ? <Tag label="Demo · not counted" /> : null}
        </View>
        <Text style={{ fontFamily: fonts.bold, fontSize: 18, lineHeight: 26, color: colors.cream }}>{r.change}</Text>
      </View>
      {ep ? (
        <Button
          label={`New episode: ${ep.title}`}
          onPress={() => {
            g.dismissResult();
            router.replace({ pathname: '/episode', params: { id: ep.id } } as any);
          }}
        />
      ) : null}
      <Button label="Back to the room" variant={ep ? 'secondary' : 'primary'} onPress={close} />
    </View>
  );
}
