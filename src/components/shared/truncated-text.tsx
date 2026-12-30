import { useState } from 'react';
import Tooltip from '@mui/material/Tooltip';
import Typography, { type TypographyProps } from '@mui/material/Typography';

interface TruncatedTextProps extends Omit<TypographyProps, 'children'> {
  children: string;
}

/** One line of text. The tooltip appears only when the text is really cut off. */
export const TruncatedText = ({ children, ...props }: TruncatedTextProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Tooltip title={children} open={isOpen} onClose={() => setIsOpen(false)}>
      <Typography
        variant="body2"
        noWrap
        {...props}
        onMouseEnter={({ currentTarget }) =>
          setIsOpen(currentTarget.scrollWidth > currentTarget.clientWidth)
        }
        onMouseLeave={() => setIsOpen(false)}
      >
        {children}
      </Typography>
    </Tooltip>
  );
};
