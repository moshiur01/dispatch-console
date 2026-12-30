import { useMemo } from 'react';
import { toast } from 'sonner';
import { DEMO_DRIVER } from '@/data/drivers';
import type { ShipmentPriority, ShipmentStatus } from '@/interface';
import { selectShipmentById } from '@/store/shipments/shipments-selectors';
import {
  priorityChanged,
  shipmentAssigned,
  shipmentUnassigned,
  statusChanged,
} from '@/store/shipments/shipments-slice';
import { useAppStore } from './use-store';

/** Changes a shipment and confirms it with a toast. A new toast replaces the shipment's last one. */
export const useShipmentActions = () => {
  const store = useAppStore();

  return useMemo(() => {
    const { dispatch, getState } = store;

    return {
      assign(trackingId: string, position?: number) {
        dispatch(shipmentAssigned({ trackingId, driverId: DEMO_DRIVER.id, position }));
        // "action: undefined" removes an Undo button left by the previous toast.
        toast.success(`${trackingId} assigned to the driver`, {
          id: trackingId,
          action: undefined,
        });
      },

      unassign(trackingId: string) {
        dispatch(shipmentUnassigned({ trackingId }));
        toast.success(`${trackingId} returned to the pool`, { id: trackingId, action: undefined });
      },

      changePriority(trackingId: string, priority: ShipmentPriority) {
        dispatch(priorityChanged({ trackingId, priority }));
        toast.success(`${trackingId} priority set to ${priority}`, {
          id: trackingId,
          action: undefined,
        });
      },

      changeStatus(trackingId: string, status: ShipmentStatus, driverId: string, note?: string) {
        const previous = selectShipmentById(getState(), trackingId);
        dispatch(statusChanged({ trackingId, status, driverId, note }));

        const isFinished = status === 'Delivered' || status === 'Failed';
        const show = status === 'Failed' ? toast.error : toast.success;
        show(`${trackingId} marked as ${status}`, {
          id: trackingId,
          action: isFinished
            ? {
                label: 'Undo',
                onClick: () =>
                  dispatch(
                    statusChanged({
                      trackingId,
                      status: previous.status,
                      driverId,
                      note: previous.driverNote,
                    })
                  ),
              }
            : undefined,
        });
      },
    };
  }, [store]);
};
