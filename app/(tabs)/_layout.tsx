import React from 'react';
import { Redirect, Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookOpen, House, User } from 'lucide-react-native';
import { useGame } from '@/lib/store';
import { colors, fonts } from '@/lib/theme';

export default function TabsLayout() {
  const { state } = useGame();
  const insets = useSafeAreaInsets();
  if (!state.onboarded) return <Redirect href="/onboarding" />;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.amber,
        tabBarInactiveTintColor: colors.creamFaint,
        tabBarStyle: {
          backgroundColor: colors.surface, borderTopColor: colors.line, borderTopWidth: 1,
          height: 60 + insets.bottom, paddingBottom: insets.bottom + 6, paddingTop: 8,
        },
        tabBarLabelStyle: { fontFamily: fonts.bold, fontSize: 12 },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Room', tabBarIcon: ({ color }) => <House color={color} size={22} /> }} />
      <Tabs.Screen name="journey" options={{ title: 'Journey', tabBarIcon: ({ color }) => <BookOpen color={color} size={22} /> }} />
      <Tabs.Screen name="you" options={{ title: 'You', tabBarIcon: ({ color }) => <User color={color} size={22} /> }} />
    </Tabs>
  );
}
