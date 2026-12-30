import type { DraggableAttributes } from '@dnd-kit/core';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import IconButton from '@mui/material/IconButton';

interface DragHandleProps {
  label: string;
  /** The keyboard starts a drag from here. The mouse and touch can grab the whole card. */
  activatorRef?: (element: HTMLElement | null) => void;
  attributes?: DraggableAttributes;
  disabled?: boolean;
}

export const DragHandle = ({ label, activatorRef, attributes, disabled }: DragHandleProps) => {
  return (
    <IconButton
      {...attributes}
      ref={activatorRef}
      size="small"
      aria-label={label}
      disabled={disabled}
      sx={{ cursor: 'inherit', ml: -0.5 }}
    >
      <DragIndicatorIcon fontSize="small" />
    </IconButton>
  );
};
