// src/utils/constants.js
import districts from '../data/districts.json';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const STORAGE_KEYS = {
  TOKEN: 'agritech_token',
  USER: 'agritech_user',
};

export const SEASONS = ['Kharif', 'Rabi'];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
  },
  DISEASE: {
    PREDICT: '/disease/predict',
  },
  CHATBOT: {
    CHAT: '/chatbot/chat',
  },
  PREDICTIONS: {
    HISTORY: '/predictions/history',
  },
  SOIL: {
    MODEL_INPUTS: '/soil/model-inputs',
    MODEL_INPUTS_BY_DISTRICT: '/soil/model-inputs-by-district',
  },
  APY: {
    CANDIDATES: '/apy/candidates',
  },
};

export const UP_DISTRICTS = districts;

export const SOIL_TYPES = [
  'Alluvial Soil',
  'Black Soil (Regur)',
  'Red & Yellow Soil',
  'Laterite Soil',
  'Arid / Desert Soil',
  'Saline & Alkaline Soil',
  'Peaty & Organic Soil',
  'Loamy Soil',
  'Sandy Loam',
  'Clayey Soil',
];

export const STATES_LIST = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Gujarat',
  'Haryana',
  'Karnataka',
  'Madhya Pradesh',
  'Maharashtra',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];

export const COMMODITIES_LIST = [
  'Wheat',
  'Rice / Paddy',
  'Maize',
  'Cotton',
  'Soybean',
  'Sugarcane',
  'Potato',
  'Onion',
  'Tomato',
  'Mustard',
  'Gram / Chickpea',
  'Tur / Pigeon Pea',
];

export const PRIORITY_FEATURES = [
  {
    id: 'disease',
    title: 'Disease Detection',
    description: 'Upload photos of plant leaves for AI-powered disease identification and treatment remedies.',
    path: '/disease-detection',
    icon: 'ScanLine',
    color: 'bg-harvest-50 text-harvest-600 border-harvest-100',
  },
];
