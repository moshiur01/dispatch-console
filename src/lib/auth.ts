import { FirebaseError } from 'firebase/app';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import type { AuthUser } from '@/interface';
import { auth } from './firebase';
import { getRole } from './roles';

export const isAuthConfigured = auth !== null;

const DEFAULT_MESSAGE = 'Sign in failed. Please try again.';

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/user-not-found': 'Email or password is incorrect.',
  'auth/wrong-password': 'Email or password is incorrect.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
};

const toAuthUser = (user: User | null): AuthUser | null => {
  const role = getRole(user?.email ?? null);
  return user?.email && role ? { uid: user.uid, email: user.email, role } : null;
};

/** Throws an Error whose message can be shown to the user. */
export const login = async (email: string, password: string) => {
  if (!auth) throw new Error('Firebase is not configured.');

  let user: User;
  try {
    ({ user } = await signInWithEmailAndPassword(auth, email, password));
  } catch (error) {
    const code = error instanceof FirebaseError ? error.code : '';
    throw new Error(MESSAGES[code] ?? DEFAULT_MESSAGE);
  }

  if (!toAuthUser(user)) {
    await signOut(auth);
    throw new Error('This account does not have access to the console.');
  }
};

export const logout = async () => {
  if (auth) await signOut(auth);
};

/** Calls back once with the restored session, then on every login and logout. */
export const watchAuth = (onChange: (user: AuthUser | null) => void) => {
  if (!auth) {
    onChange(null);
    return;
  }
  onAuthStateChanged(auth, (user) => onChange(toAuthUser(user)));
};
