import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { DragHandle } from '@/components/shared/drag-handle';
import { StatusChip } from '@/components/shared/shipment/status-chip';
import { useDragMotion } from '@/hooks/use-drag-motion';
import type { Shipment } from '@/interface';
import { BoardCard } from './board-card';

interface QueueCardProps {
  shipment: Shipment;
  shift: number;
  shiftTransition?: string;
  /** The card is over the other column, so its old place closes. */
  isLeaving: boolean;
  onUnassign: (trackingId: string) => void;
}

export const QueueCard = memo(function QueueCard(props: QueueCardProps) {
  const { shipment, shift, shiftTransition, isLeaving, onUnassign } = props;
  const { sortTransition } = useDragMotion();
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
  } = useSortable({
    id: trackingId,
    disabled: { draggable: isDelivered },
    transition: sortTransition,
    // The cards already moved aside during the drag, so the drop must not move them again.
    animateLayoutChanges: () => false,
  });

  return (
    <BoardCard
      ref={setNodeRef}
      shipment={shipment}
      {...listeners}
      style={{
        transform: shift ? `translateY(${shift}px)` : CSS.Translate.toString(transform),
        transition: shiftTransition ?? transition,
      }}
      sx={{
        opacity: isLeaving ? 0 : isDragging ? 0.4 : 1,
        cursor: isDelivered ? 'default' : 'grab',
      }}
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
