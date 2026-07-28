import { View } from 'react-native';
import { router } from 'expo-router';

import { ToggleRow } from '@/components/settings/ToggleRow';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { useSettingsStore } from '@/stores/app.store';

export default function PrivacySettingsScreen() {
  const privacy = useSettingsStore((state) => state.privacy);
  const setPrivacySetting = useSettingsStore((state) => state.setPrivacySetting);

  return (
    <ScreenContainer>
      <ScreenHeader title="Privacy Settings" onBack={() => router.back()} />

      <View className="px-5">
        <SettingsSection title="VISIBILITY">
          <ToggleRow
            icon="eye-outline"
            label="Show profile to recruiters"
            value={privacy.showProfileToRecruiters}
            onValueChange={(value) => {
              void setPrivacySetting('showProfileToRecruiters', value);
            }}
            showDivider
          />
          <ToggleRow
            icon="people-outline"
            label="Show Connections publicly"
            value={privacy.showConnectionsPublicly}
            onValueChange={(value) => {
              void setPrivacySetting('showConnectionsPublicly', value);
            }}
            showDivider
          />
          <ToggleRow
            icon="globe-outline"
            label="Appear in search results"
            value={privacy.appearInSearchResults}
            onValueChange={(value) => {
              void setPrivacySetting('appearInSearchResults', value);
            }}
          />
        </SettingsSection>
      </View>
    </ScreenContainer>
  );
}
