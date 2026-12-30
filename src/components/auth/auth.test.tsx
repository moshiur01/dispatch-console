import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { routes } from '@/app/router';
import type { AuthUser } from '@/interface';
import { login } from '@/lib/auth';
import { getRole } from '@/lib/roles';
import { createStore } from '@/store';
import { authChanged } from '@/store/auth/auth-slice';

vi.mock('@/lib/auth', () => ({ isAuthConfigured: true, login: vi.fn(), logout: vi.fn() }));

const admin: AuthUser = { uid: 'a', email: 'admin@dispatch.demo', role: 'admin' };
const driver: AuthUser = { uid: 'd', email: 'driver@dispatch.demo', role: 'user' };

/** Leave user out to simulate a session that is still being checked. */
const open = (path: string, user?: AuthUser | null) => {
  const store = createStore();
  if (user !== undefined) store.dispatch(authChanged(user));
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  );
  return { store, path: () => router.state.location.pathname };
};

beforeEach(() => {
  // Shipments are not part of these tests, so they stay in the loading state.
  vi.stubGlobal('fetch', () => new Promise(() => {}));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.mocked(login).mockReset();
});

describe('route guards', () => {
  it.each([
    ['visitor', null, '/admin', '/login'],
    ['visitor', null, '/workspace', '/login'],
    ['visitor', null, '/unknown', '/login'],
    ['driver', driver, '/admin', '/workspace'],
    ['driver', driver, '/login', '/workspace'],
    ['driver', driver, '/workspace', '/workspace'],
    ['admin', admin, '/workspace', '/admin'],
    ['admin', admin, '/login', '/admin'],
    ['admin', admin, '/unknown', '/admin'],
    ['admin', admin, '/admin', '/admin'],
  ])('%s (%o) opening %s lands on %s', async (_name, user, from, to) => {
    const page = open(from, user);
    await vi.waitFor(() => expect(page.path()).toBe(to));
  });

  it('waits for Firebase before redirecting, so a refresh keeps the page', () => {
    const page = open('/admin');
    expect(page.path()).toBe('/admin');
    expect(screen.getByLabelText('Checking your session')).toBeTruthy();
  });

  it('leaves the page on logout', async () => {
    const page = open('/admin', admin);
    page.store.dispatch(authChanged(null));
    await vi.waitFor(() => expect(page.path()).toBe('/login'));
  });
});

describe('login form', () => {
  it('shows field errors and does not call Firebase', () => {
    open('/login', null);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText(/valid email/)).toBeTruthy();
    expect(screen.getByText('Enter your password')).toBeTruthy();
    expect(login).not.toHaveBeenCalled();
  });

  it('shows the error when the credentials are wrong', async () => {
    vi.mocked(login).mockRejectedValue(new Error('Email or password is incorrect.'));
    open('/login', null);
    fireEvent.click(screen.getByRole('button', { name: 'Driver' }));
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByText('Email or password is incorrect.')).toBeTruthy();
    expect(login).toHaveBeenCalledWith('driver@dispatch.demo', 'secret');
  });
});

it('gives unknown accounts no role', () => {
  expect(getRole('Admin@dispatch.demo')).toBe('admin');
  expect(getRole('someone@else.com')).toBeNull();
  expect(getRole(null)).toBeNull();
});
