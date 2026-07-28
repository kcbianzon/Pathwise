import type {
  AuthProvider,
  AuthSession,
  LoginCredentials,
  SignupCredentials,
} from '@/types/auth.types';

export interface IAuthRepository {
  signInWithEmail(credentials: LoginCredentials): Promise<AuthSession>;
  signUpWithEmail(credentials: SignupCredentials): Promise<AuthSession>;
  signInWithGoogle(): Promise<AuthSession>;
  signOut(): Promise<void>;
  getCurrentSession(): Promise<AuthSession | null>;
  restoreSession(): Promise<AuthSession | null>;
}

export interface AuthServiceError {
  code: string;
  message: string;
}

export type AuthResult<T> =
  | { success: true; data: T }
  | { success: false; error: AuthServiceError };

export interface SocialAuthPayload {
  provider: AuthProvider;
}
