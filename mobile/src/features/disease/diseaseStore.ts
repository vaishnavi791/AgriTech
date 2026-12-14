import { create } from 'zustand';

import type { DiseasePrediction } from './diseaseService';

export interface DiseaseDetectionResult {
  imageUri: string;
  prediction: DiseasePrediction;
}

interface DiseaseDetectionState {
  result: DiseaseDetectionResult | null;
  setResult: (result: DiseaseDetectionResult) => void;
  reset: () => void;
}

export const useDiseaseDetectionStore = create<DiseaseDetectionState>((set) => ({
  result: null,
  setResult: (result) => set({ result }),
  reset: () => set({ result: null }),
}));
