import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  color?: string;
  backgroundColor?: string;
  size?: number;
  accessibilityLabel: string;
}

export function IconButton({
  icon,
  onPress,
  color = '#111827',
  backgroundColor = '#FFFFFF',
  size = 20,
  accessibilityLabel,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      className="h-10 w-10 items-center justify-center rounded-full"
      style={{ backgroundColor }}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
}

interface BackButtonProps {
  onPress: () => void;
}

export function BackButton({ onPress }: BackButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      onPress={onPress}
      className="h-10 w-10 items-center justify-center"
    >
      <Ionicons name="chevron-back" size={24} color="#111827" />
    </Pressable>
  );
}
