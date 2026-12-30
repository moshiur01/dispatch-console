import type { ReactNode } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

/** The chip inside the control or a menu row shows only its text and mark. */
const PLAIN_CHIP = { cursor: 'inherit', border: 0, bgcolor: 'transparent' };

interface InlineSelectProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
  renderOption: (value: T) => ReactNode;
  /** Fills the control with a light shade of this colour. Without it, the control has a border. */
  color?: string;
}

/** A control as wide as its table cell, so the arrows of all rows stand in one line. */
export const InlineSelect = <T extends string>(props: InlineSelectProps<T>) => {
  const { label, value, options, onChange, renderOption, color } = props;

  return (
    <TextField
      select
      fullWidth
      variant="standard"
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
      slotProps={{
        input: { disableUnderline: true },
        select: {
          IconComponent: KeyboardArrowDownIcon,
          renderValue: (selected) => renderOption(selected as T),
          SelectDisplayProps: { 'aria-label': `${label}: ${value}` },
        },
      }}
      sx={{
        height: 32,
        justifyContent: 'center',
        borderRadius: 1,
        border: '1px solid',
        borderColor: color ? 'transparent' : 'divider',
        color: color ?? 'text.secondary',
        bgcolor: color ? 'color-mix(in srgb, currentColor 10%, transparent)' : 'background.paper',
        transition: 'border-color 150ms',
        '&:hover': { borderColor: 'currentColor' },
        '&:has(:focus-visible)': { outline: '2px solid', outlineColor: 'primary.main' },
        '& .MuiInputBase-root': { color: 'inherit' },
        '& .MuiSelect-select, & .MuiSelect-select:focus': { py: 0.5, bgcolor: 'transparent' },
        '& .MuiSelect-icon': { right: 10, fontSize: 18, color: 'inherit' },
        '& .MuiChip-root': { ...PLAIN_CHIP, pl: 0.75 },
      }}
    >
      {options.map((option) => (
        <MenuItem
          key={option}
          value={option}
          dense
          sx={{ justifyContent: 'space-between', pl: 0.5, '& .MuiChip-root': PLAIN_CHIP }}
        >
          {renderOption(option)}
          {option === value && <CheckIcon color="primary" sx={{ fontSize: 18 }} />}
        </MenuItem>
      ))}
    </TextField>
  );
};
