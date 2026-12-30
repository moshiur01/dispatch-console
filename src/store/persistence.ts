import { DEMO_DRIVER } from '@/data/drivers';
import type { ShipmentsState } from './shipments/shipments-slice';

/**
 * Change the version when the Shipment shape changes, so old saved data is ignored.
 * The driver id is included because saved routes only make sense for that driver.
 */
export const STORAGE_KEY = `dispatch-console:shipments:v1:${DEMO_DRIVER.id}`;

export const parseShipments = (raw: string | null): ShipmentsState | undefined => {
  if (!raw) return undefined;
  try {
    const { ids, entities } = JSON.parse(raw) as Partial<ShipmentsState>;
    if (!Array.isArray(ids) || ids.length === 0 || !entities) return undefined;
    if (!ids.every((id) => entities[id])) return undefined;
    return { ids, entities, seedStatus: 'succeeded', seedError: null };
  } catch {
    return undefined;
  }
};

export const loadShipments = (): ShipmentsState | undefined => {
  try {
    return parseShipments(localStorage.getItem(STORAGE_KEY));
  } catch {
    return undefined;
  }
};

export const saveShipments = ({ ids, entities }: ShipmentsState) => {
  if (ids.length === 0) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ids, entities }));
  } catch {
    // Storage is full or blocked. The app still works until the page reloads.
  }
};
