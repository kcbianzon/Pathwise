import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { HomeHeader } from '@/components/home/HomeHeader';
import {
  FeaturedOpportunityCard,
  TrendingOpportunityItem,
} from '@/components/home/OpportunityCards';
import { QuickActionGrid } from '@/components/home/QuickActionGrid';
import { SearchBar } from '@/components/ui/SearchBar';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { useHomeFeed } from '@/hooks/useHomeFeed';
import type { OpportunityType } from '@/types/opportunity.types';

function CareerReadinessCard() {
  return (
    <View
      className="mb-6 rounded-[18px] border border-[#EDF1F5] bg-white px-4 py-4"
      style={{
        shadowColor: '#D8DEE9',
        shadowOpacity: 0.18,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 2,
      }}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-[15px] font-semibold text-content">Career Readiness</Text>
          <Text className="mt-1 text-[11px] text-content-secondary">
            You&apos;re in the top 5% of peers
          </Text>

          <View className="mt-4 gap-3">
            <View className="flex-row items-center">
              <Ionicons name="checkmark-circle" size={16} color="#AFC4E8" />
              <Text className="ml-2 text-[12px] text-content-secondary">Add portfolio project</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="ellipse-outline" size={16} color="#AFC4E8" />
              <Text className="ml-2 text-[12px] text-content-secondary">Complete skills assessment</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="ellipse-outline" size={16} color="#AFC4E8" />
              <Text className="ml-2 text-[12px] text-content-secondary">Apply to first internship</Text>
            </View>
          </View>
        </View>

        <View className="h-16 w-16 items-center justify-center rounded-full border-[6px] border-[#E7F0FF]">
          <View className="absolute right-0 top-1 h-5 w-5 rounded-full border-[3px] border-primary border-l-transparent border-b-transparent" />
          <Text className="text-[13px] font-semibold text-content">5 %</Text>
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { featured, trending, isLoading, error } = useHomeFeed();

  const openOpportunities = (filter: OpportunityType = 'all') => {
    router.push({
      pathname: '/opportunities',
      params: { filter },
    });
  };

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-8"
        showsVerticalScrollIndicator={false}
      >
        <View className="bg-white pb-5">
          <HomeHeader />
          <View className="px-5">
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          </View>
        </View>

        <View className="px-5 pt-4">
          <CareerReadinessCard />

          <QuickActionGrid
            onActionPress={(_actionId, filter) => openOpportunities(filter)}
          />

          <Text className="mb-4 text-[17px] font-bold text-content">For You</Text>

          {isLoading ? (
            <View className="py-8">
              <ActivityIndicator color="#2563EB" />
            </View>
          ) : null}

          {error ? (
            <View className="mb-4 rounded-[16px] border border-danger/20 bg-danger/5 p-4">
              <Text className="text-sm text-danger">{error}</Text>
            </View>
          ) : null}

          {!isLoading && featured.length === 0 ? (
            <View className="mb-6 rounded-[18px] border border-[#EEF1F5] bg-white p-6">
              <Text className="text-center text-sm text-content-secondary">
                No featured opportunities yet. Check back soon.
              </Text>
            </View>
          ) : null}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-7"
          >
            {featured.map((item) => (
              <FeaturedOpportunityCard
                key={item.id}
                opportunity={item}
                onPress={() => router.push(`/opportunities/${item.id}`)}
              />
            ))}
          </ScrollView>

          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-[17px] font-bold text-content">Trending</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => openOpportunities('all')}
            >
              <Text className="text-[12px] text-content-muted">Filter</Text>
            </Pressable>
          </View>

          {trending.map((item) => (
            <TrendingOpportunityItem
              key={item.id}
              opportunity={item}
              onPress={() => router.push(`/opportunities/${item.id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
