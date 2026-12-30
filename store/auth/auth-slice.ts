import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from '@/interface';

export interface AuthState {
  /** True until Firebase has reported whether a session exists. */
  isChecking: boolean;
  user: AuthUser | null;
}

const initialState: AuthState = { isChecking: true, user: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authChanged: (_state, action: PayloadAction<AuthUser | null>) => ({
      isChecking: false,
      user: action.payload,
    }),
  },
});

export const { authChanged } = authSlice.actions;
export default authSlice.reducer;
