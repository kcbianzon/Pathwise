import type { OpportunityType } from '@/types/opportunity.types';

export const OPPORTUNITY_FILTERS: Array<{
  id: OpportunityType;
  label: string;
}> = [
  { id: 'all', label: 'All' },
  { id: 'internship', label: 'OJT/Internship' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'seminar', label: 'Seminar' },
  { id: 'scholarship', label: 'Scholarship' },
];

export const QUICK_ACTION_FILTER_MAP = {
  ojt: 'internship',
  internship: 'internship',
  hackathons: 'hackathon',
  portfolio: 'all',
} as const;
