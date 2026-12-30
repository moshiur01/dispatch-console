import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { DragHandle } from '@/components/shared/drag-handle';
import { StatusChip } from '@/components/shared/shipment/status-chip';
import type { Shipment } from '@/interface';
import { BoardCard } from './board-card';

interface QueueCardProps {
  shipment: Shipment;
  onUnassign: (trackingId: string) => void;
}

export const QueueCard = memo(function QueueCard({ shipment, onUnassign }: QueueCardProps) {
  const { trackingId, routeOrder, status } = shipment;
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
    <BoardCard
      ref={setNodeRef}
      shipment={shipment}
      {...listeners}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      sx={{ opacity: isDragging ? 0.4 : 1, cursor: isDelivered ? 'default' : 'grab' }}
      chip={<StatusChip status={status} />}
      handle={
        <>
          <DragHandle
            label={`Move ${trackingId}`}
            activatorRef={setActivatorNodeRef}
            attributes={attributes}
            disabled={isDelivered}
          />
          <Box
            component="span"
            sx={{ typography: 'body2', color: 'text.secondary', minWidth: 16, textAlign: 'center' }}
          >
            {routeOrder}
          </Box>
        </>
      }
    >
      <Tooltip title={isDelivered ? '' : 'Return to pool'}>
        <span>
          <IconButton
            size="small"
            aria-label={`Return ${trackingId} to pool`}
            disabled={isDelivered}
            onClick={() => onUnassign(trackingId)}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
    </BoardCard>
  );
});
