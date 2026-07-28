import { Text, View } from 'react-native';

import { SplashLogo } from '@/components/splash/SplashLogo';
import { APP_FONT_FAMILIES } from '@/constants/app.constants';
import { useAppBootstrap } from '@/hooks/useAppBootstrap';

export default function SplashScreen() {
  useAppBootstrap();

  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <SplashLogo />
      <Text
        className="text-[26px] font-bold tracking-tight text-content"
        style={{ fontFamily: APP_FONT_FAMILIES.heading }}
      >
        Pathwise
      </Text>
      <Text className="mt-2 text-[15px] text-content-secondary">
        Your Path Starts Here
      </Text>
    </View>
  );
}
