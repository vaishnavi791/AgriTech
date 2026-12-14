import { isAxiosError } from 'axios';
import i18n from '@/localization/i18n';

export class ApiError extends Error {
  readonly statusCode?: number;
  readonly details?: unknown;

  constructor(message: string, statusCode?: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

type BackendErrorBody = {
  error?: {
    message?: unknown;
    details?: unknown;
  };
  detail?: unknown;
  message?: unknown;
};

function messageFromUnknown(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    const messages = value
      .map((item) => {
        if (typeof item === 'object' && item !== null && 'msg' in item) {
          return String(item.msg);
        }
        return undefined;
      })
      .filter((message): message is string => Boolean(message));
    return messages.length > 0 ? messages.join(' ') : undefined;
  }
  return undefined;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (!isAxiosError<BackendErrorBody>(error)) {
    return new ApiError(
      error instanceof Error ? error.message : i18n.t('errors.generic'),
    );
  }

  const axiosError = error;
  const response = axiosError.response;
  const body = response?.data;
  const message =
    messageFromUnknown(body?.error?.message) ??
    messageFromUnknown(body?.detail) ??
    messageFromUnknown(body?.message);

  if (response) {
    return new ApiError(
      message ?? `Request failed with status ${response.status}.`,
      response.status,
      body?.error?.details,
    );
  }

  if (axiosError.code === 'ECONNABORTED' || axiosError.code === 'ETIMEDOUT') {
    return new ApiError(i18n.t('errors.timeout'));
  }

  if (axiosError.isAxiosError && axiosError.request) {
    return new ApiError(
      i18n.t('errors.network'),
    );
  }

  return new ApiError(i18n.t('errors.generic'));
}
