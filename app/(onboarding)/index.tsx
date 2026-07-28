import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';

import {
  OnboardingSlideContent,
  PaginationDots,
} from '@/components/onboarding/OnboardingSlide';
import { Button } from '@/components/ui/Button';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { ONBOARDING_SLIDES } from '@/constants/app.constants';
import { useOnboardingStore } from '@/stores/app.store';

export default function OnboardingScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);
  const slide = ONBOARDING_SLIDES[activeIndex];
  const isLastSlide = activeIndex === ONBOARDING_SLIDES.length - 1;

  const handleSkip = async () => {
    await completeOnboarding();
    router.replace('/(auth)/login');
  };

  const handleNext = async () => {
    if (isLastSlide) {
      await completeOnboarding();
      router.replace('/(auth)/login');
      return;
    }

    setActiveIndex((current) => current + 1);
  };

  return (
    <ScreenContainer className="bg-white">
      <View className="flex-1 px-2 pb-8 pt-2">
        <View className="items-end px-7 pt-2">
          <Pressable accessibilityRole="button" onPress={handleSkip}>
            <Text className="text-[15px] text-content-secondary">Skip</Text>
          </Pressable>
        </View>

        <OnboardingSlideContent
          title={slide.title}
          description={slide.description}
          illustration={slide.image}
        />

        <View className="px-8 pb-4">
          <PaginationDots
            total={ONBOARDING_SLIDES.length}
            activeIndex={activeIndex}
          />
          <Button
            label={isLastSlide ? 'Get Started' : 'Next'}
            onPress={handleNext}
            className="mt-8 rounded-[10px]"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

