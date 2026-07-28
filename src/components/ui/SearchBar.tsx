import { Ionicons } from '@expo/vector-icons';
import { TextInput, View } from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search opportunities, skills...',
}: SearchBarProps) {
  return (
    <View className="h-12 flex-row items-center rounded-button border border-surface-border bg-surface px-4">
      <Ionicons name="search-outline" size={18} color="#9CA3AF" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        className="ml-3 flex-1 text-base text-content"
        accessibilityLabel="Search"
      />
    </View>
  );
}
