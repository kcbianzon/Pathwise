import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

interface ChipProps {
  label: string;
  isActive?: boolean;
  onPress?: () => void;
}

export function Chip({ label, isActive = false, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      onPress={onPress}
      className={`mr-2 rounded-full px-4 py-2 ${
        isActive ? 'bg-primary' : 'border border-surface-border bg-surface'
      }`}
    >
      <Text
        className={`text-sm font-medium ${
          isActive ? 'text-white' : 'text-content-secondary'
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return (
    <View className="mr-2 rounded-full border border-surface-border bg-surface px-3 py-1">
      <Text className="text-xs text-content-secondary">{label}</Text>
    </View>
  );
}
