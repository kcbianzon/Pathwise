import { Text, View } from 'react-native';

import { ScreenContainer } from '@/components/ui/ScreenContainer';

export default function MessagesScreen() {
  return (
    <ScreenContainer>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-xl font-bold text-content">Messages</Text>
        <Text className="mt-2 text-center text-base text-content-secondary">
          Your conversations will appear here.
        </Text>
      </View>
    </ScreenContainer>
  );
}
