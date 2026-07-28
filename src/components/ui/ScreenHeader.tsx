import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { BackButton } from '@/components/ui/IconButton';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  rightSlot?: ReactNode;
}

export function ScreenHeader({ title, onBack, rightSlot }: ScreenHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-5 py-4">
      <View className="flex-row items-center">
        <BackButton onPress={onBack} />
        <Text className="ml-2 text-lg font-bold text-content">{title}</Text>
      </View>
      {rightSlot}
    </View>
  );
}
