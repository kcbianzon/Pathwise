import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

interface SocialAuthButtonProps {
  provider: 'google' | 'email';
  label: string;
  onPress: () => void;
}

export function SocialAuthButton({
  provider,
  label,
  onPress,
}: SocialAuthButtonProps) {
  const iconName = provider === 'google' ? 'logo-google' : 'mail-outline';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mb-3 h-14 flex-row items-center justify-center rounded-button border border-surface-border bg-surface"
    >
      <Ionicons name={iconName} size={20} color="#111827" />
      <Text className="ml-3 text-base font-semibold text-content">{label}</Text>
    </Pressable>
  );
}

interface AuthDividerProps {
  label?: string;
}

export function AuthDivider({ label = 'or' }: AuthDividerProps) {
  return (
    <View className="my-6 flex-row items-center">
      <View className="h-px flex-1 bg-surface-border" />
      <Text className="mx-4 text-sm text-content-muted">{label}</Text>
      <View className="h-px flex-1 bg-surface-border" />
    </View>
  );
}
