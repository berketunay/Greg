if (typeof document !== 'undefined' && String(console.error).indexOf('gvSvgOrigin') < 0) {
  var __gvConsoleError = console.error;
  console.error = function gvSvgOrigin() {
    var __gvMsg = Array.prototype.join.call(arguments, ' ');
    if (__gvMsg.indexOf('Invalid DOM property') >= 0 && __gvMsg.indexOf('transform-origin') >= 0) return;
    return __gvConsoleError.apply(console, Array.prototype.slice.call(arguments));
  };
}

if (typeof document !== 'undefined' && !document.getElementById('genvibe-inspector')) {
  var __gvInspector = document.createElement('script');
  __gvInspector.id = 'genvibe-inspector';
  __gvInspector.src = 'https://genvibe.pro/inspector-script.js?v=e2b-load1';
  document.head.appendChild(__gvInspector);
}

import React from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { ArchivoBlack_400Regular } from '@expo-google-fonts/archivo-black';
import {
  Archivo_400Regular, Archivo_500Medium, Archivo_600SemiBold, Archivo_700Bold,
} from '@expo-google-fonts/archivo';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { GameProvider, useGame } from '@/lib/store';
import { colors } from '@/lib/theme';

function Shell() {
  const { loaded } = useGame();
  if (!loaded) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: 'slide_from_right' }}>
      <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
      <Stack.Screen name="onboarding" options={{ animation: 'fade', gestureEnabled: false }} />
      <Stack.Screen name="episode" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  useFrameworkReady();
  const [fontsLoaded] = useFonts({
    ArchivoBlack_400Regular, Archivo_400Regular, Archivo_500Medium, Archivo_600SemiBold, Archivo_700Bold,
  });

  // Gesture handler's GestureDetector / ReanimatedSwipeable only work inside this root
  // view — without it they throw a render error on device.
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#0F0E0B', alignItems: 'center' }}>
      <SafeAreaProvider style={{ flex: 1, width: '100%', maxWidth: 520, backgroundColor: colors.bg }}>
        {fontsLoaded ? (
          <GameProvider>
            <Shell />
          </GameProvider>
        ) : (
          <View style={{ flex: 1, backgroundColor: colors.bg }} />
        )}
        <StatusBar style="light" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
