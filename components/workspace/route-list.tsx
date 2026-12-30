import { useCallback, useState } from 'react';
import { closestCenter, DndContext, DragOverlay, type DragEndEvent } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DragHandle } from '@/components/shared/drag-handle';
import { FailureDialog } from '@/components/shared/shipment/failure-dialog';
import { useDragMotion } from '@/hooks/use-drag-motion';
import { useDragSensors } from '@/hooks/use-drag-sensors';
import { useShipmentActions } from '@/hooks/use-shipment-actions';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import type { ShipmentStatus } from '@/interface';
import { selectDriverRoute } from '@/store/shipments/shipments-selectors';
import { stopMoved } from '@/store/shipments/shipments-slice';
import { SortableStop } from './sortable-stop';
import { StopCard } from './stop-card';

export function RouteList({ driverId }: { driverId: string }) {
  const dispatch = useAppDispatch();
  const { changeStatus } = useShipmentActions();
  const sensors = useDragSensors();
  const route = useAppSelector((state) => selectDriverRoute(state, driverId));
  const [failingId, setFailingId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openIds, setOpenIds] = useState<string[]>([]);
  const { dropAnimation } = useDragMotion();
  const activeStop = route.find(({ trackingId }) => trackingId === activeId);
  const stopIds = route.map(({ trackingId }) => trackingId);

  const handleStatusChange = useCallback(
    (trackingId: string, status: ShipmentStatus) => {
      if (status === 'Failed') setFailingId(trackingId);
      else changeStatus(trackingId, status, driverId);
    },
    [changeStatus, driverId]
  );

  const handleToggle = useCallback((trackingId: string) => {
    setOpenIds((ids) =>
      ids.includes(trackingId) ? ids.filter((id) => id !== trackingId) : [...ids, trackingId]
    );
  }, []);

  function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    if (!over || over.id === active.id) return;
    dispatch(
      stopMoved({ trackingId: String(active.id), position: stopIds.indexOf(String(over.id)) })
    );
  }

  if (route.length === 0) {
    return (
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <Typography sx={{ fontWeight: 600 }}>No stops yet</Typography>
        <Typography color="textSecondary">
          Stops appear here as soon as the dispatch manager assigns them.
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragStart={({ active }) => setActiveId(String(active.id))}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <SortableContext items={stopIds} strategy={verticalListSortingStrategy}>
          <Stack component="ol" spacing={1.5} sx={{ m: 0, p: 0 }}>
            {route.map((shipment) => (
              <SortableStop
                key={shipment.trackingId}
                shipment={shipment}
                isOpen={openIds.includes(shipment.trackingId)}
                onToggleItems={handleToggle}
                onStatusChange={handleStatusChange}
              />
            ))}
          </Stack>
        </SortableContext>
        <DragOverlay dropAnimation={dropAnimation}>
          {activeStop && (
            <StopCard
              shipment={activeStop}
              isOpen={openIds.includes(activeStop.trackingId)}
              handle={<DragHandle label={`Move ${activeStop.trackingId}`} />}
              sx={{ cursor: 'grabbing', boxShadow: 6 }}
            />
          )}
        </DragOverlay>
      </DndContext>

      {failingId && (
        <FailureDialog
          trackingId={failingId}
          onClose={() => setFailingId(null)}
          onSave={(note) => {
            changeStatus(failingId, 'Failed', driverId, note);
            setFailingId(null);
          }}
        />
      )}
    </>
  );
}
