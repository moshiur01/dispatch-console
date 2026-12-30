import LogoutIcon from '@mui/icons-material/Logout';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { toast } from 'sonner';
import { Brand } from '@/components/shared/brand';
import type { AuthUser } from '@/interface';
import { logout } from '@/lib/auth';
import { formatToday } from '@/lib/format';
import { ROLE_LABELS } from '@/lib/roles';
import { TOP_BAR_HEIGHT } from '@/lib/theme';

export const Navbar = ({ user }: { user: AuthUser }) => {
  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Signed out');
    } catch {
      toast.error('Could not sign out. Please try again.');
    }
  };

  return (
    <AppBar position="sticky" color="primary" sx={{ zIndex: 'appBar' }}>
      <Toolbar sx={{ gap: 2, height: { sm: TOP_BAR_HEIGHT } }}>
        <Brand onDark />
        <Chip
          label={ROLE_LABELS[user.role]}
          size="small"
          sx={{
            display: { xs: 'none', sm: 'flex' },
            color: 'inherit',
            bgcolor: 'primary.dark',
            fontWeight: 500,
          }}
        />
        <Typography
          variant="body2"
          noWrap
          sx={{ ml: 'auto', display: { xs: 'none', md: 'block' } }}
        >
          {formatToday()}
        </Typography>
        <Button
          variant="outlined"
          color="inherit"
          size="small"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ ml: { xs: 'auto', md: 0 }, flexShrink: 0 }}
        >
          Log out
        </Button>
      </Toolbar>
    </AppBar>
  );
};
