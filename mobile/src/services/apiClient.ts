import axios from 'axios';

import { STORAGE_KEYS } from '@/constants/storage';
import { secureStorage } from '@/services/secureStorage';
import { sessionEvents } from '@/services/sessionEvents';

const DEFAULT_ANDROID_EMULATOR_URL = 'http://10.0.2.2:8000/api';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL?.trim() || DEFAULT_ANDROID_EMULATOR_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30_000,
  headers: {
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await secureStorage.get(STORAGE_KEYS.AUTH_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const requestPath = error.config?.url?.split('?')[0] ?? '';
    const isLoginRequest = requestPath.includes('/auth/login');

    if (error.response?.status === 401 && !isLoginRequest) {
      await secureStorage.remove(STORAGE_KEYS.AUTH_TOKEN);
      sessionEvents.emitExpired();
    }

    return Promise.reject(error);
  },
);
