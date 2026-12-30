import { initializeApp } from 'firebase/app';
import { browserSessionPersistence, initializeAuth, type Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

/**
 * Null until the .env file is filled in.
 * Session persistence keeps the login per tab: it survives a refresh, and lets the admin
 * and the driver be signed in side by side in two tabs.
 */
export const auth: Auth | null = firebaseConfig.apiKey
  ? initializeAuth(initializeApp(firebaseConfig), { persistence: browserSessionPersistence })
  : null;
