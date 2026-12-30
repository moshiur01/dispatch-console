import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragMoveEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Box from '@mui/material/Box';
import { PriorityChip } from '@/components/shared/shipment/priority-chip';
import { StatusChip } from '@/components/shared/shipment/status-chip';
import { DEMO_DRIVER } from '@/data/drivers';
import { useDragMotion } from '@/hooks/use-drag-motion';
import { useDragSensors } from '@/hooks/use-drag-sensors';
import { useShipmentActions } from '@/hooks/use-shipment-actions';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import {
  CARD_GAP,
  detectBoardCollision,
  getCardShift,
  getDropPreview,
  POOL_ID,
  QUEUE_ID,
  type DropPreview,
} from '@/lib/board-drag';
import {
  selectDriverRoute,
  selectUnassignedShipments,
} from '@/store/shipments/shipments-selectors';
import { stopMoved } from '@/store/shipments/shipments-slice';
import { BoardCard } from './board-card';
import { BoardColumn } from './board-column';
import { PoolCard } from './pool-card';
import { QueueCard } from './queue-card';

export function DispatchBoard() {
  const dispatch = useAppDispatch();
  const { assign, unassign } = useShipmentActions();
  const sensors = useDragSensors();
  const pool = useAppSelector(selectUnassignedShipments);
  const queue = useAppSelector((state) => selectDriverRoute(state, DEMO_DRIVER.id));
  const [activeId, setActiveId] = useState<string | null>(null);
  const [preview, setPreview] = useState<DropPreview | null>(null);
  const { dropAnimation, shiftTransition } = useDragMotion();

  const poolIds = pool.map(({ trackingId }) => trackingId);
  const queueIds = queue.map(({ trackingId }) => trackingId);
  const poolIndex = poolIds.indexOf(activeId ?? '');
  const queueIndex = queueIds.indexOf(activeId ?? '');
  const activeShipment = pool[poolIndex] ?? queue[queueIndex];
  // Only while dragging. After the drop the new layout must apply at once, without a second move.
  const cardTransition = activeId ? shiftTransition : undefined;

  const getSlot = (column: DropPreview['column']) =>
    preview?.column === column
      ? { top: preview.position * (preview.height + CARD_GAP), height: preview.height }
      : null;

  function reset() {
    setActiveId(null);
    setPreview(null);
  }

  function handleDragMove(event: DragMoveEvent) {
    const next = getDropPreview(event, poolIds, queueIds);
    // Keep the same object when nothing changed, so the cards do not render on every pixel.
    setPreview((current) =>
      current?.column === next?.column && current?.position === next?.position ? current : next
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    reset();
    const trackingId = String(event.active.id);
    const overId = event.over && String(event.over.id);
    const drop = getDropPreview(event, poolIds, queueIds);

    if (drop?.column === QUEUE_ID) {
      assign(trackingId, drop.position);
    } else if (drop?.column === POOL_ID) {
      unassign(trackingId);
    } else if (overId && overId !== trackingId && queueIds.includes(overId)) {
      dispatch(stopMoved({ trackingId, position: queueIds.indexOf(overId) }));
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={detectBoardCollision}
      onDragStart={({ active }: DragStartEvent) => setActiveId(String(active.id))}
      onDragMove={handleDragMove}
      onDragEnd={handleDragEnd}
      onDragCancel={reset}
    >
      <Box
        id="board"
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
        }}
      >
        <BoardColumn
          id={POOL_ID}
          title="Unassigned shipments"
          subtitle="Drag a parcel into the queue, or press +"
          count={pool.length}
          emptyText="Every shipment has a driver."
          slot={getSlot(POOL_ID)}
        >
          {pool.map((shipment, index) => (
            <PoolCard
              key={shipment.trackingId}
              shipment={shipment}
              shift={getCardShift(preview, POOL_ID, index, poolIndex)}
              shiftTransition={cardTransition}
              isLeaving={preview !== null && index === poolIndex}
              onAssign={assign}
            />
          ))}
        </BoardColumn>

        <BoardColumn
          id={QUEUE_ID}
          title="Active driver queue"
          subtitle={DEMO_DRIVER.email}
          count={queue.length}
          emptyText="Drop a shipment here to assign it."
          slot={getSlot(QUEUE_ID)}
        >
          <SortableContext items={queueIds} strategy={verticalListSortingStrategy}>
            {queue.map((shipment, index) => (
              <QueueCard
                key={shipment.trackingId}
                shipment={shipment}
                shift={getCardShift(preview, QUEUE_ID, index, queueIndex)}
                shiftTransition={cardTransition}
                isLeaving={preview !== null && index === queueIndex}
                onUnassign={unassign}
              />
            ))}
          </SortableContext>
        </BoardColumn>
      </Box>

      <DragOverlay dropAnimation={dropAnimation}>
        {activeShipment && (
          <BoardCard
            shipment={activeShipment}
            chip={
              poolIndex >= 0 ? (
                <PriorityChip priority={activeShipment.priority} />
              ) : (
                <StatusChip status={activeShipment.status} />
              )
            }
            sx={{ cursor: 'grabbing', boxShadow: 6 }}
          />
        )}
      </DragOverlay>
    </DndContext>
  );
}
