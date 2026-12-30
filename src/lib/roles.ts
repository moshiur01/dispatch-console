import { DEMO_ACCOUNTS } from '@/data/demo-accounts';
import type { UserRole } from '@/interface';

export const HOME_BY_ROLE: Record<UserRole, string> = {
  admin: '/admin',
  user: '/workspace',
};

/** Returns null for a Firebase account that has no role in this app. */
export const getRole = (email: string | null): UserRole | null => {
  const account = DEMO_ACCOUNTS.find(({ email: known }) => known === email?.toLowerCase());
  return account?.role ?? null;
};

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Dispatch Manager',
  user: 'Delivery Driver',
};
