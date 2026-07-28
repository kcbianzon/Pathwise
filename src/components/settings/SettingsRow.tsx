import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

interface SettingsRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  showDivider?: boolean;
}

export function SettingsRow({
  icon,
  label,
  onPress,
  showDivider = false,
}: SettingsRowProps) {
  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        className="flex-row items-center px-4 py-4"
      >
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-primary-50">
          <Ionicons name={icon} size={18} color="#2563EB" />
        </View>
        <Text className="flex-1 text-base text-content">{label}</Text>
        <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
      </Pressable>
      {showDivider ? <View className="h-px bg-surface-border" /> : null}
    </>
  );
}
