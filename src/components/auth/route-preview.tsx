import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { StreetMap } from '@/components/shared/street-map';
import { StatusChip } from '@/components/shared/shipment/status-chip';
import type { ShipmentStatus } from '@/interface';

const STOPS: { name: string; status: ShipmentStatus }[] = [
  { name: 'Emily Johnson', status: 'Delivered' },
  { name: 'Michael Williams', status: 'Out for Delivery' },
  { name: 'Sophia Brown', status: 'Unassigned' },
];

/** The picture beside the login form, for wide screens only. */
export const RoutePreview = () => {
  return (
    <Stack
      aria-hidden
      sx={{
        display: { xs: 'none', md: 'flex' },
        position: 'relative',
        justifyContent: 'center',
        gap: 4,
        p: 5,
        color: 'primary.contrastText',
        bgcolor: 'primary.main',
      }}
    >
      <StreetMap />
      <Typography
        sx={{
          position: 'relative',
          fontSize: '1.75rem',
          fontWeight: 600,
          lineHeight: 1.2,
          textWrap: 'balance',
        }}
      >
        Every parcel, from the pool to the doorstep.
      </Typography>
      <Stack spacing={1.5} sx={{ position: 'relative' }}>
        <Box
          sx={{
            position: 'absolute',
            top: 28,
            bottom: 28,
            left: 13,
            borderLeft: '2px dashed rgba(255, 255, 255, 0.5)',
          }}
        />
        {STOPS.map(({ name, status }, index) => (
          <Stack key={name} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                position: 'relative',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                width: 28,
                height: 28,
                borderRadius: '50%',
                typography: 'body2',
                fontWeight: 600,
                color: 'primary.main',
                bgcolor: 'common.white',
              }}
            >
              {index + 1}
            </Box>
            <Paper
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
                p: 1.5,
                border: 0,
              }}
            >
              <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                {name}
              </Typography>
              <StatusChip status={status} />
            </Paper>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
};
