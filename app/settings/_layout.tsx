import { useEffect } from 'react';
import { Stack } from 'expo-router';

import { useSettingsStore } from '@/stores/app.store';

export default function SettingsLayout() {
  const hydrate = useSettingsStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
  );
}
