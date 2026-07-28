import { Image, Text, View } from 'react-native';

type IllustrationType = 'onboarding1' | 'onboarding2' | 'onboarding3';

interface OnboardingIllustrationProps {
  type: IllustrationType;
}

const illustrationSources: Record<IllustrationType, number> = {
  onboarding1: require('../../../assets/branding/onboarding1.png'),
  onboarding2: require('../../../assets/branding/onboarding2.png'),
  onboarding3: require('../../../assets/branding/onboarding3.png'),
};

export function OnboardingIllustration({ type }: OnboardingIllustrationProps) {
  return (
    <View
      className="mx-auto h-[320px] w-full max-w-[312px] overflow-hidden rounded-[28px] border border-[#ECEEF3] bg-white p-4"
      style={{
        shadowColor: '#C6CDD8',
        shadowOpacity: 0.22,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
      }}
    >
      <Image
        source={illustrationSources[type]}
        className="h-full w-full rounded-[22px]"
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

interface PaginationDotsProps {
  total: number;
  activeIndex: number;
}

export function PaginationDots({ total, activeIndex }: PaginationDotsProps) {
  return (
    <View className="flex-row items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex;

        return (
          <View
            key={index}
            className={`h-2 rounded-full ${
              isActive ? 'w-8 bg-primary' : 'w-2 bg-[#D6D9E0]'
            }`}
          />
        );
      })}
    </View>
  );
}

interface OnboardingSlideProps {
  title: string;
  description: string;
  illustration: IllustrationType;
}

export function OnboardingSlideContent({
  title,
  description,
  illustration,
}: OnboardingSlideProps) {
  return (
    <View className="flex-1 px-8 pt-5">
      <OnboardingIllustration type={illustration} />
      <Text className="mt-12 text-center text-[22px] font-bold leading-8 text-content">
        {title}
      </Text>
      <Text className="mt-4 px-3 text-center text-[15px] leading-7 text-content-secondary">
        {description}
      </Text>
    </View>
  );
}
