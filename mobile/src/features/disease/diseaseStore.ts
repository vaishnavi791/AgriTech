import { create } from 'zustand';

import type { DiseaseImageUpload, DiseasePrediction } from './diseaseService';

export interface DiseaseDetectionResult {
  imageUri: string;
  prediction: DiseasePrediction;
}

interface DiseaseDetectionState {
  selectedImage: DiseaseImageUpload | null;
  result: DiseaseDetectionResult | null;
  setSelectedImage: (image: DiseaseImageUpload) => void;
  setResult: (result: DiseaseDetectionResult) => void;
  resetResult: () => void;
  reset: () => void;
}

export const useDiseaseDetectionStore = create<DiseaseDetectionState>((set) => ({
  selectedImage: null,
  result: null,
  setSelectedImage: (selectedImage) => set({ selectedImage }),
  setResult: (result) => set({ result }),
  resetResult: () => set({ result: null }),
  reset: () => set({ selectedImage: null, result: null }),
}));
