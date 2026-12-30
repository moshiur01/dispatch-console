import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DragHandle } from '@/components/shared/drag-handle';
import { useDragMotion } from '@/hooks/use-drag-motion';
import type { Shipment, ShipmentStatus } from '@/interface';
import { StopCard } from './stop-card';

interface SortableStopProps {
  shipment: Shipment;
  isOpen: boolean;
  onToggleItems: (trackingId: string) => void;
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
}

export const SortableStop = memo(function SortableStop(props: SortableStopProps) {
  const { trackingId, status } = props.shipment;
  const isDelivered = status === 'Delivered';
  const { sortTransition } = useDragMotion();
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
    <StopCard
      {...props}
      {...listeners}
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      sx={{ opacity: isDragging ? 0.3 : 1, cursor: isDelivered ? 'default' : 'grab' }}
      handle={
        <DragHandle
          label={`Move ${trackingId}`}
          activatorRef={setActivatorNodeRef}
          attributes={attributes}
          disabled={isDelivered}
        />
      }
    />
  );
});
