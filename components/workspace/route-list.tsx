import { useCallback, useState } from 'react';
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { FailureDialog } from '@/components/shared/shipment/failure-dialog';
import { useDragSensors } from '@/hooks/use-drag-sensors';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import type { ShipmentStatus } from '@/interface';
import { selectDriverRoute } from '@/store/shipments/shipments-selectors';
import { statusChanged, stopMoved } from '@/store/shipments/shipments-slice';
import { StopCard } from './stop-card';

export function RouteList({ driverId }: { driverId: string }) {
  const dispatch = useAppDispatch();
  const sensors = useDragSensors();
  const route = useAppSelector((state) => selectDriverRoute(state, driverId));
  const [failingId, setFailingId] = useState<string | null>(null);
  const stopIds = route.map(({ trackingId }) => trackingId);

  const handleStatusChange = useCallback(
    (trackingId: string, status: ShipmentStatus) => {
      if (status === 'Failed') setFailingId(trackingId);
      else dispatch(statusChanged({ trackingId, status, driverId }));
    },
    [dispatch, driverId]
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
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
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={stopIds} strategy={verticalListSortingStrategy}>
          <Stack component="ol" spacing={1.5} sx={{ m: 0, p: 0 }}>
            {route.map((shipment) => (
              <StopCard
                key={shipment.trackingId}
                shipment={shipment}
                onStatusChange={handleStatusChange}
              />
            ))}
          </Stack>
        </SortableContext>
      </DndContext>

      {failingId && (
        <FailureDialog
          trackingId={failingId}
          onClose={() => setFailingId(null)}
          onSave={(note) => {
            dispatch(statusChanged({ trackingId: failingId, status: 'Failed', driverId, note }));
            setFailingId(null);
          }}
        />
      )}
    </>
  );
}
