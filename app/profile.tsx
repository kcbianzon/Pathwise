import { useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';

import { BackButton } from '@/components/ui/IconButton';
import { Button } from '@/components/ui/Button';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { APP_FONT_FAMILIES } from '@/constants/app.constants';
import { useAuthStore } from '@/stores/app.store';

function SkillPill({ label }: { label: string }) {
  return (
    <View className="mb-3 mr-3 rounded-[8px] bg-white px-4 py-2">
      <Text className="text-[12px] text-content-secondary">{label}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.session?.user);

  const fullName = useMemo(() => {
    if (!user) {
      return 'Your Profile';
    }

    return `${user.firstName} ${user.lastName}`;
  }, [user]);

  return (
    <ScreenContainer className="bg-[#F6F7FA]">
      <ScrollView className="flex-1" contentContainerClassName="pb-10">
        <View className="px-5 pt-3">
          <View className="mb-3 flex-row items-center justify-between">
            <BackButton onPress={() => router.back()} />
            <Pressable className="h-8 w-8 items-center justify-center rounded-full bg-white">
              <Ionicons name="camera" size={14} color="#6B7280" />
            </Pressable>
          </View>

          <View className="overflow-hidden rounded-[22px] bg-white">
            <View className="h-[108px] bg-[#C9C9C9]" />

            <View className="px-5 pb-5">
              <View className="-mt-10 mb-3 h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#EAF3FF]">
                <Ionicons name="person-outline" size={32} color="#6EA8FF" />
              </View>

              <Text
                className="text-[24px] font-bold text-content"
                style={{ fontFamily: APP_FONT_FAMILIES.heading }}
              >
                {fullName}
              </Text>

              <View className="mt-3 flex-row items-center">
                <Ionicons name="document-text-outline" size={13} color="#7E8793" />
                <Text className="ml-2 flex-1 text-[11px] text-content-secondary">
                  {user?.degree ?? 'Add your degree'}
                </Text>
              </View>

              <View className="mt-2 flex-row items-center">
                <Ionicons name="school-outline" size={13} color="#7E8793" />
                <Text className="ml-2 flex-1 text-[11px] text-content-secondary">
                  {user?.school ?? 'Add your school'}
                </Text>
              </View>

              <Text className="mt-4 text-[12px] leading-5 text-content-secondary">
                {user?.bio ?? 'Tell recruiters about your goals and skills.'}
              </Text>

              <Button
                label="Edit Profile"
                variant="secondary"
                onPress={() => router.push('/settings/edit-profile')}
                className="mt-4 h-11 rounded-[12px]"
              />
            </View>
          </View>

          <View className="mt-3 flex-row rounded-[18px] bg-white px-2 py-4">
            {[
              { label: 'Projects', value: user?.stats?.projects ?? 0 },
              { label: 'Connections', value: user?.stats?.connections ?? 0 },
              { label: 'Certificates', value: user?.stats?.certificates ?? 0 },
              { label: 'Awards', value: user?.stats?.awards ?? 0 },
            ].map((item) => (
              <View key={item.label} className="flex-1 items-center">
                <Text className="text-[22px] font-semibold text-primary">{item.value}</Text>
                <Text className="text-[11px] text-content-secondary">{item.label}</Text>
              </View>
            ))}
          </View>

          <View className="mt-6">
            <Text
              className="mb-4 text-[26px] font-semibold text-content"
              style={{ fontFamily: APP_FONT_FAMILIES.heading }}
            >
              Skills
            </Text>
            <View className="flex-row flex-wrap">
              {(user?.skills ?? []).map((skill) => (
                <SkillPill key={skill} label={skill} />
              ))}
            </View>
          </View>

          <View className="mt-3">
            <Text
              className="mb-4 text-[26px] font-semibold text-content"
              style={{ fontFamily: APP_FONT_FAMILIES.heading }}
            >
              Certifications
            </Text>
            {(user?.certifications ?? []).map((cert) => (
              <View
                key={cert.id}
                className="mb-4 flex-row rounded-[18px] bg-white px-4 py-4"
              >
                <View className="mr-3 h-12 w-12 items-center justify-center rounded-[14px] bg-[#EEF5FF]">
                  <Ionicons name="ribbon-outline" size={20} color="#2563EB" />
                </View>
                <View className="flex-1">
                  <Text className="text-[15px] font-medium text-content">
                    {cert.title}
                  </Text>
                  <Text className="mt-1 text-[12px] text-content-secondary">
                    {cert.issuer}
                  </Text>
                  <Text className="mt-1 text-[11px] text-content-muted">
                    {cert.issuedAt}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View className="mt-3">
            <Text
              className="mb-4 text-[26px] font-semibold text-content"
              style={{ fontFamily: APP_FONT_FAMILIES.heading }}
            >
              Achievements
            </Text>
            <View className="flex-row flex-wrap justify-between">
              {(user?.achievements ?? []).map((achievement) => (
                <View
                  key={achievement.id}
                  className="mb-3 w-[48.3%] rounded-[18px] bg-white p-4"
                >
                  <View
                    className="mb-3 h-8 w-8 items-center justify-center rounded-full"
                    style={{ backgroundColor: achievement.backgroundColor }}
                  >
                    <Ionicons
                      name={achievement.icon as keyof typeof Ionicons.glyphMap}
                      size={16}
                      color={achievement.iconColor}
                    />
                  </View>
                  <Text className="text-[13px] font-semibold text-content">
                    {achievement.title}
                  </Text>
                  <Text className="mt-1 text-[11px] text-content-secondary">
                    {achievement.subtitle}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
