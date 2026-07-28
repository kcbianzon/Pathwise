export const STORAGE_KEYS = {
  ONBOARDING_COMPLETED: 'pathwise_onboarding_completed',
  AUTH_SESSION: 'pathwise_auth_session',
  USER_SETTINGS: 'pathwise_user_settings',
  BOOKMARKED_OPPORTUNITIES: 'pathwise_bookmarked_opportunities',
} as const;

export const SPLASH_DURATION_MS = 2000;

export const APP_FONT_FAMILIES = {
  body: 'Inter',
  heading: 'Outfit',
} as const;

export const APP_FONT_SOURCES = {
  Inter: {
    uri: 'https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf',
    display: 'swap' as const,
  },
  Outfit: {
    uri: 'https://raw.githubusercontent.com/google/fonts/main/ofl/outfit/Outfit%5Bwght%5D.ttf',
    display: 'swap' as const,
  },
} as const;

export const ONBOARDING_SLIDES = [
  {
    id: 'discover',
    title: 'Discover\nOpportunities',
    description:
      'Find internship, OJT opportunities, scholarship, competitions, and hackathons tailored for you.',
    image: 'onboarding1' as const,
  },
  {
    id: 'portfolio',
    title: 'Build Your Portfolio',
    description:
      'Showcase projects, achievements, certification and skills.',
    image: 'onboarding2' as const,
  },
  {
    id: 'connect',
    title: 'Connect & Grow',
    description: 'Meets teammates, mentors and future collaboration.',
    image: 'onboarding3' as const,
  },
] as const;

export const QUICK_ACTIONS = [
  {
    id: 'ojt',
    label: 'Find OJT',
    icon: 'briefcase-outline' as const,
    backgroundColor: '#E8F1FF',
    iconColor: '#4E8CF5',
  },
  {
    id: 'internship',
    label: 'Internship',
    icon: 'bag-handle-outline' as const,
    backgroundColor: '#E8FBF4',
    iconColor: '#45C89A',
  },
  {
    id: 'hackathons',
    label: 'Hackathons',
    icon: 'code-slash-outline' as const,
    backgroundColor: '#F2ECFF',
    iconColor: '#8D61FF',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: 'document-text-outline' as const,
    backgroundColor: '#FFF4DD',
    iconColor: '#F5A623',
  },
] as const;
