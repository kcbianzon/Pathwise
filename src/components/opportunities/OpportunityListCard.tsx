import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { Tag } from '@/components/ui/Chip';
import type { Opportunity } from '@/types/opportunity.types';

interface OpportunityListCardProps {
  opportunity: Opportunity;
  onPress: () => void;
  onApplyPress: () => void;
  onBookmarkPress?: () => void;
  isBookmarked?: boolean;
}

export function OpportunityListCard({
  opportunity,
  onPress,
  onApplyPress,
  onBookmarkPress,
  isBookmarked = false,
}: OpportunityListCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mb-4 rounded-[18px] border border-[#EEF1F5] bg-white px-4 py-4"
      style={{
        shadowColor: '#D8DEE9',
        shadowOpacity: 0.14,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 2,
      }}
    >
      <View className="mb-3 flex-row items-start">
        <View
          className="mr-3 h-12 w-12 items-center justify-center rounded-[12px]"
          style={{ backgroundColor: opportunity.companyColor }}
        >
          <Text className="text-lg font-bold text-white">
            {opportunity.companyInitial}
          </Text>
        </View>

        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <Text
              className="flex-1 pr-2 text-[15px] font-semibold leading-5 text-content"
              numberOfLines={1}
            >
              {opportunity.title}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Bookmark opportunity"
              onPress={onBookmarkPress}
              hitSlop={8}
            >
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={isBookmarked ? '#2563EB' : '#7E8793'}
              />
            </Pressable>
          </View>

          <Text className="mt-1 text-[10px] text-content-secondary">
            {opportunity.company}
          </Text>
        </View>
      </View>

      <View className="mb-2 flex-row items-center">
        <Ionicons name="location-outline" size={11} color="#A3AAB4" />
        <Text
          className="ml-1 flex-1 text-[10px] text-content-secondary"
          numberOfLines={1}
        >
          {opportunity.location}
        </Text>
      </View>

      <View className="mb-3 flex-row items-center">
        <Ionicons name="time-outline" size={11} color="#A3AAB4" />
        <Text className="ml-1 text-[10px] text-content-secondary">
          Apply by {opportunity.applyBy ?? 'Soon'}
        </Text>
      </View>

      <View className="mb-4 flex-row flex-wrap gap-y-2">
        {opportunity.tags.map((tag) => (
          <Tag key={tag.id} label={tag.label} />
        ))}
      </View>

      <View className="flex-row justify-end">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Apply to ${opportunity.title}`}
          onPress={onApplyPress}
          className="min-w-[72px] items-center rounded-full px-4 py-2"
          style={{ backgroundColor: opportunity.applyButtonColor }}
        >
          <Text className="text-[11px] font-semibold text-white">Apply</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
