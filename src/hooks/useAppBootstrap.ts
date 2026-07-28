import { useEffect } from 'react';
import { router } from 'expo-router';

import { SPLASH_DURATION_MS } from '@/constants/app.constants';
import { useAuthStore, useOnboardingStore } from '@/stores/app.store';

export function useAppBootstrap(): {
  isReady: boolean;
} {
  const hydrateAuth = useAuthStore((state) => state.hydrate);
  const hydrateOnboarding = useOnboardingStore((state) => state.hydrate);
  const isAuthHydrated = useAuthStore((state) => state.isHydrated);
  const isOnboardingHydrated = useOnboardingStore((state) => state.isHydrated);
  const session = useAuthStore((state) => state.session);
  const hasCompletedOnboarding = useOnboardingStore(
    (state) => state.hasCompletedOnboarding,
  );

  useEffect(() => {
    void Promise.all([hydrateAuth(), hydrateOnboarding()]);
  }, [hydrateAuth, hydrateOnboarding]);

  const isReady = isAuthHydrated && isOnboardingHydrated;

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const timeout = setTimeout(() => {
      if (!hasCompletedOnboarding) {
        router.replace('/(onboarding)');
        return;
      }

      if (!session) {
        router.replace('/(auth)/login');
        return;
      }

      router.replace('/(tabs)');
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timeout);
  }, [hasCompletedOnboarding, isReady, session]);

  return { isReady };
}
