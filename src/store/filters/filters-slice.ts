import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ShipmentPriority, ShipmentStatus } from '@/interface';
import { authChanged } from '@/store/auth/auth-slice';

/** An empty list means "show all". */
export interface FiltersState {
  search: string;
  statuses: ShipmentStatus[];
  priorities: ShipmentPriority[];
  cities: string[];
}

const initialState: FiltersState = { search: '', statuses: [], priorities: [], cities: [] };

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    filtersChanged: (state, action: PayloadAction<Partial<FiltersState>>) => ({
      ...state,
      ...action.payload,
    }),
    filtersCleared: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(authChanged, () => initialState);
  },
});

export const { filtersChanged, filtersCleared } = filtersSlice.actions;
export default filtersSlice.reducer;
