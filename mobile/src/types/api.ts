export type ApiErrorResponse = {
  success: false;
  error: {
    code: number;
    message: string;
    details?: unknown;
  };
};
