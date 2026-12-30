import { lazy } from 'react';
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router';
import { GuestOnly } from '@/components/auth/guest-only';
import { RequireRole } from '@/components/auth/require-role';
import { ErrorPage } from '@/components/shared/error-page';
import Layout from './layout';
import LoginPage from './login/page';

const AdminPage = lazy(() => import('./admin/page'));
const WorkspacePage = lazy(() => import('./workspace/page'));

export const routes: RouteObject[] = [
  {
    element: <GuestOnly />,
    errorElement: <ErrorPage />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    element: <RequireRole role="admin" />,
    errorElement: <ErrorPage />,
    children: [{ element: <Layout />, children: [{ path: '/admin', element: <AdminPage /> }] }],
  },
  {
    element: <RequireRole role="user" />,
    errorElement: <ErrorPage />,
    children: [
      { element: <Layout />, children: [{ path: '/workspace', element: <WorkspacePage /> }] },
    ],
  },
  // GuestOnly sends signed-in users from /login to their own page.
  { path: '*', element: <Navigate to="/login" replace /> },
];

export const createRouter = () => createBrowserRouter(routes);
