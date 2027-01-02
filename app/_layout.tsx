
import { useCallback, useRef } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { colors } from '../src/theme/colors';

// Keep native splash visible until the app root is ready.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const hasHiddenSplash = useRef(false);

  const onLayoutRootView = useCallback(async () => {
    if (hasHiddenSplash.current) {
      return;
    }

    hasHiddenSplash.current = true;
    await SplashScreen.hideAsync();
  }, []);

  return (
    <View
      onLayout={onLayoutRootView}
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'none',
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      />
    </View>
  );
}
