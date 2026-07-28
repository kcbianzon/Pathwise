import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { Tag } from '@/components/ui/Chip';
import type { Opportunity } from '@/types/opportunity.types';

interface FeaturedOpportunityCardProps {
  opportunity: Opportunity;
  onPress: () => void;
}

export function FeaturedOpportunityCard({
  opportunity,
  onPress,
}: FeaturedOpportunityCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mr-4 w-[250px] rounded-[18px] border border-[#EEF1F5] bg-white p-4"
      style={{
        shadowColor: '#D8DEE9',
        shadowOpacity: 0.18,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 2,
      }}
    >
      <View className="mb-3 flex-row items-start justify-between">
        <View className="rounded-full bg-[#EAF3FF] px-3 py-1">
          <Text className="text-[10px] font-semibold text-[#5E93F6]">Easily apply</Text>
        </View>
        <Ionicons name="bookmark-outline" size={17} color="#8892A0" />
      </View>

      <View className="mb-4 flex-row items-center">
        <View
          className="mr-3 h-12 w-12 items-center justify-center rounded-[14px]"
          style={{ backgroundColor: opportunity.companyColor }}
        >
          <Text className="text-lg font-bold text-white">
            {opportunity.companyInitial}
          </Text>
        </View>
        <View className="flex-1">
          <Text className="text-[15px] font-semibold text-content" numberOfLines={1}>
            {opportunity.title}
          </Text>
          <Text className="mt-1 text-[11px] text-content-secondary">
            {opportunity.company}   {opportunity.postedAt}
          </Text>
        </View>
      </View>

      <View className="mb-4 flex-row flex-wrap gap-y-2">
        {opportunity.tags.map((tag) => (
          <Tag key={tag.id} label={tag.label} />
        ))}
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Ionicons name="time-outline" size={12} color="#F5A623" />
          <Text className="ml-1 text-[11px] text-[#F5A623]">2 days left</Text>
        </View>
        <Text className="text-sm font-medium text-primary">Apply</Text>
      </View>
    </Pressable>
  );
}

interface TrendingOpportunityItemProps {
  opportunity: Opportunity;
  onPress: () => void;
}

export function TrendingOpportunityItem({
  opportunity,
  onPress,
}: TrendingOpportunityItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mb-3 rounded-[18px] border border-[#EEF1F5] bg-white p-4"
      style={{
        shadowColor: '#D8DEE9',
        shadowOpacity: 0.18,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 2,
      }}
    >
      <View className="flex-row">
        <View
          className="mr-3 h-12 w-12 items-center justify-center rounded-[14px]"
          style={{ backgroundColor: opportunity.companyColor }}
        >
          <Text className="text-lg font-bold text-white">
            {opportunity.companyInitial}
          </Text>
        </View>

        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-2">
              <Text
                className="text-[15px] font-semibold text-content"
                numberOfLines={1}
              >
                {opportunity.title}
              </Text>
              <Text className="mt-1 text-[11px] text-content-secondary">
                {opportunity.isPromoted ? 'Promoted' : opportunity.company}   {opportunity.postedAt}
              </Text>
            </View>
            <Ionicons name="bookmark-outline" size={18} color="#5E93F6" />
          </View>

          <View className="mt-2 flex-row items-center">
            <Ionicons name="location-outline" size={12} color="#A3AAB4" />
            <Text
              className="ml-1 flex-1 text-[11px] text-content-secondary"
              numberOfLines={1}
            >
              {opportunity.location}
            </Text>
          </View>

          <View className="mt-3 flex-row flex-wrap gap-y-2">
            {opportunity.tags.map((tag) => (
              <Tag key={tag.id} label={tag.label} />
            ))}
          </View>
        </View>
      </View>
    </Pressable>
  );
}
