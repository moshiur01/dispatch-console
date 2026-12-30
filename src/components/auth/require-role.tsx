import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '@/hooks/use-store';
import type { UserRole } from '@/interface';
import { HOME_BY_ROLE } from '@/lib/roles';
import { selectCurrentUser, selectIsCheckingAuth } from '@/store/auth/auth-selectors';
import { CheckingSession } from './checking-session';

export const RequireRole = ({ role }: { role: UserRole }) => {
  const isChecking = useAppSelector(selectIsCheckingAuth);
  const user = useAppSelector(selectCurrentUser);

  if (isChecking) return <CheckingSession />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
  return <Outlet />;
};
