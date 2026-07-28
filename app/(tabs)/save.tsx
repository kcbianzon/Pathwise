import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { router } from 'expo-router';

import { OpportunityListCard } from '@/components/opportunities/OpportunityListCard';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { APP_FONT_FAMILIES } from '@/constants/app.constants';
import { opportunitiesRepository } from '@/services/opportunities/opportunities.repository';
import { useBookmarksStore } from '@/stores/app.store';
import type { Opportunity } from '@/types/opportunity.types';

export default function SaveScreen() {
  const [allOpportunities, setAllOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const bookmarkedIds = useBookmarksStore((state) => state.bookmarkedIds);
  const hydrateBookmarks = useBookmarksStore((state) => state.hydrate);
  const toggleBookmark = useBookmarksStore((state) => state.toggleBookmark);

  useEffect(() => {
    void hydrateBookmarks();
  }, [hydrateBookmarks]);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const data = await opportunitiesRepository.getFiltered({
          type: 'all',
          query: '',
        });
        if (mounted) {
          setAllOpportunities(data);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    void load();

    return () => {
      mounted = false;
    };
  }, []);

  const savedOpportunities = useMemo(
    () => allOpportunities.filter((item) => bookmarkedIds.includes(item.id)),
    [allOpportunities, bookmarkedIds],
  );

  return (
    <ScreenContainer className="bg-[#F7F8FB]" edges={['top', 'left', 'right']}>
      <FlatList
        data={savedOpportunities}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-32"
        ListHeaderComponent={
          <View className="py-4">
            <Text
              className="text-[24px] font-bold text-content"
              style={{ fontFamily: APP_FONT_FAMILIES.heading }}
            >
              Saved
            </Text>
            <Text className="mt-1 text-[13px] text-content-secondary">
              Your bookmarked opportunities appear here.
            </Text>
          </View>
        }
        ListEmptyComponent={
          isLoading ? (
            <View className="py-12">
              <ActivityIndicator color="#2563EB" />
            </View>
          ) : (
            <View className="rounded-[18px] bg-white px-6 py-8">
              <Text className="text-center text-base text-content-secondary">
                No saved opportunities yet.
              </Text>
            </View>
          )
        }
        renderItem={({ item }) => (
          <OpportunityListCard
            opportunity={item}
            isBookmarked
            onBookmarkPress={() => void toggleBookmark(item.id)}
            onPress={() => router.push(`/opportunities/${item.id}`)}
            onApplyPress={() => router.push(`/opportunities/${item.id}`)}
          />
        )}
      />
    </ScreenContainer>
  );
}
