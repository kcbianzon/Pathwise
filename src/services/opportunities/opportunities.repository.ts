import { firestoreService } from '@/services/firebase/firestoreService';
import type { Opportunity, OpportunityDetail, OpportunityType } from '@/types/opportunity.types';

export interface OpportunityFilterParams {
  type: OpportunityType;
  query: string;
}

export interface IOpportunitiesRepository {
  getFeatured(): Promise<Opportunity[]>;
  getTrending(): Promise<Opportunity[]>;
  getById(id: string): Promise<OpportunityDetail | null>;
  search(query: string): Promise<Opportunity[]>;
  getFiltered(params: OpportunityFilterParams): Promise<Opportunity[]>;
}

const MOCK_OPPORTUNITIES: OpportunityDetail[] = [
  {
    id: '1',
    title: 'Web Developer Intern',
    company: 'Stripe',
    companyInitial: 'S',
    companyColor: '#2563EB',
    location: 'Remote',
    postedAt: '4h ago',
    applyBy: 'Nov 15',
    tags: [
      { id: '1', label: 'Easily apply' },
      { id: '2', label: 'Flex Time' },
      { id: '3', label: 'Paid Internship' },
    ],
    type: 'internship',
    isPromoted: true,
    applyButtonColor: '#2563EB',
    aboutRole:
      'Join Stripe to help build economic infrastructure for the internet. You will work on frontend features used by millions of businesses worldwide.',
    requirements: [
      'Currently pursuing a CS or related degree',
      'Strong HTML, CSS, JavaScript/TypeScript skills',
      'Experience with React or similar frameworks',
    ],
    responsibilities: [
      'Build and ship user-facing features with mentorship',
      'Write clean, tested, maintainable code',
      'Collaborate with designers and senior engineers',
    ],
    perks: [
      { id: '1', label: 'Corporate Housing', icon: 'business-outline' },
      { id: '2', label: 'Relocation Stipend', icon: 'location-outline' },
      { id: '3', label: 'Allowance Provided', icon: 'card-outline' },
      { id: '4', label: 'Mentorship', icon: 'gift-outline' },
    ],
    applicationDeadline: 'November 15, 2024',
    applicationNote:
      'Applications close on November 15, 2024. Interviews are conducted on a rolling basis.',
  },
  {
    id: '2',
    title: 'Software Engineer Intern',
    company: 'Vercel',
    companyInitial: 'V',
    companyColor: '#111827',
    location: 'Madison 101 Hotel Sapient',
    postedAt: '4h ago',
    applyBy: 'Nov 18',
    tags: [
      { id: '1', label: 'Flex Time' },
      { id: '2', label: 'Contract' },
      { id: '3', label: 'Paid Internship' },
    ],
    type: 'internship',
    isPromoted: true,
    applyButtonColor: '#2563EB',
    aboutRole:
      'Work with the Vercel team on developer tools and frontend infrastructure powering modern web applications.',
    requirements: [
      'Strong fundamentals in JavaScript and TypeScript',
      'Familiarity with React and Next.js',
      'Interest in developer experience products',
    ],
    responsibilities: [
      'Contribute to product features and internal tooling',
      'Participate in code reviews and team rituals',
      'Document work and share learnings with the team',
    ],
    perks: [
      { id: '1', label: 'Remote Friendly', icon: 'globe-outline' },
      { id: '2', label: 'Learning Budget', icon: 'book-outline' },
      { id: '3', label: 'Team Events', icon: 'people-outline' },
      { id: '4', label: 'Mentorship', icon: 'gift-outline' },
    ],
    applicationDeadline: 'November 18, 2024',
    applicationNote:
      'Applications close on November 18, 2024. Shortlisted candidates will be contacted within 5 business days.',
  },
  {
    id: '3',
    title: 'Data Analyst Trainee',
    company: 'Google PH',
    companyInitial: 'D',
    companyColor: '#06B6D4',
    location: 'Fraundorfer, Quezon City',
    postedAt: '5h ago',
    applyBy: 'Nov 20',
    tags: [
      { id: '1', label: 'Remote' },
      { id: '2', label: 'Flex Time' },
      { id: '3', label: 'Paid Training' },
    ],
    type: 'internship',
    applyButtonColor: '#06B6D4',
    aboutRole:
      'Support analytics initiatives by preparing datasets, building dashboards, and presenting insights to stakeholders.',
    requirements: [
      'Basic SQL and spreadsheet proficiency',
      'Understanding of data visualization principles',
      'Strong communication skills',
    ],
    responsibilities: [
      'Clean and validate operational datasets',
      'Build recurring reports for business teams',
      'Present findings in weekly review sessions',
    ],
    perks: [
      { id: '1', label: 'Certification Support', icon: 'ribbon-outline' },
      { id: '2', label: 'Hybrid Setup', icon: 'laptop-outline' },
      { id: '3', label: 'Meal Allowance', icon: 'restaurant-outline' },
      { id: '4', label: 'Mentorship', icon: 'gift-outline' },
    ],
    applicationDeadline: 'November 20, 2024',
    applicationNote:
      'Training starts in January 2026. Apply early to secure your slot.',
  },
  {
    id: '4',
    title: 'Global Student Scholarship',
    company: 'ScholarsPH',
    companyInitial: 'S',
    companyColor: '#10B981',
    location: 'Work from Home',
    postedAt: '6h ago',
    applyBy: 'Nov 18',
    tags: [
      { id: '1', label: 'Part-Time' },
      { id: '2', label: 'Work from Home' },
    ],
    type: 'scholarship',
    applyButtonColor: '#10B981',
    aboutRole:
      'Merit-based scholarship supporting students pursuing technology and design careers.',
    requirements: [
      'Enrolled in an accredited university program',
      'Minimum GPA of 3.0',
      'Demonstrated leadership or community impact',
    ],
    responsibilities: [
      'Maintain academic standing each semester',
      'Submit progress reports quarterly',
      'Participate in scholar community events',
    ],
    perks: [
      { id: '1', label: 'Tuition Support', icon: 'school-outline' },
      { id: '2', label: 'Mentorship', icon: 'gift-outline' },
      { id: '3', label: 'Networking', icon: 'people-outline' },
      { id: '4', label: 'Career Coaching', icon: 'briefcase-outline' },
    ],
    applicationDeadline: 'November 18, 2024',
    applicationNote: 'Final interviews will be scheduled within two weeks of the deadline.',
  },
  {
    id: '5',
    title: 'AI Innovation Hackathon',
    company: 'Pathwise Labs',
    companyInitial: 'S',
    companyColor: '#7C3AED',
    location: 'Eastwood City',
    postedAt: '8h ago',
    applyBy: 'Nov 22',
    tags: [
      { id: '1', label: 'Internship' },
      { id: '2', label: 'Remote' },
    ],
    type: 'hackathon',
    applyButtonColor: '#7C3AED',
    aboutRole:
      'Build AI-powered career tools with students and mentors during a 48-hour innovation sprint.',
    requirements: [
      'Team of 2-4 members',
      'Basic programming experience',
      'Interest in AI and career development',
    ],
    responsibilities: [
      'Prototype a working MVP during the event',
      'Present your solution to a judging panel',
      'Collaborate with assigned mentors',
    ],
    perks: [
      { id: '1', label: 'Prizes', icon: 'trophy-outline' },
      { id: '2', label: 'Swag', icon: 'gift-outline' },
      { id: '3', label: 'Mentorship', icon: 'people-outline' },
      { id: '4', label: 'Internship Pipeline', icon: 'briefcase-outline' },
    ],
    applicationDeadline: 'November 22, 2024',
    applicationNote: 'Orientation starts 40 minutes before the opening keynote.',
  },
  {
    id: '6',
    title: 'UI/UX Designer Intern',
    company: 'Northwind Studio',
    companyInitial: 'N',
    companyColor: '#14B8A6',
    location: 'Pasig/Makati City',
    postedAt: '1d ago',
    applyBy: 'Nov 25',
    tags: [
      { id: '1', label: 'Remote' },
      { id: '2', label: 'Flex Time' },
      { id: '3', label: 'Paid Training' },
    ],
    type: 'internship',
    applyButtonColor: '#14B8A6',
    aboutRole:
      'Support product teams by creating user flows, wireframes, and polished UI deliverables.',
    requirements: [
      'Portfolio with at least 2 case studies',
      'Proficiency in Figma',
      'Understanding of mobile design patterns',
    ],
    responsibilities: [
      'Create wireframes and high-fidelity mockups',
      'Participate in design critiques',
      'Document design decisions and handoff specs',
    ],
    perks: [
      { id: '1', label: 'Design Tools', icon: 'color-palette-outline' },
      { id: '2', label: 'Hybrid Setup', icon: 'laptop-outline' },
      { id: '3', label: 'Portfolio Reviews', icon: 'images-outline' },
      { id: '4', label: 'Mentorship', icon: 'gift-outline' },
    ],
    applicationDeadline: 'November 25, 2024',
    applicationNote: 'Include a portfolio link in your application.',
  },
  {
    id: '7',
    title: 'Career Growth Seminar',
    company: 'Pathwise',
    companyInitial: 'P',
    companyColor: '#F97316',
    location: 'Fraundorfer, Quezon City',
    postedAt: '2d ago',
    applyBy: 'Nov 30',
    tags: [
      { id: '1', label: 'Hybrid' },
      { id: '2', label: 'Free Entry' },
    ],
    type: 'seminar',
    applyButtonColor: '#F97316',
    aboutRole:
      'Learn how to position your portfolio, ace interviews, and land your first internship.',
    requirements: [
      'Open to college students and recent graduates',
      'Registration required before the event date',
    ],
    responsibilities: [
      'Attend the full seminar session',
      'Complete a post-event reflection form',
    ],
    perks: [
      { id: '1', label: 'Certificate', icon: 'ribbon-outline' },
      { id: '2', label: 'Q&A Access', icon: 'chatbubbles-outline' },
      { id: '3', label: 'Resource Kit', icon: 'folder-outline' },
      { id: '4', label: 'Networking', icon: 'people-outline' },
    ],
    applicationDeadline: 'November 30, 2024',
    applicationNote: 'Seats are limited. Register early to secure your slot.',
  },
];

