import React from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Card, Screen, ty } from '@/components/ui';
import { Greg, GregBubble } from '@/components/Greg';
import { EPISODES, episodeById } from '@/lib/episodes';
import { useGame } from '@/lib/store';
import { colors, fonts } from '@/lib/theme';

export default function EpisodeScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const g = useGame();
  const router = useRouter();
  const ep = episodeById(id ?? g.state.pendingEpisode);
  const goHome = () => (router.canGoBack() ? router.back() : router.replace('/'));
  if (!ep) {
    return (
      <Screen title="Episode">
        <Text style={ty.body}>No new episode right now. Finish an activity and Greg will get up to something.</Text>
        <Button label="Back to the room" onPress={goHome} />
      </Screen>
    );
  }
  const seen = g.state.seen[ep.id];
  const idx = EPISODES.findIndex((e) => e.id === ep.id) + 1;
  const picked = seen ? ep[seen.choice] : null;

  return (
    <Screen title={ep.title} eyebrow={`Episode ${idx} of ${EPISODES.length}`}>
      <View style={{ alignItems: 'center', paddingVertical: 8 }}>
        <Greg size={150} mood={ep.pose} stage={g.stage} />
      </View>
      <Text style={[ty.body, { fontSize: 18, lineHeight: 28 }]}>{ep.situation}</Text>
      {!seen ? (
        <View style={{ gap: 10, marginTop: 8 }}>
          <Text style={ty.label}>How do you respond?</Text>
          <Button label={`“${ep.a.label}”`} variant="secondary" onPress={() => g.chooseEpisode(ep.id, 'a')} />
          <Button label={`“${ep.b.label}”`} variant="secondary" onPress={() => g.chooseEpisode(ep.id, 'b')} />
          <Text style={ty.dim}>Either answer is fine. Choices only shape Greg's personality.</Text>
        </View>
      ) : (
        <View style={{ gap: 14 }}>
          <Text style={ty.label}>You said</Text>
          <Text style={{ fontFamily: fonts.semibold, fontSize: 16, color: colors.amber }}>“{picked!.label}”</Text>
          <GregBubble line={picked!.reply} mood="proud" stage={g.stage} name={g.state.name} size={56} />
          <Card>
            <Text style={ty.label}>What changed</Text>
            <Text style={ty.body}>{ep.consequence}</Text>
          </Card>
          <Button label="Back to the room" onPress={goHome} />
        </View>
      )}
    </Screen>
  );
}
