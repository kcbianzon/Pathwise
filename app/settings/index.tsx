import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { SettingsRow } from '@/components/settings/SettingsRow';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { useAuthStore } from '@/stores/app.store';

export default function SettingsScreen() {
  const signOut = useAuthStore((state) => state.signOut);

  const handleLogout = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  return (
    <ScreenContainer>
      <ScreenHeader title="Settings" onBack={() => router.back()} />

      <ScrollView className="flex-1 px-5" contentContainerClassName="pb-8">
        <SettingsSection title="ACCOUNT">
          <SettingsRow
            icon="person-outline"
            label="Edit Profile"
            onPress={() => router.push('/settings/edit-profile')}
            showDivider
          />
          <SettingsRow
            icon="lock-closed-outline"
            label="Account Security"
            onPress={() => router.push('/settings/account-security')}
            showDivider
          />
          <SettingsRow
            icon="shield-outline"
            label="Privacy Settings"
            onPress={() => router.push('/settings/privacy')}
          />
        </SettingsSection>

        <SettingsSection title="PREFERENCES">
          <SettingsRow
            icon="notifications-outline"
            label="Notification Settings"
            onPress={() => router.push('/settings/notifications')}
          />
        </SettingsSection>

        <SettingsSection title="SUPPORT">
          <SettingsRow
            icon="help-circle-outline"
            label="Help & Support"
            onPress={() => router.push('/settings/help')}
          />
        </SettingsSection>

        <Pressable
          accessibilityRole="button"
          onPress={handleLogout}
          className="rounded-card border border-surface-border bg-surface py-4"
        >
          <View className="flex-row items-center justify-center">
            <Ionicons name="log-out-outline" size={18} color="#EF4444" />
            <Text className="ml-2 text-base font-semibold text-danger">Log Out</Text>
          </View>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}
