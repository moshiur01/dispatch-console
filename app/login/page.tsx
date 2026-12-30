import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { TINT } from '@/lib/theme';
import { LoginForm } from '@/components/auth/login-form';
import { RoutePreview } from '@/components/auth/route-preview';
import { Brand } from '@/components/shared/brand';

const LoginPage = () => {
  return (
    <Box
      component="main"
      sx={{
        display: 'grid',
        placeItems: 'center',
        minHeight: '100dvh',
        px: 2,
        py: 4,
        bgcolor: TINT.column,
      }}
    >
      <Paper
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          width: '100%',
          maxWidth: { xs: 420, md: 940 },
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: { xs: 3, sm: 5 } }}>
          <Box sx={{ mb: 3 }}>
            <Brand />
          </Box>
          <Typography variant="h1">Sign in</Typography>
          <Typography color="textSecondary" sx={{ mt: 0.5, mb: 3 }}>
            Assign parcels as an admin, or run your route as a driver.
          </Typography>
          <LoginForm />
        </Box>
        <RoutePreview />
      </Paper>
    </Box>
  );
};

export default LoginPage;
