import { createSelector } from '@reduxjs/toolkit';
import { SHIPMENT_STATUSES } from '@/data/shipment-options';
import type { ShipmentStatus } from '@/interface';
import type { RootState } from '@/store';
import { shipmentsAdapter } from './shipments-slice';

export const { selectAll: selectAllShipments, selectById: selectShipmentById } =
  shipmentsAdapter.getSelectors((state: RootState) => state.shipments);

export const selectSeedStatus = (state: RootState) => state.shipments.seedStatus;
export const selectSeedError = (state: RootState) => state.shipments.seedError;

export const selectUnassignedShipments = createSelector([selectAllShipments], (shipments) =>
  shipments.filter((shipment) => shipment.assignedDriverId === null)
);

export const selectStatusCounts = createSelector(
  [selectAllShipments],
  (shipments) =>
    Object.fromEntries(
      SHIPMENT_STATUSES.map((status) => [
        status,
        shipments.filter((shipment) => shipment.status === status).length,
      ])
    ) as Record<ShipmentStatus, number>
);

export const selectDriverRoute = createSelector(
  [selectAllShipments, (_state: RootState, driverId: string) => driverId],
  (shipments, driverId) =>
    shipments
      .filter((shipment) => shipment.assignedDriverId === driverId)
      .sort((a, b) => a.routeOrder - b.routeOrder)
);

/** The first stop that still has to be delivered. */
export const selectNextStop = createSelector([selectDriverRoute], (route) =>
  route.find((shipment) => shipment.status === 'Out for Delivery')
);

export const selectDriverKpis = createSelector([selectDriverRoute], (route) => ({
  assignedStops: route.length,
  completedDeliveries: route.filter((shipment) => shipment.status === 'Delivered').length,
  remainingCod: route
    .filter((shipment) => shipment.status === 'Out for Delivery')
    .reduce((total, shipment) => total + shipment.codAmount, 0),
}));
