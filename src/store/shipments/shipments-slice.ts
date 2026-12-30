import {
  createEntityAdapter,
  createSlice,
  type EntityState,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type { Shipment, ShipmentPriority, ShipmentStatus } from '@/interface';
import { seedShipments } from './seed-shipments';

export const shipmentsAdapter = createEntityAdapter<Shipment, string>({
  selectId: (shipment) => shipment.trackingId,
});

export interface ShipmentsState extends EntityState<Shipment, string> {
  seedStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  seedError: string | null;
}

const initialState: ShipmentsState = shipmentsAdapter.getInitialState({
  seedStatus: 'idle',
  seedError: null,
});

const getRoute = (state: ShipmentsState, driverId: string): Shipment[] => {
  return Object.values(state.entities)
    .filter((shipment) => shipment.assignedDriverId === driverId)
    .sort((a, b) => a.routeOrder - b.routeOrder);
};

const renumber = (route: Shipment[]) => {
  route.forEach((shipment, index) => {
    shipment.routeOrder = index + 1;
  });
};

const removeFromRoute = (state: ShipmentsState, shipment: Shipment) => {
  const previousDriverId = shipment.assignedDriverId;
  shipment.assignedDriverId = null;
  shipment.routeOrder = 0;
  if (previousDriverId) renumber(getRoute(state, previousDriverId));
};

/** Without a position, the shipment becomes the last stop. */
const insertIntoRoute = (
  state: ShipmentsState,
  shipment: Shipment,
  driverId: string,
  position?: number
) => {
  removeFromRoute(state, shipment);
  const route = getRoute(state, driverId);
  route.splice(position ?? route.length, 0, shipment);
  shipment.assignedDriverId = driverId;
  renumber(route);
};

const shipmentsSlice = createSlice({
  name: 'shipments',
  initialState,
  reducers: {
    shipmentAssigned(
      state,
      action: PayloadAction<{ trackingId: string; driverId: string; position?: number }>
    ) {
      const { trackingId, driverId, position } = action.payload;
      const shipment = state.entities[trackingId];
      if (!shipment) return;
      insertIntoRoute(state, shipment, driverId, position);
      shipment.status = 'Out for Delivery';
      shipment.driverNote = '';
    },

    shipmentUnassigned(state, action: PayloadAction<{ trackingId: string }>) {
      const shipment = state.entities[action.payload.trackingId];
      if (!shipment) return;
      removeFromRoute(state, shipment);
      shipment.status = 'Unassigned';
      shipment.driverNote = '';
    },

    stopMoved(state, action: PayloadAction<{ trackingId: string; position: number }>) {
      const { trackingId, position } = action.payload;
      const shipment = state.entities[trackingId];
      if (!shipment?.assignedDriverId) return;
      insertIntoRoute(state, shipment, shipment.assignedDriverId, position);
    },

    /** driverId is only used when an unassigned shipment gets a status that needs a driver. */
    statusChanged(
      state,
      action: PayloadAction<{
        trackingId: string;
        status: ShipmentStatus;
        driverId: string;
        note?: string;
      }>
    ) {
      const { trackingId, status, driverId, note } = action.payload;
      const shipment = state.entities[trackingId];
      if (!shipment) return;

      if (status === 'Unassigned') {
        removeFromRoute(state, shipment);
      } else if (!shipment.assignedDriverId) {
        insertIntoRoute(state, shipment, driverId);
      }
      shipment.status = status;
      shipment.driverNote = status === 'Failed' ? (note?.trim() ?? '') : '';
    },

    priorityChanged(
      state,
      action: PayloadAction<{ trackingId: string; priority: ShipmentPriority }>
    ) {
      const shipment = state.entities[action.payload.trackingId];
      if (shipment) shipment.priority = action.payload.priority;
    },

    /** Another browser tab saved newer data. */
    shipmentsSynced: (_state, action: PayloadAction<ShipmentsState>) => action.payload,
  },
  extraReducers: (builder) => {
    builder
      .addCase(seedShipments.pending, (state) => {
        state.seedStatus = 'loading';
        state.seedError = null;
      })
      .addCase(seedShipments.fulfilled, (state, action) => {
        state.seedStatus = 'succeeded';
        shipmentsAdapter.setAll(state, action.payload);
      })
      .addCase(seedShipments.rejected, (state, action) => {
        state.seedStatus = 'failed';
        state.seedError = action.error.message ?? 'Could not load shipments';
      });
  },
});

export const {
  shipmentAssigned,
  shipmentUnassigned,
  stopMoved,
  statusChanged,
  priorityChanged,
  shipmentsSynced,
} = shipmentsSlice.actions;

export default shipmentsSlice.reducer;
