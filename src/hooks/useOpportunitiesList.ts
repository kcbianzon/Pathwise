import { useCallback, useEffect, useState } from 'react';

import { opportunitiesRepository } from '@/services/opportunities/opportunities.repository';
import type { Opportunity, OpportunityType } from '@/types/opportunity.types';

interface UseOpportunitiesListOptions {
  initialFilter?: OpportunityType;
  initialQuery?: string;
}

interface UseOpportunitiesListResult {
  opportunities: Opportunity[];
  activeFilter: OpportunityType;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  setActiveFilter: (filter: OpportunityType) => void;
  setSearchQuery: (query: string) => void;
  refresh: () => Promise<void>;
}

export function useOpportunitiesList(
  options: UseOpportunitiesListOptions = {},
): UseOpportunitiesListResult {
  const [activeFilter, setActiveFilter] = useState<OpportunityType>(
    options.initialFilter ?? 'all',
  );
  const [searchQuery, setSearchQuery] = useState(options.initialQuery ?? '');
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setActiveFilter(options.initialFilter ?? 'all');
  }, [options.initialFilter]);

  const loadOpportunities = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await opportunitiesRepository.getFiltered({
        type: activeFilter,
        query: searchQuery,
      });
      setOpportunities(data);
    } catch {
      setError('Unable to load opportunities right now.');
    } finally {
      setIsLoading(false);
    }
  }, [activeFilter, searchQuery]);

  useEffect(() => {
    void loadOpportunities();
  }, [loadOpportunities]);

  return {
    opportunities,
    activeFilter,
    searchQuery,
    isLoading,
    error,
    setActiveFilter,
    setSearchQuery,
    refresh: loadOpportunities,
  };
}
