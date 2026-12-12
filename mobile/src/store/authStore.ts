import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import { STORAGE_KEYS } from '@/constants/storage';
import { ApiError, toApiError } from '@/services/api/errors';
import {
  getCurrentUser,
  loginUser,
  registerUser,
  type AuthUser,
  type RegisterRequest,
} from '@/services/auth/authService';

export type AuthStatus = 'checking' | 'authenticated' | 'unauthenticated' | 'error';

interface AuthState {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
  isBusy: boolean;
  errorMessage: string | null;
  restoreSession: () => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  register: (payload: RegisterRequest) => Promise<boolean>;
  retrySession: () => Promise<void>;
  logout: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  status: 'checking',
  token: null,
  user: null,
  isBusy: false,
  errorMessage: null,
  restoreSession: async () => {
    set({ status: 'checking', errorMessage: null });
    let token: string | null;
    try {
      token = await SecureStore.getItemAsync(STORAGE_KEYS.authToken);
    } catch (error) {
      set({
        status: 'error',
        errorMessage:
          error instanceof Error ? error.message : 'Secure storage could not be accessed.',
      });
      return;
    }

    if (!token) {
      set({ status: 'unauthenticated', token: null, user: null, errorMessage: null });
      return;
    }

    set({ token });
    try {
      const user = await getCurrentUser();
      set({ status: 'authenticated', user, errorMessage: null });
    } catch (error) {
      const apiError = toApiError(error);
      if (apiError.statusCode === 401) {
        try {
          await SecureStore.deleteItemAsync(STORAGE_KEYS.authToken);
          set({
            status: 'unauthenticated',
            token: null,
            user: null,
            errorMessage: null,
          });
        } catch {
          set({
            status: 'error',
            errorMessage: 'The expired session could not be cleared from secure storage.',
          });
        }
        return;
      }

      set({ status: 'error', user: null, errorMessage: apiError.message });
    }
  },
  login: async (email, password) => {
    set({ isBusy: true, errorMessage: null });
    try {
      const response = await loginUser(email.trim(), password);
      await SecureStore.setItemAsync(STORAGE_KEYS.authToken, response.access_token);
      set({
        status: 'authenticated',
        token: response.access_token,
        user: response.user,
        isBusy: false,
        errorMessage: null,
      });
      return true;
    } catch (error) {
      const apiError = toApiError(error);
      set({
        status: 'unauthenticated',
        isBusy: false,
        errorMessage: apiError.message,
      });
      return false;
    }
  },
  register: async (payload) => {
    set({ isBusy: true, errorMessage: null });
    try {
      await registerUser({ ...payload, email: payload.email.trim() });
      set({ isBusy: false, errorMessage: null });
      return true;
    } catch (error) {
      const apiError = toApiError(error);
      set({ isBusy: false, errorMessage: apiError.message });
      return false;
    }
  },
  retrySession: async () => {
    await get().restoreSession();
  },
  logout: async () => {
    set({ isBusy: true, errorMessage: null });
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.authToken);
      set({
        status: 'unauthenticated',
        token: null,
        user: null,
        isBusy: false,
        errorMessage: null,
      });
      return true;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'The saved session could not be cleared from secure storage.';
      set({ isBusy: false, errorMessage: message });
      return false;
    }
  },
}));
