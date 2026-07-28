import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { QUICK_ACTIONS } from '@/constants/app.constants';
import { QUICK_ACTION_FILTER_MAP } from '@/constants/opportunities.constants';
import type { OpportunityType } from '@/types/opportunity.types';

interface QuickActionGridProps {
  onActionPress?: (
    actionId: (typeof QUICK_ACTIONS)[number]['id'],
    filter: OpportunityType,
  ) => void;
}

const ACTION_FILTER_MAP: Record<
  (typeof QUICK_ACTIONS)[number]['id'],
  OpportunityType
> = QUICK_ACTION_FILTER_MAP;

export function QuickActionGrid({ onActionPress }: QuickActionGridProps) {
  return (
    <View className="mb-7 flex-row justify-between px-1">
      {QUICK_ACTIONS.map((action) => (
        <Pressable
          key={action.id}
          accessibilityRole="button"
          accessibilityLabel={action.label}
          className="w-[23%] items-center"
          onPress={() =>
            onActionPress?.(action.id, ACTION_FILTER_MAP[action.id])
          }
        >
          <View
            className="mb-3 h-14 w-14 items-center justify-center rounded-[18px]"
            style={{ backgroundColor: action.backgroundColor }}
          >
            <Ionicons
              name={action.icon}
              size={22}
              color={action.iconColor}
            />
          </View>
          <Text className="text-center text-[11px] font-medium leading-4 text-content-secondary">
            {action.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
