/**
 * Creates the two demo users in your Firebase project and saves the driver's UID in .env.
 * Safe to run again: existing users are only looked up.
 */
import { readFile, writeFile } from 'node:fs/promises';

const { VITE_FIREBASE_API_KEY, VITE_DEMO_ADMIN_PASSWORD, VITE_DEMO_DRIVER_PASSWORD } = process.env;

if (!VITE_FIREBASE_API_KEY || !VITE_DEMO_ADMIN_PASSWORD || !VITE_DEMO_DRIVER_PASSWORD) {
  throw new Error('Fill in the Firebase API key and both demo passwords in .env first.');
}

const callFirebase = async (action: string, email: string, password: string) => {
  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${VITE_FIREBASE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  return (await response.json()) as { localId?: string; error?: { message: string } };
};

/** Returns the user's UID. */
const ensureUser = async (email: string, password: string): Promise<string> => {
  let result = await callFirebase('signUp', email, password);
  if (result.error?.message === 'EMAIL_EXISTS') {
    result = await callFirebase('signInWithPassword', email, password);
  }
  if (!result.localId) throw new Error(`${email}: ${result.error?.message ?? 'unknown error'}`);
  console.log(`Ready: ${email}`);
  return result.localId;
};

await ensureUser('admin@dispatch.demo', VITE_DEMO_ADMIN_PASSWORD);
const driverUid = await ensureUser('driver@dispatch.demo', VITE_DEMO_DRIVER_PASSWORD);

const env = await readFile('.env', 'utf8');
await writeFile('.env', env.replace(/^VITE_DRIVER_UID=.*$/m, `VITE_DRIVER_UID=${driverUid}`));
console.log('Saved VITE_DRIVER_UID in .env');
