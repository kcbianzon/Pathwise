import { TextInput as RNTextInput, Text, View } from 'react-native';
import type { TextInputProps } from 'react-native';

interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

export function TextField({ label, error, className = '', ...props }: TextFieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-content">{label}</Text>
      <RNTextInput
        placeholderTextColor="#9CA3AF"
        className={`h-12 rounded-button border border-surface-border bg-surface px-4 text-base text-content ${className}`}
        {...props}
      />
      {error ? <Text className="text-sm text-danger">{error}</Text> : null}
    </View>
  );
}
