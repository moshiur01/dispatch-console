import { DEMO_DRIVER } from '@/data/drivers';
import type { ShipmentsState } from './shipments/shipments-slice';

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
  } catch {}
};
