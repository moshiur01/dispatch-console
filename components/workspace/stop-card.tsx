import { memo, useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DragHandle } from '@/components/shared/drag-handle';
import { ManifestTable } from '@/components/shared/shipment/manifest-table';
import { PriorityChip } from '@/components/shared/shipment/priority-chip';
import { StatusChip } from '@/components/shared/shipment/status-chip';
import { TruncatedText } from '@/components/shared/truncated-text';
import type { Shipment, ShipmentStatus } from '@/interface';
import { formatAddress, formatCurrency, formatItemCount, formatName } from '@/lib/format';

interface StopCardProps {
  shipment: Shipment;
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
}

export const StopCard = memo(function StopCard({ shipment, onStatusChange }: StopCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { trackingId, recipient, status, priority, routeOrder, driverNote } = shipment;
  const isDelivered = status === 'Delivered';
  const {
    setNodeRef,
    setActivatorNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: trackingId, disabled: { draggable: isDelivered } });

  return (
    <Paper
      component="li"
      ref={setNodeRef}
      {...listeners}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      sx={{
        position: 'relative',
        zIndex: isDragging ? 1 : 0,
        boxShadow: isDragging ? 6 : 0,
        cursor: isDelivered ? 'default' : isDragging ? 'grabbing' : 'grab',
        listStyle: 'none',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={1.5}
        sx={{ p: 1.5, alignItems: { md: 'center' } }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flex: 1, minWidth: 0 }}>
          <DragHandle
            label={`Move ${trackingId}`}
            activatorRef={setActivatorNodeRef}
            attributes={attributes}
            disabled={isDelivered}
          />
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
              width: 28,
              height: 28,
              borderRadius: '50%',
              typography: 'body2',
              fontWeight: 650,
              color: 'common.white',
              bgcolor: status === 'Out for Delivery' ? 'secondary.main' : 'text.secondary',
            }}
          >
            {routeOrder}
          </Box>
          <Box sx={{ minWidth: 0, flex: 1, pl: 0.5 }}>
            <Stack direction="row" sx={{ flexWrap: 'wrap', columnGap: 1, rowGap: 0.5 }}>
              <Typography sx={{ fontWeight: 600 }}>{formatName(recipient)}</Typography>
              <PriorityChip priority={priority} />
              <StatusChip status={status} />
            </Stack>
            <TruncatedText color="textSecondary">{formatAddress(recipient.address)}</TruncatedText>
            <Typography variant="body2" color="textSecondary">
              {trackingId} ·{' '}
              <Link href={`tel:${recipient.phone.replace(/[^+\d]/g, '')}`} color="inherit">
                {recipient.phone}
              </Link>
            </Typography>
            {driverNote && (
              <Typography variant="body2" color="error" sx={{ overflowWrap: 'anywhere' }}>
                {driverNote}
              </Typography>
            )}
          </Box>
        </Stack>

        <Stack
          direction="row"
          sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center', justifyContent: 'flex-end' }}
        >
          <Typography
            sx={{ fontWeight: 650, fontVariantNumeric: 'tabular-nums', mr: { xs: 'auto', md: 1 } }}
          >
            {formatCurrency(shipment.codAmount)}
          </Typography>
          <Button
            color="inherit"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            endIcon={
              <KeyboardArrowDownIcon
                sx={{
                  transition: 'transform 150ms',
                  transform: isOpen ? 'rotate(180deg)' : 'none',
                }}
              />
            }
          >
            {formatItemCount(shipment.items.length)}
          </Button>
          {status === 'Out for Delivery' ? (
            <>
              <Button
                variant="outlined"
                color="error"
                onClick={() => onStatusChange(trackingId, 'Failed')}
              >
                Failed
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={() => onStatusChange(trackingId, 'Delivered')}
              >
                Delivered
              </Button>
            </>
          ) : (
            <Button
              variant="outlined"
              onClick={() => onStatusChange(trackingId, 'Out for Delivery')}
            >
              {isDelivered ? 'Undo' : 'Try again'}
            </Button>
          )}
        </Stack>
      </Stack>

      <Collapse in={isOpen} unmountOnExit>
        <Box sx={{ px: { xs: 1, sm: 3 }, pb: 2 }}>
          <ManifestTable shipment={shipment} />
        </Box>
      </Collapse>
    </Paper>
  );
});
