import { create } from 'zustand';

import { STORAGE_KEYS } from '@/constants/storage';
import { authService } from '@/features/auth/authService';
import { secureStorage } from '@/services/secureStorage';
import { sessionEvents } from '@/services/sessionEvents';
import type { AuthUser } from '@/types/auth';
import { getApiErrorMessage } from '@/utils/apiError';

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  isLoading: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    fullName: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isHydrated: false,
  isLoading: false,
  error: null,

  hydrate: async () => {
    set({ isLoading: true });

    sessionEvents.subscribe(() => {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: null,
      });
    });

    try {
      const token = await secureStorage.get(STORAGE_KEYS.AUTH_TOKEN);
      if (!token) {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isHydrated: true,
          isLoading: false,
        });
        return;
      }

      const user = await authService.getCurrentUser();
      set({
        user,
        token,
        isAuthenticated: true,
        isHydrated: true,
        isLoading: false,
      });
    } catch (error) {
      await secureStorage.remove(STORAGE_KEYS.AUTH_TOKEN);
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isHydrated: true,
        isLoading: false,
        error: getApiErrorMessage(error, 'Unable to restore your session.'),
      });
    }

  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login({ email, password });
      await secureStorage.set(
        STORAGE_KEYS.AUTH_TOKEN,
        response.access_token,
      );
      set({
        user: response.user,
        token: response.access_token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: getApiErrorMessage(error, 'Unable to sign in.'),
      });
      throw error;
    }
  },

  register: async (email, password, fullName) => {
    set({ isLoading: true, error: null });
    try {
      await authService.register({
        email,
        password,
        full_name: fullName || null,
      });
      await get().login(email, password);
    } catch (error) {
      set({
        isLoading: false,
        error: getApiErrorMessage(error, 'Unable to create your account.'),
      });
      throw error;
    }
  },

  logout: async () => {
    await secureStorage.remove(STORAGE_KEYS.AUTH_TOKEN);
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));
