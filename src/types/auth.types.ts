export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  degree?: string;
  school?: string;
  bio?: string;
  skills?: string[];
  certifications?: Array<{
    id: string;
    title: string;
    issuer: string;
    issuedAt: string;
  }>;
  achievements?: Array<{
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    iconColor: string;
    backgroundColor: string;
  }>;
  stats?: {
    projects: number;
    connections: number;
    certificates: number;
    awards: number;
  };
}

export interface AuthSession {
  user: User;
  accessToken: string;
}

export type AuthProvider = 'email' | 'google';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
