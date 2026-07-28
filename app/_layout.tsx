import '../global.css';

import { useEffect } from 'react';
import { Text, TextInput } from 'react-native';
import { Stack } from 'expo-router';
import { FontDisplay, useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import {
  APP_FONT_FAMILIES,
  APP_FONT_SOURCES,
} from '@/constants/app.constants';

type DefaultStyledComponent = {
  defaultProps?: {
    style?: unknown;
  };
};

let typographyApplied = false;

function applyGlobalTypography() {
  if (typographyApplied) {
    return;
  }

  const textComponent = Text as typeof Text & DefaultStyledComponent;
  const textInputComponent = TextInput as typeof TextInput & DefaultStyledComponent;

  textComponent.defaultProps = textComponent.defaultProps ?? {};
  textComponent.defaultProps.style = [
    { fontFamily: APP_FONT_FAMILIES.body, color: '#2F3137' },
    textComponent.defaultProps.style,
  ];

  textInputComponent.defaultProps = textInputComponent.defaultProps ?? {};
  textInputComponent.defaultProps.style = [
    { fontFamily: APP_FONT_FAMILIES.body, color: '#2F3137' },
    textInputComponent.defaultProps.style,
  ];

  typographyApplied = true;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter: {
      ...APP_FONT_SOURCES.Inter,
      display: FontDisplay.SWAP,
    },
    Outfit: {
      ...APP_FONT_SOURCES.Outfit,
      display: FontDisplay.SWAP,
    },
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      applyGlobalTypography();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="profile"
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="notifications"
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="settings"
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="opportunities"
          options={{ animation: 'slide_from_right' }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
