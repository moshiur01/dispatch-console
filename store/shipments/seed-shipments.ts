import { createAsyncThunk } from '@reduxjs/toolkit';
import { DEMO_DRIVER } from '@/data/drivers';
import type { Shipment } from '@/interface';
import { buildShipments } from '@/lib/build-shipments';
import { fetchCarts, fetchUsers } from '@/lib/dummyjson';
import type { ShipmentsState } from './shipments-slice';

export const seedShipments = createAsyncThunk<
  Shipment[],
  void,
  { state: { shipments: ShipmentsState } }
>(
  'shipments/seed',
  async (_, { signal }) => {
    const [users, carts] = await Promise.all([fetchUsers(signal), fetchCarts(signal)]);
    return buildShipments(users, carts, DEMO_DRIVER.id);
  },
  {
    // Seeding again would overwrite saved work.
    condition: (_, { getState }) => {
      const { ids, seedStatus } = getState().shipments;
      return ids.length === 0 && seedStatus !== 'loading';
    },
  }
);
