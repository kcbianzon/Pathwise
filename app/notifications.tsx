import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';

import { BackButton } from '@/components/ui/IconButton';
import { Chip } from '@/components/ui/Chip';
import { ScreenContainer } from '@/components/ui/ScreenContainer';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Jobs you may be interested in',
    body: '4+ opportunities',
    time: '23h',
  },
  {
    id: '2',
    title: 'Reminder: YC Startup School online',
    body: 'session begins tomorrow at 12:00PM',
    time: '1d',
  },
];

export default function NotificationsScreen() {
  return (
    <ScreenContainer>
      <View className="flex-row items-center border-b border-surface-border px-5 py-4">
        <BackButton onPress={() => router.back()} />
        <Text className="ml-2 text-lg font-bold text-content">Notifications</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="max-h-14 border-b border-surface-border px-5 py-3"
      >
        <Chip label="All" isActive />
        <Chip label="Events" />
        <Chip label="Applications" />
      </ScrollView>

      <ScrollView className="flex-1 px-5 pt-4" contentContainerClassName="pb-8">
        {MOCK_NOTIFICATIONS.map((item) => (
          <View
            key={item.id}
            className="mb-3 rounded-card border border-surface-border bg-surface p-4"
          >
            <View className="flex-row items-start justify-between">
              <Text className="flex-1 text-base font-semibold text-content">
                {item.title}
              </Text>
              <Text className="text-xs text-content-muted">{item.time}</Text>
            </View>
            <Text className="mt-2 text-sm text-content-secondary">{item.body}</Text>
          </View>
        ))}
      </ScrollView>
    </ScreenContainer>
  );
}
