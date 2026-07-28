import type {
  AuthSession,
  LoginCredentials,
  SignupCredentials,
} from '@/types/auth.types';

function createNotConfiguredError(methodName: string): Error {
  return new Error(
    `Firebase Auth is not configured yet. Connect it manually before calling authService.${methodName}.`,
  );
}

export interface IAuthService {
  signInWithEmail(credentials: LoginCredentials): Promise<AuthSession>;
  signUpWithEmail(credentials: SignupCredentials): Promise<AuthSession>;
  signInWithGoogle(): Promise<AuthSession>;
  restoreSession(): Promise<AuthSession | null>;
  signOut(): Promise<void>;
  changePassword(currentPassword: string, newPassword: string): Promise<void>;
}

class AuthService implements IAuthService {
  async signInWithEmail(_credentials: LoginCredentials): Promise<AuthSession> {
    // TODO: Replace this with Firebase Authentication email/password sign-in.
    throw createNotConfiguredError('signInWithEmail');
  }

  async signUpWithEmail(_credentials: SignupCredentials): Promise<AuthSession> {
    // TODO: Replace this with Firebase Authentication email/password sign-up.
    throw createNotConfiguredError('signUpWithEmail');
  }

  async signInWithGoogle(): Promise<AuthSession> {
    // TODO: Replace this with Firebase Authentication Google provider sign-in.
    throw createNotConfiguredError('signInWithGoogle');
  }

  async restoreSession(): Promise<AuthSession | null> {
    // TODO: Replace this with Firebase Authentication session restoration.
    throw createNotConfiguredError('restoreSession');
  }

  async signOut(): Promise<void> {
    // TODO: Replace this with Firebase Authentication signOut().
    throw createNotConfiguredError('signOut');
  }

  async changePassword(
    _currentPassword: string,
    _newPassword: string,
  ): Promise<void> {
    // TODO: Replace this with Firebase Authentication password update logic.
    throw createNotConfiguredError('changePassword');
  }
}

export const authService = new AuthService();
