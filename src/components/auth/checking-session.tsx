import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

export const CheckingSession = () => {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '100dvh' }}>
      <CircularProgress aria-label="Checking your session" />
    </Box>
  );
};
