import { ApiError } from '@/services/api/errors';
import { apiClient } from '@/services/api/client';
import i18n from '@/localization/i18n';

export type CapturedImageFormat = 'jpg' | 'png' | 'webp';

export interface DiseaseImageUpload {
  uri: string;
  fileName: string;
  format: CapturedImageFormat;
}

export interface DiseasePrediction {
  success: true;
  predicted_class_index: number;
  prediction: string;
  confidence: number;
  message: string;
}

export function getDiseaseImageFormat(
  mimeType?: string | null,
  fileName?: string | null,
): CapturedImageFormat | null {
  const normalizedMimeType = mimeType?.toLowerCase().split(';', 1)[0].trim();
  if (normalizedMimeType) {
    if (normalizedMimeType === 'image/jpeg' || normalizedMimeType === 'image/jpg') {
      return 'jpg';
    }
    if (normalizedMimeType === 'image/png') return 'png';
    if (normalizedMimeType === 'image/webp') return 'webp';
    return null;
  }

  const extension = fileName?.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1];
  if (extension === 'jpg' || extension === 'jpeg') return 'jpg';
  if (extension === 'png') return 'png';
  if (extension === 'webp') return 'webp';
  return null;
}

function isDiseasePrediction(value: unknown): value is DiseasePrediction {
  if (typeof value !== 'object' || value === null) return false;
  const response = value as Record<string, unknown>;

  return (
    response.success === true &&
    typeof response.predicted_class_index === 'number' &&
    Number.isInteger(response.predicted_class_index) &&
    response.predicted_class_index >= 0 &&
    response.predicted_class_index < 38 &&
    typeof response.prediction === 'string' &&
    response.prediction.trim().length > 0 &&
    typeof response.confidence === 'number' &&
    Number.isFinite(response.confidence) &&
    response.confidence >= 0 &&
    response.confidence <= 1 &&
    typeof response.message === 'string'
  );
}

export async function analyzeDiseaseImage(
  image: DiseaseImageUpload,
): Promise<DiseasePrediction> {
  if (!image.uri.trim()) {
    throw new ApiError(i18n.t('disease.unexpectedResponse'));
  }

  const mimeType =
    image.format === 'png'
      ? 'image/png'
      : image.format === 'webp'
        ? 'image/webp'
        : 'image/jpeg';
  const formData = new FormData();
  // React Native FormData accepts URI parts; the app's DOM typings only expose Blob.
  formData.append('file', {
    uri: image.uri,
    name: image.fileName,
    type: mimeType,
  } as unknown as Blob);

  const response = await apiClient.post<unknown>('/disease/predict', formData, {
    // Let React Native set the multipart boundary for the FormData body.
    headers: { 'Content-Type': null },
    timeout: 60_000,
  });

  if (!isDiseasePrediction(response.data)) {
    throw new ApiError(i18n.t('disease.unexpectedResponse'));
  }

  return response.data;
}

export function getDiseaseRequestError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.statusCode === 400) return i18n.t('disease.invalidImage');
    if (error.statusCode === 503) return i18n.t('disease.modelUnavailable');
    return error.message || i18n.t('errors.generic');
  }

  return i18n.t('errors.generic');
}
