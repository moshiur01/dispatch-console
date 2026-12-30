import { useEffect, useRef } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { StreetMap } from '@/components/shared/street-map';
import { useAppSelector } from '@/hooks/use-store';
import { formatAddress, formatName } from '@/lib/format';
import { selectDriverRoute, selectNextStop } from '@/store/shipments/shipments-selectors';

/** The route as a road. The truck stands at the next stop. */
export const RouteMap = ({ driverId }: { driverId: string }) => {
  const route = useAppSelector((state) => selectDriverRoute(state, driverId));
  const nextStop = useAppSelector((state) => selectNextStop(state, driverId));
  const roadRef = useRef<HTMLDivElement>(null);
  const nextIndex = route.findIndex(({ trackingId }) => trackingId === nextStop?.trackingId);

  // A long route scrolls sideways, so bring the truck into view when it moves on.
  useEffect(() => {
    const road = roadRef.current;
    const stop = road?.children[nextIndex] as HTMLElement | undefined;
    if (road && stop) {
      road.scrollLeft = stop.offsetLeft - (road.clientWidth - stop.offsetWidth) / 2;
    }
  }, [nextIndex]);

  if (route.length === 0) return null;

  return (
    <Paper
      component="section"
      aria-label="Next stop"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        border: 0,
        color: 'primary.contrastText',
        bgcolor: 'primary.main',
      }}
    >
      <StreetMap />
      <Box sx={{ position: 'relative', p: { xs: 2, sm: 3 }, pb: 1 }}>
        <Typography variant="body2">{nextStop ? 'Next stop' : 'Route finished'}</Typography>
        <Typography sx={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3 }}>
          {nextStop ? formatName(nextStop.recipient) : 'No stops left to deliver'}
        </Typography>
        {nextStop && <Typography>{formatAddress(nextStop.recipient.address)}</Typography>}
      </Box>

      {/* The list below has the same stops with their details, so this picture is not read out. */}
      <Box
        ref={roadRef}
        aria-hidden
        tabIndex={-1}
        sx={{
          position: 'relative',
          display: 'flex',
          overflowX: 'auto',
          scrollbarWidth: 'thin',
          px: { xs: 0, sm: 1 },
          pt: 1,
          pb: 2.5,
        }}
      >
        {route.map(({ trackingId, recipient, status, routeOrder }, index) => {
          const isNext = index === nextIndex;
          const isDone = status === 'Delivered';
          return (
            <Box
              key={trackingId}
              sx={{
                position: 'relative',
                flex: '1 0 96px',
                minWidth: 0,
                display: 'grid',
                justifyItems: 'center',
                alignContent: 'start',
                gap: 0.5,
                // The road from this stop to the one after it.
                '&::after': {
                  content: index === route.length - 1 ? 'none' : '""',
                  position: 'absolute',
                  top: 20,
                  left: 'calc(50% + 24px)',
                  right: 'calc(-50% + 24px)',
                  borderTop: isDone ? '3px solid' : '3px dashed',
                  opacity: isDone ? 1 : 0.6,
                },
              }}
            >
              <Box
                sx={{
                  display: 'grid',
                  placeItems: 'center',
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  fontWeight: 600,
                  border: '2px solid',
                  borderColor: 'primary.contrastText',
                  color: isNext || isDone ? 'primary.main' : 'inherit',
                  bgcolor: isNext || isDone ? 'primary.contrastText' : 'primary.dark',
                }}
              >
                {isNext && <LocalShippingIcon />}
                {isDone && <CheckIcon />}
                {status === 'Failed' && <CloseIcon />}
                {status === 'Out for Delivery' && !isNext && routeOrder}
              </Box>
              <Typography variant="body2" noWrap sx={{ maxWidth: '100%', px: 0.5 }}>
                {recipient.firstName}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
};
