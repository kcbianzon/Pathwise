import { Text, View } from 'react-native';

import { ScreenContainer } from '@/components/ui/ScreenContainer';

export default function PostScreen() {
  return (
    <ScreenContainer>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-xl font-bold text-content">Create Post</Text>
        <Text className="mt-2 text-center text-base text-content-secondary">
          Share updates, achievements, and portfolio highlights.
        </Text>
      </View>
    </ScreenContainer>
  );
}
