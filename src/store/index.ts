import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/auth-slice';
import filtersReducer from './filters/filters-slice';
import { loadShipments, parseShipments, saveShipments, STORAGE_KEY } from './persistence';
import shipmentsReducer, { shipmentsSynced } from './shipments/shipments-slice';

const rootReducer = combineReducers({
  auth: authReducer,
  filters: filtersReducer,
  shipments: shipmentsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const createStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({ reducer: rootReducer, preloadedState });
};

export type AppStore = ReturnType<typeof createStore>;
export type AppDispatch = AppStore['dispatch'];

/** Store used by the app: starts from localStorage, saves changes, and follows other tabs. */
export const createPersistedStore = () => {
  const saved = loadShipments();
  const store = createStore(saved && { shipments: saved });

  let lastSaved = store.getState().shipments;
  store.subscribe(() => {
    const { shipments } = store.getState();
    if (shipments === lastSaved) return;
    lastSaved = shipments;
    saveShipments(shipments);
  });

  // The browser fires "storage" only in the other tabs, never in the one that saved.
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    const incoming = parseShipments(event.newValue);
    if (incoming) store.dispatch(shipmentsSynced(incoming));
  });

  return store;
};