function filterOpportunities(
  items: Opportunity[],
  params: OpportunityFilterParams,
): Opportunity[] {
  const normalizedQuery = params.query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesType = params.type === 'all' || item.type === params.type;
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.company.toLowerCase().includes(normalizedQuery) ||
      item.tags.some((tag) => tag.label.toLowerCase().includes(normalizedQuery));

    return matchesType && matchesQuery;
  });
}

class OpportunitiesRepository implements IOpportunitiesRepository {
  async getFeatured(): Promise<Opportunity[]> {
    // TODO: Replace this mock data with firestoreService.listDocuments(...)
    // for featured opportunities once Firestore is connected.
    void firestoreService;
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_OPPORTUNITIES.slice(0, 1);
  }

  async getTrending(): Promise<Opportunity[]> {
    // TODO: Replace this mock data with firestoreService.listDocuments(...)
    // for trending opportunities once Firestore is connected.
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_OPPORTUNITIES.slice(0, 3);
  }

  async getById(id: string): Promise<OpportunityDetail | null> {
    // TODO: Replace this mock data with firestoreService.getDocument(...)
    // once Firestore is connected.
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_OPPORTUNITIES.find((item) => item.id === id) ?? null;
  }

  async search(query: string): Promise<Opportunity[]> {
    return this.getFiltered({ type: 'all', query });
  }

  async getFiltered(params: OpportunityFilterParams): Promise<Opportunity[]> {
    // TODO: Replace this mock data with firestoreService.listDocuments(...)
    // plus query constraints once Firestore is connected.
    await new Promise((resolve) => setTimeout(resolve, 300));
    return filterOpportunities(MOCK_OPPORTUNITIES, params);
  }
}

export const opportunitiesRepository = new OpportunitiesRepository();
