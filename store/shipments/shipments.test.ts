import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DEMO_DRIVER } from '@/data/drivers';
import type { DummyCart, DummyUser } from '@/interface';
import { createStore, type AppStore } from '@/store';
import { parseShipments } from '@/store/persistence';
import { seedShipments } from './seed-shipments';
import {
  selectAllShipments,
  selectDriverKpis,
  selectDriverRoute,
  selectShipmentById,
  selectUnassignedShipments,
} from './shipments-selectors';
import { shipmentAssigned, shipmentUnassigned, statusChanged, stopMoved } from './shipments-slice';

const driverId = DEMO_DRIVER.id;

const users: DummyUser[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  firstName: `First${i + 1}`,
  lastName: 'Last',
  phone: '1',
  company: { name: 'Co' },
  address: { address: 'Street', city: 'City', state: 'State', postalCode: '1' },
}));

const carts: DummyCart[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  discountedTotal: 10,
  products: [{ id: 1, title: 'Item', price: 6, quantity: 2, discountedTotal: 10 }],
}));

let store: AppStore;
const fetchMock = vi.fn();

const route = () =>
  selectDriverRoute(store.getState(), driverId).map((s) => [s.trackingId, s.routeOrder]);

beforeEach(async () => {
  fetchMock.mockImplementation(async (url: string) =>
    Response.json(url.includes('/users') ? { users } : { carts })
  );
  vi.stubGlobal('fetch', fetchMock);
  store = createStore();
  await store.dispatch(seedShipments());
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
});

describe('seeding', () => {
  it('builds one shipment per cart and splits them between pool and driver', () => {
    expect(selectAllShipments(store.getState())).toHaveLength(20);
    expect(selectUnassignedShipments(store.getState())).toHaveLength(17);
    expect(route()).toEqual([
      ['TRK-1001', 1],
      ['TRK-1002', 2],
      ['TRK-1003', 3],
    ]);
  });

  it('does not fetch again when shipments exist', async () => {
    await store.dispatch(seedShipments());
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('keeps the error and allows a retry', async () => {
    fetchMock.mockImplementation(async () => new Response(null, { status: 500 }));
    store = createStore();
    await store.dispatch(seedShipments());
    expect(store.getState().shipments.seedStatus).toBe('failed');
    expect(store.getState().shipments.seedError).toContain('500');

    fetchMock.mockImplementation(async (url: string) =>
      Response.json(url.includes('/users') ? { users } : { carts })
    );
    await store.dispatch(seedShipments());
    expect(store.getState().shipments.seedStatus).toBe('succeeded');
  });
});

describe('route order', () => {
  it('inserts an assigned shipment at the drop position', () => {
    store.dispatch(shipmentAssigned({ trackingId: 'TRK-1010', driverId, position: 1 }));
    expect(route()).toEqual([
      ['TRK-1001', 1],
      ['TRK-1010', 2],
      ['TRK-1002', 3],
      ['TRK-1003', 4],
    ]);
    expect(selectShipmentById(store.getState(), 'TRK-1010').status).toBe('Out for Delivery');
  });

  it('moves a stop down and up', () => {
    store.dispatch(stopMoved({ trackingId: 'TRK-1001', position: 2 }));
    expect(route().map(([id]) => id)).toEqual(['TRK-1002', 'TRK-1003', 'TRK-1001']);
    store.dispatch(stopMoved({ trackingId: 'TRK-1001', position: 0 }));
    expect(route().map(([id]) => id)).toEqual(['TRK-1001', 'TRK-1002', 'TRK-1003']);
  });

  it('closes the gap when a stop returns to the pool', () => {
    store.dispatch(shipmentUnassigned({ trackingId: 'TRK-1002' }));
    expect(route()).toEqual([
      ['TRK-1001', 1],
      ['TRK-1003', 2],
    ]);
    expect(selectShipmentById(store.getState(), 'TRK-1002')).toMatchObject({
      assignedDriverId: null,
      routeOrder: 0,
      status: 'Unassigned',
    });
  });
});

describe('status', () => {
  it('stores the failure note and clears it when the stop is retried', () => {
    const change = { trackingId: 'TRK-1001', driverId };
    store.dispatch(statusChanged({ ...change, status: 'Failed', note: ' Gate locked ' }));
    expect(selectShipmentById(store.getState(), 'TRK-1001').driverNote).toBe('Gate locked');
    store.dispatch(statusChanged({ ...change, status: 'Out for Delivery' }));
    expect(selectShipmentById(store.getState(), 'TRK-1001').driverNote).toBe('');
  });

  it('gives an unassigned shipment a driver when its status needs one', () => {
    store.dispatch(statusChanged({ trackingId: 'TRK-1020', driverId, status: 'Delivered' }));
    expect(route().at(-1)).toEqual(['TRK-1020', 4]);
  });

  it('counts only open stops as cash to collect', () => {
    store.dispatch(statusChanged({ trackingId: 'TRK-1001', driverId, status: 'Delivered' }));
    store.dispatch(statusChanged({ trackingId: 'TRK-1002', driverId, status: 'Failed' }));
    expect(selectDriverKpis(store.getState(), driverId)).toEqual({
      assignedStops: 3,
      completedDeliveries: 1,
      remainingCod: 10,
    });
  });
});

describe('saved data', () => {
  it('ignores missing, broken or incomplete data', () => {
    expect(parseShipments(null)).toBeUndefined();
    expect(parseShipments('{oops')).toBeUndefined();
    expect(parseShipments('null')).toBeUndefined();
    expect(parseShipments('{"ids":["TRK-1001"],"entities":{}}')).toBeUndefined();
  });

  it('restores what was saved', () => {
    const saved = store.getState().shipments;
    expect(parseShipments(JSON.stringify(saved))).toEqual(saved);
  });
});
