import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '@/hooks/use-store';
import { HOME_BY_ROLE } from '@/lib/roles';
import { selectCurrentUser, selectIsCheckingAuth } from '@/store/auth/auth-selectors';
import { CheckingSession } from './checking-session';

export const GuestOnly = () => {
  const isChecking = useAppSelector(selectIsCheckingAuth);
  const user = useAppSelector(selectCurrentUser);

  if (isChecking) return <CheckingSession />;
  if (user) return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
  return <Outlet />;
};
