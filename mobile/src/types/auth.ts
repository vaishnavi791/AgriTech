export type AuthUser = {
  id: string;
  email: string;
  full_name: string | null;
};

export type RegisterRequest = {
  email: string;
  password: string;
  full_name?: string | null;
};

export type RegisterResponse = {
  status: string;
  message: string;
  user: AuthUser;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: 'bearer';
  user: AuthUser;
};

export type UserMeResponse = AuthUser;
