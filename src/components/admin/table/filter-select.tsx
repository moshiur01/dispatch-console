import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

interface FilterSelectProps<T extends string> {
  label: string;
  options: T[];
  value: T[];
  onChange: (value: T[]) => void;
}

export const FilterSelect = <T extends string>(props: FilterSelectProps<T>) => {
  const { label, options, value, onChange } = props;

  return (
    <TextField
      select
      size="small"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value as unknown as T[])}
      sx={{ width: { xs: '100%', sm: 160 } }}
      slotProps={{
        select: {
          multiple: true,
          renderValue: (selected) => (selected as T[]).join(', '),
          MenuProps: { slotProps: { paper: { sx: { maxHeight: 360 } } } },
        },
      }}
    >
      {options.map((option) => (
        <MenuItem key={option} value={option} dense>
          <Checkbox size="small" checked={value.includes(option)} sx={{ py: 0, pl: 0 }} />
          <ListItemText primary={option} />
        </MenuItem>
      ))}
    </TextField>
  );
};
