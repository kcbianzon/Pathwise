import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { BackButton } from '@/components/ui/IconButton';
import { Button } from '@/components/ui/Button';
import { Tag } from '@/components/ui/Chip';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { APP_FONT_FAMILIES } from '@/constants/app.constants';
import { opportunitiesRepository } from '@/services/opportunities/opportunities.repository';
import { useBookmarksStore } from '@/stores/app.store';
import type { OpportunityDetail } from '@/types/opportunity.types';

function BulletItem({ text }: { text: string }) {
  return (
    <View className="mb-3 flex-row items-start">
      <Text className="mr-2 mt-[1px] text-[14px] text-content-secondary">•</Text>
      <Text className="flex-1 text-[13px] leading-6 text-content-secondary">{text}</Text>
    </View>
  );
}

function MetaRow({ icon, label }: { icon: keyof typeof Ionicons.glyphMap; label: string }) {
  return (
    <View className="mb-3 flex-row items-center">
      <Ionicons name={icon} size={14} color="#A3AAB4" />
      <Text className="ml-2 flex-1 text-[12px] text-content-secondary">{label}</Text>
    </View>
  );
}

export default function OpportunityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [opportunity, setOpportunity] = useState<OpportunityDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const bookmarkedIds = useBookmarksStore((state) => state.bookmarkedIds);
  const hydrateBookmarks = useBookmarksStore((state) => state.hydrate);
  const toggleBookmark = useBookmarksStore((state) => state.toggleBookmark);

  useEffect(() => {
    void hydrateBookmarks();
  }, [hydrateBookmarks]);

  useEffect(() => {
    let isMounted = true;

    async function loadOpportunity() {
      if (!id) {
        setError('Opportunity not found.');
        setIsLoading(false);
        return;
      }

      try {
        const data = await opportunitiesRepository.getById(id);
        if (isMounted) {
          setOpportunity(data);
          if (!data) {
            setError('Opportunity not found.');
          }
        }
      } catch {
        if (isMounted) {
          setError('Unable to load opportunity details.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadOpportunity();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#2563EB" />
        </View>
      </ScreenContainer>
    );
  }

  if (error || !opportunity) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-center text-base text-danger">
            {error ?? 'Opportunity not found.'}
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  const isBookmarked = bookmarkedIds.includes(opportunity.id);

  return (
    <ScreenContainer className="bg-white">
      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-28 pt-3">
        <View className="mb-5 flex-row items-center justify-between">
          <BackButton onPress={() => router.back()} />
          <View className="flex-row gap-4">
            <Ionicons name="share-social-outline" size={20} color="#111827" />
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={isBookmarked ? '#2563EB' : '#111827'}
              onPress={() => void toggleBookmark(opportunity.id)}
            />
          </View>
        </View>

        <View className="mb-5 flex-row items-center">
          <View
            className="mr-3 h-12 w-12 items-center justify-center rounded-[12px]"
            style={{ backgroundColor: opportunity.companyColor }}
          >
            <Text className="text-lg font-bold text-white">
              {opportunity.companyInitial}
            </Text>
          </View>
          <View className="flex-1">
            <Text
              className="text-[18px] font-semibold leading-6 text-content"
              style={{ fontFamily: APP_FONT_FAMILIES.heading }}
            >
              {opportunity.title}
            </Text>
            <Text className="mt-1 text-[11px] text-content-secondary">
              {opportunity.isPromoted ? 'Promoted' : opportunity.company}   {opportunity.postedAt}
            </Text>
          </View>
        </View>

        <View className="mb-4 flex-row flex-wrap gap-y-2">
          {opportunity.tags.map((tag) => (
            <Tag key={tag.id} label={tag.label} />
          ))}
        </View>

        <View className="mb-7 border-t border-[#EEF1F5] pt-5">
          <MetaRow icon="location-outline" label={opportunity.location} />
          <MetaRow icon="calendar-outline" label={`Application deadline: ${opportunity.applicationDeadline}`} />
          <MetaRow icon="time-outline" label={`Apply by ${opportunity.applyBy ?? 'Soon'}`} />
        </View>

        <Text
          className="mb-3 text-[22px] font-semibold text-content"
          style={{ fontFamily: APP_FONT_FAMILIES.heading }}
        >
          About this Role
        </Text>
        <Text className="mb-6 text-[13px] leading-6 text-content-secondary">
          {opportunity.aboutRole}
        </Text>

        <Text
          className="mb-3 text-[18px] font-semibold text-content"
          style={{ fontFamily: APP_FONT_FAMILIES.heading }}
        >
          Overall Requirements
        </Text>
        <View className="mb-5">
          {opportunity.requirements.map((item) => (
            <BulletItem key={item} text={item} />
          ))}
        </View>

        <Text
          className="mb-3 text-[18px] font-semibold text-content"
          style={{ fontFamily: APP_FONT_FAMILIES.heading }}
        >
          Job Description
        </Text>
        <View className="mb-6">
          {opportunity.responsibilities.map((item) => (
            <BulletItem key={item} text={item} />
          ))}
        </View>

        <Text
          className="mb-3 text-[18px] font-semibold text-content"
          style={{ fontFamily: APP_FONT_FAMILIES.heading }}
        >
          Perks & Benefits
        </Text>
        <View className="mb-6 flex-row flex-wrap gap-3">
          {opportunity.perks.map((perk) => (
            <View
              key={perk.id}
              className="min-w-[138px] rounded-[12px] bg-[#F6F7FA] px-3 py-3"
            >
              <Text className="text-[12px] text-content-secondary">{perk.label}</Text>
            </View>
          ))}
        </View>

        <View className="rounded-[14px] bg-[#F6F7FA] px-4 py-4">
          <Text className="text-[12px] font-semibold text-content">Application Deadline</Text>
          <Text className="mt-1 text-[12px] leading-5 text-content-secondary">
            {opportunity.applicationNote}
          </Text>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-[#EEF1F5] bg-white px-5 py-4">
        <Button label="Apply Now" onPress={() => undefined} className="rounded-[10px]" />
      </View>
    </ScreenContainer>
  );
}
