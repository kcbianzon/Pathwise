import { useEffect, useState } from 'react';

import { opportunitiesRepository } from '@/services/opportunities/opportunities.repository';
import type { Opportunity } from '@/types/opportunity.types';

interface UseHomeFeedResult {
  featured: Opportunity[];
  trending: Opportunity[];
  isLoading: boolean;
  error: string | null;
}

export function useHomeFeed(): UseHomeFeedResult {
  const [featured, setFeatured] = useState<Opportunity[]>([]);
  const [trending, setTrending] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadFeed() {
      try {
        const [featuredData, trendingData] = await Promise.all([
          opportunitiesRepository.getFeatured(),
          opportunitiesRepository.getTrending(),
        ]);

        if (isMounted) {
          setFeatured(featuredData);
          setTrending(trendingData);
        }
      } catch {
        if (isMounted) {
          setError('Unable to load opportunities right now.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadFeed();

    return () => {
      isMounted = false;
    };
  }, []);

  return { featured, trending, isLoading, error };
}
