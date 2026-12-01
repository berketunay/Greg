import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Lock, Trash2 } from 'lucide-react-native';
import { Button, Card, Screen, SectionTitle, ty } from '@/components/ui';
import { GregBubble } from '@/components/Greg';
import { CompletionCard } from '@/components/CompletionCard';
import { PROMPTS } from '@/lib/content';
import { fmtDate } from '@/lib/logic';
import { useGame } from '@/lib/store';
import { colors, fonts, radius } from '@/lib/theme';

export default function NotebookTool() {
  const g = useGame();
  const { state, stage, greg } = g;
  const [text, setText] = useState('');
  const day = Math.floor(Date.now() / 86400000);
  const prompt = PROMPTS[day % PROMPTS.length];
  const done = state.lastResult?.kind === 'notebook';

  return (
    <Screen title="Thought Dump" eyebrow="Notebook" tag="Private">
      {done ? (
        <CompletionCard />
      ) : (
        <>
          <GregBubble line={state.line} mood={greg.mood} stage={stage} name={state.name} />
          <Card>
            <Text style={ty.label}>Today's question (optional)</Text>
            <Text style={ty.h3}>{prompt}</Text>
            <TextInput
              value={text}
              onChangeText={setText}
              multiline
              placeholder="One sentence is plenty."
              placeholderTextColor={colors.creamFaint}
              accessibilityLabel="Journal entry"
              style={{ minHeight: 140, textAlignVertical: 'top', borderRadius: radius.sm, backgroundColor: colors.surfaceHi, color: colors.cream, fontFamily: fonts.body, fontSize: 16, lineHeight: 24, padding: 14 }}
            />
            <Button label="Save entry" disabled={!text.trim()} onPress={() => { g.addJournal(prompt, text); setText(''); }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Lock size={14} color={colors.creamFaint} />
              <Text style={ty.dim}>Stays on this device. Greg only reacts to the fact that you wrote, never to what.</Text>
            </View>
          </Card>
          <SectionTitle>{state.journal.length ? 'Your entries' : 'No entries yet'}</SectionTitle>
          {state.journal.map((j) => (
            <Card key={j.id}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[ty.label, { flex: 1 }]}>{fmtDate(j.ts)}</Text>
                <Button label="Delete" icon={Trash2} variant="ghost" small onPress={() => g.deleteJournal(j.id)} />
              </View>
              <Text style={[ty.dim, { fontFamily: fonts.semibold }]}>{j.prompt}</Text>
              <Text style={ty.body}>{j.text}</Text>
            </Card>
          ))}
        </>
      )}
    </Screen>
  );
}
