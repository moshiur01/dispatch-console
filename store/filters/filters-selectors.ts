import { createSelector } from '@reduxjs/toolkit';
import { formatName } from '@/lib/format';
import type { RootState } from '@/store';
import { selectAllShipments } from '@/store/shipments/shipments-selectors';

export const selectFilters = (state: RootState) => state.filters;

const selectSearchTerm = createSelector([selectFilters], ({ search }) =>
  search.trim().toLowerCase()
);

export const selectHasFilters = createSelector(
  [selectFilters, selectSearchTerm],
  ({ statuses, priorities, cities }, term) =>
    term !== '' || statuses.length + priorities.length + cities.length > 0
);

export const selectCities = createSelector([selectAllShipments], (shipments) =>
  [...new Set(shipments.map(({ recipient }) => recipient.address.city))].sort()
);

const includes = <T>(selected: T[], value: T) => selected.length === 0 || selected.includes(value);

export const selectFilteredShipments = createSelector(
  [selectAllShipments, selectFilters, selectSearchTerm],
  (shipments, { statuses, priorities, cities }, term) =>
    shipments.filter(
      (shipment) =>
        includes(statuses, shipment.status) &&
        includes(priorities, shipment.priority) &&
        includes(cities, shipment.recipient.address.city) &&
        (shipment.trackingId.toLowerCase().includes(term) ||
          formatName(shipment.recipient).toLowerCase().includes(term))
    )
);
