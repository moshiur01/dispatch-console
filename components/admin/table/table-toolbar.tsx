import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { SHIPMENT_PRIORITIES, SHIPMENT_STATUSES } from '@/data/shipment-options';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import { selectCities, selectFilters, selectHasFilters } from '@/store/filters/filters-selectors';
import { filtersChanged, filtersCleared } from '@/store/filters/filters-slice';
import { FilterSelect } from './filter-select';

export function TableToolbar() {
  const dispatch = useAppDispatch();
  const { search, statuses, priorities, cities } = useAppSelector(selectFilters);
  const hasFilters = useAppSelector(selectHasFilters);
  const cityOptions = useAppSelector(selectCities);

  return (
    <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
      <TextField
        size="small"
        type="search"
        label="Search tracking ID or recipient"
        value={search}
        onChange={(event) => dispatch(filtersChanged({ search: event.target.value }))}
        sx={{ flex: { xs: '1 1 100%', md: '1 1 280px' }, maxWidth: { md: 400 } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <FilterSelect
        label="Status"
        options={SHIPMENT_STATUSES}
        value={statuses}
        onChange={(value) => dispatch(filtersChanged({ statuses: value }))}
      />
      <FilterSelect
        label="Priority"
        options={SHIPMENT_PRIORITIES}
        value={priorities}
        onChange={(value) => dispatch(filtersChanged({ priorities: value }))}
      />
      <FilterSelect
        label="City"
        options={cityOptions}
        value={cities}
        onChange={(value) => dispatch(filtersChanged({ cities: value }))}
      />
      {hasFilters && <Button onClick={() => dispatch(filtersCleared())}>Clear filters</Button>}
    </Stack>
  );
}
