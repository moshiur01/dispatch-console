import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { LoginForm } from '@/components/auth/login-form';

export default function LoginPage() {
  return (
    <Box
      component="main"
      sx={{ display: 'grid', placeItems: 'center', minHeight: '100dvh', px: 2, py: 4 }}
    >
      <Paper sx={{ width: '100%', maxWidth: 420, p: { xs: 3, sm: 4 } }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', color: 'primary.main', mb: 3 }}
        >
          <LocalShippingIcon />
          <Typography component="span" sx={{ fontWeight: 650 }}>
            Dispatch Console
          </Typography>
        </Stack>
        <Typography variant="h1">Sign in</Typography>
        <Typography color="textSecondary" sx={{ mt: 0.5, mb: 3 }}>
          Assign parcels as an admin, or run your route as a driver.
        </Typography>
        <LoginForm />
      </Paper>
    </Box>
  );
}
