import { View } from 'react-native';
import { router } from 'expo-router';

import { ToggleRow } from '@/components/settings/ToggleRow';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { useSettingsStore } from '@/stores/app.store';

export default function NotificationSettingsScreen() {
  const notifications = useSettingsStore((state) => state.notifications);
  const setNotificationSetting = useSettingsStore(
    (state) => state.setNotificationSetting,
  );

  return (
    <ScreenContainer>
      <ScreenHeader title="Notification Settings" onBack={() => router.back()} />

      <View className="px-5">
        <SettingsSection title="NOTIFICATIONS">
          <ToggleRow
            icon="briefcase-outline"
            label="New opportunity matches"
            value={notifications.newOpportunityMatches}
            onValueChange={(value) => {
              void setNotificationSetting('newOpportunityMatches', value);
            }}
            showDivider
          />
          <ToggleRow
            icon="chatbubble-outline"
            label="Messages"
            value={notifications.messages}
            onValueChange={(value) => {
              void setNotificationSetting('messages', value);
            }}
            showDivider
          />
          <ToggleRow
            icon="notifications-outline"
            label="Application status updates"
            value={notifications.applicationStatusUpdates}
            onValueChange={(value) => {
              void setNotificationSetting('applicationStatusUpdates', value);
            }}
            showDivider
          />
          <ToggleRow
            icon="mail-outline"
            label="Weekly email digest"
            value={notifications.weeklyEmailDigest}
            onValueChange={(value) => {
              void setNotificationSetting('weeklyEmailDigest', value);
            }}
          />
        </SettingsSection>
      </View>
    </ScreenContainer>
  );
}
