import { beforeEach, expect, it } from 'vitest';
import type { Shipment } from '@/interface';
import { createStore, type AppStore } from '@/store';
import { seedShipments } from '@/store/shipments/seed-shipments';
import { selectCities, selectFilteredShipments, selectHasFilters } from './filters-selectors';
import { filtersChanged, filtersCleared, type FiltersState } from './filters-slice';

const make = (
  trackingId: string,
  name: string,
  city: string,
  rest: Pick<Shipment, 'status' | 'priority'>
): Shipment => {
  const [firstName, lastName] = name.split(' ');
  const address = { street: 'Street', city, state: 'State', postalCode: '1' };
  return {
    trackingId,
    recipient: { id: 1, firstName, lastName, phone: '1', company: 'Co', address },
    items: [],
    codAmount: 1,
    assignedDriverId: null,
    routeOrder: 0,
    driverNote: '',
    ...rest,
  };
};

const shipments = [
  make('TRK-1001', 'Emily Johnson', 'Phoenix', { status: 'Failed', priority: 'Express' }),
  make('TRK-1002', 'John Smith', 'Austin', { status: 'Delivered', priority: 'Express' }),
  make('TRK-1003', 'Sophia Brown', 'Phoenix', { status: 'Failed', priority: 'Fragile' }),
];

let store: AppStore;
const filter = (filters: Partial<FiltersState>) => {
  store.dispatch(filtersCleared());
  store.dispatch(filtersChanged(filters));
  return selectFilteredShipments(store.getState()).map(({ trackingId }) => trackingId);
};

beforeEach(() => {
  store = createStore();
  store.dispatch(seedShipments.fulfilled(shipments, ''));
});

it('searches by tracking ID and full name, ignoring case and outer spaces', () => {
  expect(filter({ search: ' trk-1002 ' })).toEqual(['TRK-1002']);
  expect(filter({ search: 'emily j' })).toEqual(['TRK-1001']);
  expect(filter({ search: 'john' })).toEqual(['TRK-1001', 'TRK-1002']);
  expect(filter({ search: 'nobody' })).toEqual([]);
});

it('combines filters, and accepts several values in one filter', () => {
  expect(filter({ statuses: ['Failed'], priorities: ['Express'] })).toEqual(['TRK-1001']);
  expect(filter({ statuses: ['Failed', 'Delivered'] })).toHaveLength(3);
  expect(filter({ cities: ['Phoenix'], search: 'sophia' })).toEqual(['TRK-1003']);
});

it('treats a search with only spaces as no filter', () => {
  filter({ search: '  ' });
  expect(selectHasFilters(store.getState())).toBe(false);
});

it('lists each city once', () => {
  expect(selectCities(store.getState())).toEqual(['Austin', 'Phoenix']);
});

it('returns the same array when nothing relevant changed', () => {
  const before = selectFilteredShipments(store.getState());
  store.dispatch({ type: 'unrelated' });
  expect(selectFilteredShipments(store.getState())).toBe(before);
});
