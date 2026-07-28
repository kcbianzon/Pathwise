import { STORAGE_KEYS } from '@/constants/app.constants';
import type { IAuthRepository } from '@/services/auth/auth.interface';
import { authService } from '@/services/firebase/authService';
import type {
  AuthSession,
  LoginCredentials,
  SignupCredentials,
} from '@/types/auth.types';
import {
  deleteSecureItem,
  getSecureJson,
  setSecureJson,
} from '@/utils/storage';

const MOCK_USER = {
  id: 'user_1',
  firstName: 'Jenz',
  lastName: 'Patrick Reguyal',
  email: 'jenz@example.com',
  degree: 'Bachelor Science of Computer Engineering',
  school: 'Student at Polytechnic University of the Philippines',
  bio: 'Passionate about building accessible web apps and learning new UI/UX patterns. Seeking a Summer 2026 frontend internship to apply my React and TypeScript skills.',
  skills: ['Figma', 'UI/UX', 'Html', 'CSS', 'JavaScript', 'Node.js'],
  certifications: [
    {
      id: 'cert_1',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      issuedAt: 'Issued Jan 2025',
    },
    {
      id: 'cert_2',
      title: 'Google UX Design Certificate',
      issuer: 'Google',
      issuedAt: 'Issued Mar 2025',
    },
  ],
  achievements: [
    {
      id: 'ach_1',
      title: 'Hackathon Winner',
      subtitle: 'Dubhacks 2025',
      icon: 'star-outline',
      iconColor: '#7C3AED',
      backgroundColor: '#EDE9FE',
    },
    {
      id: 'ach_2',
      title: 'Completed OJT',
      subtitle: 'TechCorp Inc.',
      icon: 'checkmark-circle-outline',
      iconColor: '#10B981',
      backgroundColor: '#D1FAE5',
    },
    {
      id: 'ach_3',
      title: 'Projects',
      subtitle: 'View Projects',
      icon: 'ribbon-outline',
      iconColor: '#14B8A6',
      backgroundColor: '#CCFBF1',
    },
    {
      id: 'ach_4',
      title: 'Leadership',
      subtitle: 'Student Council',
      icon: 'people-outline',
      iconColor: '#2563EB',
      backgroundColor: '#DBEAFE',
    },
  ],
  stats: {
    projects: 5,
    connections: 20,
    certificates: 8,
    awards: 10,
  },
};

function createMockSession(email: string): AuthSession {
  return {
    user: {
      ...MOCK_USER,
      email,
    },
    accessToken: 'mock_access_token',
  };
}

class AuthRepository implements IAuthRepository {
  async signInWithEmail(credentials: LoginCredentials): Promise<AuthSession> {
    // TODO: Replace the local mock flow with authService.signInWithEmail(credentials)
    // once Firebase Authentication is connected.
    void authService;
    await new Promise((resolve) => setTimeout(resolve, 800));
    const session = createMockSession(credentials.email);
    await setSecureJson(STORAGE_KEYS.AUTH_SESSION, session);
    return session;
  }

  async signUpWithEmail(credentials: SignupCredentials): Promise<AuthSession> {
    // TODO: Replace the local mock flow with authService.signUpWithEmail(credentials)
    // once Firebase Authentication is connected.
    await new Promise((resolve) => setTimeout(resolve, 800));
    const session = createMockSession(credentials.email);
    session.user.firstName = credentials.firstName;
    session.user.lastName = credentials.lastName;
    await setSecureJson(STORAGE_KEYS.AUTH_SESSION, session);
    return session;
  }

  async signInWithGoogle(): Promise<AuthSession> {
    // TODO: Replace the local mock flow with authService.signInWithGoogle()
    // once Firebase Authentication is connected.
    await new Promise((resolve) => setTimeout(resolve, 800));
    const session = createMockSession('jenz@gmail.com');
    await setSecureJson(STORAGE_KEYS.AUTH_SESSION, session);
    return session;
  }

  async signOut(): Promise<void> {
    // TODO: Replace the local mock flow with authService.signOut()
    // once Firebase Authentication is connected.
    await deleteSecureItem(STORAGE_KEYS.AUTH_SESSION);
  }

  async getCurrentSession(): Promise<AuthSession | null> {
    return getSecureJson<AuthSession>(STORAGE_KEYS.AUTH_SESSION);
  }

  async restoreSession(): Promise<AuthSession | null> {
    // TODO: Replace the local mock flow with authService.restoreSession()
    // once Firebase Authentication is connected.
    return this.getCurrentSession();
  }
}

export const authRepository = new AuthRepository();
