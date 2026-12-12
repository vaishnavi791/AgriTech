export const FEATURE_ROUTES = [
  'planting',
  'disease',
  'calculators',
  'schemes',
  'fertilizer',
  'weather',
  'marketplace',
  'assistant',
] as const;

export type FeatureRoute = (typeof FEATURE_ROUTES)[number];

export function isFeatureRoute(value: string): value is FeatureRoute {
  return FEATURE_ROUTES.some((route) => route === value);
}
