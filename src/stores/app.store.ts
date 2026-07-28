import { create } from 'zustand';

import { STORAGE_KEYS } from '@/constants/app.constants';
import { authRepository } from '@/services/auth/auth.repository';
import { userRepository } from '@/services/user/user.repository';
import type {
  AuthSession,
  LoginCredentials,
  SignupCredentials,
  User,
} from '@/types/auth.types';
import type { UpdateProfilePayload } from '@/types/user.types';
import {
  getSecureItem,
  getSecureJson,
  setSecureItem,
  setSecureJson,
} from '@/utils/storage';

interface AuthState {
  session: AuthSession | null;
  isHydrated: boolean;
  isLoading: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  signInWithEmail: (credentials: LoginCredentials) => Promise<void>;
  signUpWithEmail: (credentials: SignupCredentials) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  isHydrated: false,
  isLoading: false,
  error: null,

  hydrate: async () => {
    const session = await authRepository.restoreSession();
    set({ session, isHydrated: true });
  },

  signInWithEmail: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const session = await authRepository.signInWithEmail(credentials);
      set({ session, isLoading: false });
    } catch {
      set({
        isLoading: false,
        error: 'Unable to sign in. Please check your credentials and try again.',
      });
      throw new Error('Sign in failed');
    }
  },

  signUpWithEmail: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const session = await authRepository.signUpWithEmail(credentials);
      set({ session, isLoading: false });
    } catch {
      set({
        isLoading: false,
        error: 'Unable to create your account. Please try again.',
      });
      throw new Error('Sign up failed');
    }
  },

  signInWithGoogle: async () => {
    set({ isLoading: true, error: null });
    try {
      const session = await authRepository.signInWithGoogle();
      set({ session, isLoading: false });
    } catch {
      set({
        isLoading: false,
        error: 'Google sign-in failed. Please try again.',
      });
      throw new Error('Google sign in failed');
    }
  },

  signOut: async () => {
    await authRepository.signOut();
    set({ session: null, error: null });
  },

  updateProfile: async (payload) => {
    const currentSession = get().session;
    if (!currentSession) {
      throw new Error('No active session');
    }

    set({ isLoading: true, error: null });

    try {
      await userRepository.updateProfile(currentSession.user.id, payload);

      const updatedUser: User = {
        ...currentSession.user,
        ...payload,
      };

      const updatedSession: AuthSession = {
        ...currentSession,
        user: updatedUser,
      };

      await setSecureJson(STORAGE_KEYS.AUTH_SESSION, updatedSession);
      set({ session: updatedSession, isLoading: false });
    } catch {
      set({
        isLoading: false,
        error: 'Unable to update your profile. Please try again.',
      });
      throw new Error('Profile update failed');
    }
  },

  clearError: () => set({ error: null }),
}));

interface OnboardingState {
  hasCompletedOnboarding: boolean;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  hasCompletedOnboarding: false,
  isHydrated: false,

  hydrate: async () => {
    const value = await getSecureItem(STORAGE_KEYS.ONBOARDING_COMPLETED);
    set({
      hasCompletedOnboarding: value === 'true',
      isHydrated: true,
    });
  },

  completeOnboarding: async () => {
    await setSecureItem(STORAGE_KEYS.ONBOARDING_COMPLETED, 'true');
    set({ hasCompletedOnboarding: true });
  },
}));

interface PrivacySettings {
  showProfileToRecruiters: boolean;
  showConnectionsPublicly: boolean;
  appearInSearchResults: boolean;
}

interface NotificationSettings {
  newOpportunityMatches: boolean;
  messages: boolean;
  applicationStatusUpdates: boolean;
  weeklyEmailDigest: boolean;
}

interface SecuritySettings {
  twoFactorEnabled: boolean;
  activeSessionLabel: string;
}

interface SettingsState {
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  setPrivacySetting: (key: keyof PrivacySettings, value: boolean) => Promise<void>;
  setNotificationSetting: (
    key: keyof NotificationSettings,
    value: boolean,
  ) => Promise<void>;
  setTwoFactorEnabled: (value: boolean) => Promise<void>;
}

const DEFAULT_SETTINGS = {
  privacy: {
    showProfileToRecruiters: true,
    showConnectionsPublicly: true,
    appearInSearchResults: false,
  },
  notifications: {
    newOpportunityMatches: true,
    messages: true,
    applicationStatusUpdates: false,
    weeklyEmailDigest: true,
  },
  security: {
    twoFactorEnabled: true,
    activeSessionLabel: 'Iphone 17 Pro - Laguna',
  },
};

async function persistSettings(settings: {
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
}) {
  await setSecureJson(STORAGE_KEYS.USER_SETTINGS, settings);
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,
  isHydrated: false,

  hydrate: async () => {
    const stored = await getSecureJson<{
      privacy: PrivacySettings;
      notifications: NotificationSettings;
      security: SecuritySettings;
    }>(STORAGE_KEYS.USER_SETTINGS);

    if (stored) {
      set({ ...stored, isHydrated: true });
      return;
    }

    await persistSettings(DEFAULT_SETTINGS);
    set({ ...DEFAULT_SETTINGS, isHydrated: true });
  },

  setPrivacySetting: async (key, value) => {
    const nextPrivacy = { ...get().privacy, [key]: value };
    const nextState = { ...get(), privacy: nextPrivacy };
    await persistSettings({
      privacy: nextState.privacy,
      notifications: nextState.notifications,
      security: nextState.security,
    });
    set({ privacy: nextPrivacy });
  },

  setNotificationSetting: async (key, value) => {
    const nextNotifications = { ...get().notifications, [key]: value };
    const nextState = { ...get(), notifications: nextNotifications };
    await persistSettings({
      privacy: nextState.privacy,
      notifications: nextState.notifications,
      security: nextState.security,
    });
    set({ notifications: nextNotifications });
  },

  setTwoFactorEnabled: async (value) => {
    const nextSecurity = { ...get().security, twoFactorEnabled: value };
    const nextState = { ...get(), security: nextSecurity };
    await persistSettings({
      privacy: nextState.privacy,
      notifications: nextState.notifications,
      security: nextState.security,
    });
    set({ security: nextSecurity });
  },
}));

interface BookmarksState {
  bookmarkedIds: string[];
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  toggleBookmark: (opportunityId: string) => Promise<void>;
  isBookmarked: (opportunityId: string) => boolean;
}

export const useBookmarksStore = create<BookmarksState>((set, get) => ({
  bookmarkedIds: [],
  isHydrated: false,

  hydrate: async () => {
    const stored =
      (await getSecureJson<string[]>(STORAGE_KEYS.BOOKMARKED_OPPORTUNITIES)) ?? [];
    set({ bookmarkedIds: stored, isHydrated: true });
  },

  toggleBookmark: async (opportunityId) => {
    const exists = get().bookmarkedIds.includes(opportunityId);
    const nextIds = exists
      ? get().bookmarkedIds.filter((id) => id !== opportunityId)
      : [...get().bookmarkedIds, opportunityId];

    await setSecureJson(STORAGE_KEYS.BOOKMARKED_OPPORTUNITIES, nextIds);
    set({ bookmarkedIds: nextIds });
  },

  isBookmarked: (opportunityId) => get().bookmarkedIds.includes(opportunityId),
}));
