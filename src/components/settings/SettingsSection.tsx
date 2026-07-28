import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View className="mb-5">
      <Text className="mb-2 px-1 text-xs font-semibold tracking-wider text-content-muted">
        {title}
      </Text>
      <View className="overflow-hidden rounded-card border border-surface-border bg-surface">
        {children}
      </View>
    </View>
  );
}
