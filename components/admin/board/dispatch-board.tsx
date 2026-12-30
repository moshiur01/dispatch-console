import { Fragment, useCallback, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragMoveEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Box from '@mui/material/Box';
import { DEMO_DRIVER } from '@/data/drivers';
import { useDragSensors } from '@/hooks/use-drag-sensors';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import { detectBoardCollision, getInsertPosition, POOL_ID, QUEUE_ID } from '@/lib/board-drag';
import {
  selectDriverRoute,
  selectUnassignedShipments,
} from '@/store/shipments/shipments-selectors';
import { shipmentAssigned, shipmentUnassigned, stopMoved } from '@/store/shipments/shipments-slice';
import { BoardCard } from './board-card';
import { BoardColumn } from './board-column';
import { PoolCard } from './pool-card';
import { QueueCard } from './queue-card';

function InsertLine() {
  return <Box aria-hidden sx={{ height: 3, borderRadius: 2, bgcolor: 'secondary.main' }} />;
}

export function DispatchBoard() {
  const dispatch = useAppDispatch();
  const sensors = useDragSensors();
  const pool = useAppSelector(selectUnassignedShipments);
  const queue = useAppSelector((state) => selectDriverRoute(state, DEMO_DRIVER.id));
  const [activeId, setActiveId] = useState<string | null>(null);
  const [insertPosition, setInsertPosition] = useState<number | null>(null);
  const [isOverPool, setIsOverPool] = useState(false);

  const queueIds = queue.map(({ trackingId }) => trackingId);
  const poolCard = pool.find(({ trackingId }) => trackingId === activeId);
  const queueCard = queue.find(({ trackingId }) => trackingId === activeId);
  const activeShipment = poolCard ?? queueCard;

  const assign = useCallback(
    (trackingId: string) => dispatch(shipmentAssigned({ trackingId, driverId: DEMO_DRIVER.id })),
    [dispatch]
  );
  const unassign = useCallback(
    (trackingId: string) => dispatch(shipmentUnassigned({ trackingId })),
    [dispatch]
  );

  function reset() {
    setActiveId(null);
    setInsertPosition(null);
    setIsOverPool(false);
  }

  function handleDragMove(event: DragMoveEvent) {
    setInsertPosition(poolCard ? getInsertPosition(event, queueIds) : null);
    setIsOverPool(event.over?.id === POOL_ID);
  }

  function handleDragEnd(event: DragEndEvent) {
    reset();
    const trackingId = String(event.active.id);
    const overId = event.over?.id;
    if (!overId) return;

    if (poolCard) {
      const position = getInsertPosition(event, queueIds);
      if (position === null) return;
      dispatch(shipmentAssigned({ trackingId, driverId: DEMO_DRIVER.id, position }));
    } else if (overId === POOL_ID) {
      unassign(trackingId);
    } else if (overId !== trackingId && overId !== QUEUE_ID) {
      dispatch(stopMoved({ trackingId, position: queueIds.indexOf(String(overId)) }));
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
          isDropTarget={Boolean(queueCard) && isOverPool}
        >
          {pool.map((shipment) => (
            <PoolCard key={shipment.trackingId} shipment={shipment} onAssign={assign} />
          ))}
        </BoardColumn>

        <BoardColumn
          id={QUEUE_ID}
          title="Active driver queue"
          subtitle={DEMO_DRIVER.email}
          count={queue.length}
          emptyText="Drop a shipment here to assign it."
          isDropTarget={insertPosition !== null}
        >
          <SortableContext items={queueIds} strategy={verticalListSortingStrategy}>
            {queue.map((shipment, index) => (
              <Fragment key={shipment.trackingId}>
                {insertPosition === index && <InsertLine />}
                <QueueCard shipment={shipment} onUnassign={unassign} />
              </Fragment>
            ))}
            {insertPosition === queue.length && <InsertLine />}
          </SortableContext>
        </BoardColumn>
      </Box>

      <DragOverlay dropAnimation={null}>
        {activeShipment && (
          <BoardCard shipment={activeShipment} sx={{ cursor: 'grabbing', boxShadow: 6 }} />
        )}
      </DragOverlay>
    </DndContext>
  );
}
