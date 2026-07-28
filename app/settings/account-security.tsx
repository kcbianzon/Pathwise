import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { SettingsRow } from '@/components/settings/SettingsRow';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { ToggleRow } from '@/components/settings/ToggleRow';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { useSettingsStore } from '@/stores/app.store';

export default function AccountSecurityScreen() {
  const security = useSettingsStore((state) => state.security);
  const setTwoFactorEnabled = useSettingsStore((state) => state.setTwoFactorEnabled);

  return (
    <ScreenContainer>
      <ScreenHeader title="Account Security" onBack={() => router.back()} />

      <View className="px-5">
        <SettingsSection title="SECURITY">
          <SettingsRow
            icon="lock-closed-outline"
            label="Change Password"
            onPress={() => router.push('/settings/change-password')}
            showDivider
          />
          <ToggleRow
            icon="phone-portrait-outline"
            label="Two-Factor Authentication"
            value={security.twoFactorEnabled}
            onValueChange={(value) => {
              void setTwoFactorEnabled(value);
            }}
          />
        </SettingsSection>

        <SettingsSection title="ACTIVE SESSION">
          <View className="flex-row items-center px-4 py-4">
            <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-green-50">
              <Ionicons name="phone-portrait-outline" size={18} color="#10B981" />
            </View>
            <View className="flex-1">
              <Text className="text-base text-content">
                {security.activeSessionLabel}
              </Text>
              <Text className="mt-1 text-sm text-content-secondary">
                Current session
              </Text>
            </View>
          </View>
        </SettingsSection>
      </View>
    </ScreenContainer>
  );
}
