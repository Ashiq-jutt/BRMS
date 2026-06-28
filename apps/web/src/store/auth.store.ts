import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthTokens } from '@bricks/types';

type AuthState = {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  setAuth: (user: User, tokens: AuthTokens) => void;
  updateUser: (user: Partial<User>) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      setAuth: (user, tokens) =>
        set({ user, token: tokens.accessToken, refreshToken: tokens.refreshToken }),
      updateUser: (partial) =>
        set((s) => ({ user: s.user ? { ...s.user, ...partial } : null })),
      logout: () => set({ user: null, token: null, refreshToken: null }),
    }),
    { name: 'bricks-auth' },
  ),
);
