import { ScrollView } from 'react-native';

import { Chip } from '@/components/ui/Chip';
import { OPPORTUNITY_FILTERS } from '@/constants/opportunities.constants';
import type { OpportunityType } from '@/types/opportunity.types';

interface FilterBarProps {
  activeFilter: OpportunityType;
  onFilterChange: (filter: OpportunityType) => void;
}

export function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mb-3 max-h-12 bg-white"
      contentContainerClassName="px-5 pb-1 pt-1"
    >
      {OPPORTUNITY_FILTERS.map((filter) => (
        <Chip
          key={filter.id}
          label={filter.label}
          isActive={activeFilter === filter.id}
          onPress={() => onFilterChange(filter.id)}
        />
      ))}
    </ScrollView>
  );
}
