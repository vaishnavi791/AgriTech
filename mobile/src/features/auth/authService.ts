import { apiClient } from '@/services/apiClient';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  UserMeResponse,
} from '@/types/auth';

export const authService = {
  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<RegisterResponse>(
      '/auth/register',
      payload,
    );
    return response.data;
  },

  async login(payload: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      '/auth/login',
      payload,
    );
    return response.data;
  },

  async getCurrentUser(): Promise<UserMeResponse> {
    const response = await apiClient.get<AuthUser>('/auth/me');
    return response.data;
  },
};
