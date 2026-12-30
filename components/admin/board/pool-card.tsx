import { memo } from 'react';
import { useDraggable } from '@dnd-kit/core';
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { DragHandle } from '@/components/shared/drag-handle';
import { PriorityChip } from '@/components/shared/shipment/priority-chip';
import type { Shipment } from '@/interface';
import { BoardCard } from './board-card';

interface PoolCardProps {
  shipment: Shipment;
  onAssign: (trackingId: string) => void;
}

export const PoolCard = memo(function PoolCard({ shipment, onAssign }: PoolCardProps) {
  const { trackingId, priority } = shipment;
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, isDragging } = useDraggable({
    id: trackingId,
  });

  return (
    <BoardCard
      ref={setNodeRef}
      shipment={shipment}
      {...listeners}
      sx={{ opacity: isDragging ? 0.4 : 1 }}
      chip={<PriorityChip priority={priority} />}
      handle={
        <DragHandle
          label={`Move ${trackingId}`}
          activatorRef={setActivatorNodeRef}
          attributes={attributes}
        />
      }
    >
      <Tooltip title="Assign to driver">
        <IconButton
          size="small"
          aria-label={`Assign ${trackingId} to driver`}
          onClick={() => onAssign(trackingId)}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </BoardCard>
  );
});
