import type { RootState } from '@/store';

export const selectIsCheckingAuth = (state: RootState) => state.auth.isChecking;
export const selectCurrentUser = (state: RootState) => state.auth.user;
