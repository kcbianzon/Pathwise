import { Ionicons } from '@expo/vector-icons';
import { Switch, Text, View } from 'react-native';

interface ToggleRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  showDivider?: boolean;
}

export function ToggleRow({
  icon,
  label,
  value,
  onValueChange,
  showDivider = false,
}: ToggleRowProps) {
  return (
    <>
      <View className="flex-row items-center px-4 py-4">
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-primary-50">
          <Ionicons name={icon} size={18} color="#2563EB" />
        </View>
        <Text className="flex-1 text-base text-content">{label}</Text>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#E5E7EB', true: '#2563EB' }}
          thumbColor="#FFFFFF"
          accessibilityLabel={label}
        />
      </View>
      {showDivider ? <View className="h-px bg-surface-border" /> : null}
    </>
  );
}
