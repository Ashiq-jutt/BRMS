import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User, AuthTokens } from '@bricks/types';

type AuthState = {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
};

const initialState: AuthState = { user: null, token: null, refreshToken: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<{ user: User; tokens: AuthTokens }>) {
      state.user = action.payload.user;
      state.token = action.payload.tokens.accessToken;
      state.refreshToken = action.payload.tokens.refreshToken;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
