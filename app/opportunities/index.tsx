import { useEffect, useMemo } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { FilterBar } from '@/components/opportunities/FilterBar';
import { OpportunityListCard } from '@/components/opportunities/OpportunityListCard';
import { SearchBar } from '@/components/ui/SearchBar';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { APP_FONT_FAMILIES } from '@/constants/app.constants';
import { useOpportunitiesList } from '@/hooks/useOpportunitiesList';
import { useBookmarksStore } from '@/stores/app.store';
import type { OpportunityType } from '@/types/opportunity.types';

function parseFilter(value: string | string[] | undefined): OpportunityType {
  const rawValue = Array.isArray(value) ? value[0] : value;

  if (
    rawValue === 'internship' ||
    rawValue === 'hackathon' ||
    rawValue === 'seminar' ||
    rawValue === 'scholarship' ||
    rawValue === 'all'
  ) {
    return rawValue;
  }

  return 'all';
}

export default function OpportunitiesScreen() {
  const params = useLocalSearchParams<{ filter?: string }>();
  const initialFilter = useMemo(
    () => parseFilter(params.filter),
    [params.filter],
  );

  const {
    opportunities,
    activeFilter,
    searchQuery,
    isLoading,
    error,
    setActiveFilter,
    setSearchQuery,
  } = useOpportunitiesList({ initialFilter });

  const bookmarkedIds = useBookmarksStore((state) => state.bookmarkedIds);
  const hydrateBookmarks = useBookmarksStore((state) => state.hydrate);
  const toggleBookmark = useBookmarksStore((state) => state.toggleBookmark);

  useEffect(() => {
    void hydrateBookmarks();
  }, [hydrateBookmarks]);

  return (
    <ScreenContainer className="bg-[#F7F8FB]" edges={['top', 'left', 'right']}>
      <FlatList
        data={opportunities}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-32"
        ListHeaderComponent={
          <View>
            <View className="-mx-5 bg-white px-5 pb-3 pt-4">
              <Text
                className="mb-4 text-[24px] font-bold text-content"
                style={{ fontFamily: APP_FONT_FAMILIES.heading }}
              >
                Opportunities
              </Text>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search opportunities, skills..."
              />
            </View>

            <FilterBar
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            {isLoading ? (
              <View className="py-10">
                <ActivityIndicator color="#2563EB" />
              </View>
            ) : null}

            {!isLoading && error ? (
              <View className="rounded-[18px] border border-danger/20 bg-danger/5 p-4">
                <Text className="text-sm text-danger">{error}</Text>
              </View>
            ) : null}

            {!isLoading && !error && opportunities.length === 0 ? (
              <View className="rounded-[18px] border border-[#EEF1F5] bg-white p-6">
                <Text className="text-center text-sm text-content-secondary">
                  No opportunities match your search or filters.
                </Text>
              </View>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <OpportunityListCard
            opportunity={item}
            isBookmarked={bookmarkedIds.includes(item.id)}
            onBookmarkPress={() => void toggleBookmark(item.id)}
            onPress={() => router.push(`/opportunities/${item.id}`)}
            onApplyPress={() => router.push(`/opportunities/${item.id}`)}
          />
        )}
      />
    </ScreenContainer>
  );
}
