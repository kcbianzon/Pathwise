import { Text, View } from 'react-native';
import { router } from 'expo-router';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';

export default function HelpSupportScreen() {
  return (
    <ScreenContainer>
      <ScreenHeader title="Help & Support" onBack={() => router.back()} />

      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-center text-base text-content-secondary">
          Support resources and contact options will appear here once connected
          to your help desk provider.
        </Text>
      </View>
    </ScreenContainer>
  );
}
