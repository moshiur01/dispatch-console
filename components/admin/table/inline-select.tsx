import type { ReactNode } from 'react';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

interface InlineSelectProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
  renderOption: (value: T) => ReactNode;
}

/** A select that looks like a chip, for editing a value inside a table cell. */
export function InlineSelect<T extends string>(props: InlineSelectProps<T>) {
  const { label, value, options, onChange, renderOption } = props;

  return (
    <TextField
      select
      variant="standard"
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
      slotProps={{
        input: { disableUnderline: true },
        select: {
          renderValue: (selected) => renderOption(selected as T),
          SelectDisplayProps: { 'aria-label': `${label}: ${value}` },
        },
      }}
      sx={{
        '& .MuiSelect-select': { py: 0.5, borderRadius: 1 },
        '& .MuiChip-root': { cursor: 'inherit' },
      }}
    >
      {options.map((option) => (
        <MenuItem key={option} value={option} dense>
          {renderOption(option)}
        </MenuItem>
      ))}
    </TextField>
  );
}
