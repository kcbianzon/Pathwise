import { Image, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const logoSource = require('../../../assets/branding/logo.png');

export function SplashLogo() {
  return (
    <View
      className="mb-6 h-[74px] w-[74px] items-center justify-center rounded-[18px] bg-primary"
      style={{
        shadowColor: '#1F73D8',
        shadowOpacity: 0.24,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
      }}
    >
      <Image
        source={logoSource}
        className="h-[74px] w-[74px] rounded-[18px]"
        accessibilityIgnoresInvertColors
        resizeMode="contain"
      />
      <View className="absolute h-9 w-9 items-center justify-center rounded-full border-2 border-white">
        <Ionicons name="compass-outline" size={18} color="#FFFFFF" />
      </View>
    </View>
  );
}
