import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

import { STORAGE_KEYS } from '@/constants/storage';
import i18n from '@/localization/i18n';
import { ApiError, toApiError } from './errors';

const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

export const apiClient = axios.create({
  baseURL,
  timeout: 15_000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use(async (config) => {
  if (!baseURL) {
    throw new ApiError(i18n.t('errors.apiNotConfigured'));
  }

  try {
    const token = await SecureStore.getItemAsync(STORAGE_KEYS.authToken);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    throw new ApiError(i18n.t('errors.secureStorage'));
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);
