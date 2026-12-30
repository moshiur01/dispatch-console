import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/** `onDark` is the version for the green bar. */
export const Brand = ({ onDark = false }: { onDark?: boolean }) => {
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: 34,
          height: 34,
          flexShrink: 0,
          borderRadius: 1,
          color: onDark ? 'primary.main' : 'primary.contrastText',
          bgcolor: onDark ? 'primary.contrastText' : 'primary.main',
        }}
      >
        <LocalShippingIcon fontSize="small" />
      </Box>
      <Typography component="span" noWrap sx={{ fontSize: '1.0625rem', fontWeight: 600 }}>
        Dispatch Console
      </Typography>
    </Stack>
  );
};
