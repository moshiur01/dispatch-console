import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LogoutIcon from '@mui/icons-material/Logout';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { toast } from 'sonner';
import { useAppSelector } from '@/hooks/use-store';
import { logout } from '@/lib/auth';
import { selectCurrentUser } from '@/store/auth/auth-selectors';

export function Navbar() {
  const user = useAppSelector(selectCurrentUser);
  if (!user) return null;

  const isAdmin = user.role === 'admin';

  async function handleLogout() {
    try {
      await logout();
      toast.success('Signed out');
    } catch {
      toast.error('Could not sign out. Please try again.');
    }
  }

  return (
    <AppBar position="sticky" color={isAdmin ? 'primary' : 'secondary'}>
      <Toolbar sx={{ gap: 1.5 }}>
        <LocalShippingIcon />
        <Typography
          component="span"
          noWrap
          sx={{ fontWeight: 650, display: { xs: 'none', sm: 'block' } }}
        >
          Dispatch Console
        </Typography>
        <Chip
          label={isAdmin ? 'Dispatch Manager' : 'Delivery Driver'}
          size="small"
          sx={{ bgcolor: 'common.white', color: 'text.primary' }}
        />
        <Typography
          variant="body2"
          noWrap
          sx={{ ml: 'auto', display: { xs: 'none', md: 'block' } }}
        >
          {user.email}
        </Typography>
        <Button
          color="inherit"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ ml: { xs: 'auto', md: 0 }, flexShrink: 0 }}
        >
          Log out
        </Button>
      </Toolbar>
    </AppBar>
  );
}
