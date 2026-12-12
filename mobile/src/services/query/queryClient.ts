import { QueryClient } from '@tanstack/react-query';

import { ApiError } from '@/services/api/errors';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.statusCode === 401) && failureCount < 1,
    },
  },
});
