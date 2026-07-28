export type OpportunityType =
  | 'all'
  | 'internship'
  | 'hackathon'
  | 'seminar'
  | 'scholarship';

export interface OpportunityTag {
  id: string;
  label: string;
}

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  companyInitial: string;
  companyColor: string;
  location: string;
  postedAt: string;
  applyBy?: string;
  tags: OpportunityTag[];
  type: OpportunityType;
  isPromoted?: boolean;
  isBookmarked?: boolean;
  applyButtonColor: string;
}

export interface OpportunityDetail extends Opportunity {
  aboutRole: string;
  requirements: string[];
  responsibilities: string[];
  perks: Array<{ id: string; label: string; icon: string }>;
  applicationDeadline: string;
  applicationNote: string;
}
