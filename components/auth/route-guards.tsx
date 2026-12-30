import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '@/hooks/use-store';
import type { UserRole } from '@/interface';
import { HOME_BY_ROLE } from '@/lib/roles';
import { selectCurrentUser, selectIsCheckingAuth } from '@/store/auth/auth-selectors';

function CheckingSession() {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '100dvh' }}>
      <CircularProgress aria-label="Checking your session" />
    </Box>
  );
}

export function RequireRole({ role }: { role: UserRole }) {
  const isChecking = useAppSelector(selectIsCheckingAuth);
  const user = useAppSelector(selectCurrentUser);

  if (isChecking) return <CheckingSession />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
  return <Outlet />;
}

export function GuestOnly() {
  const isChecking = useAppSelector(selectIsCheckingAuth);
  const user = useAppSelector(selectCurrentUser);

  if (isChecking) return <CheckingSession />;
  if (user) return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
  return <Outlet />;
}
