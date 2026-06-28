export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  organizationName?: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthResponse = {
  user: import('./user').User;
  tokens: AuthTokens;
};

export type RefreshTokenRequest = {
  refreshToken: string;
};
