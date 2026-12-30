import Avatar from '@mui/material/Avatar';
import { TINT } from '@/lib/theme';
import type { Recipient } from '@/interface';

/** Decorative: the full name always stands next to it. */
export const RecipientAvatar = ({ recipient }: { recipient: Recipient }) => {
  return (
    <Avatar
      aria-hidden
      sx={{
        width: 34,
        height: 34,
        fontSize: '0.8125rem',
        fontWeight: 600,
        color: 'primary.dark',
        bgcolor: TINT.selected,
      }}
    >
      {recipient.firstName[0]}
      {recipient.lastName[0]}
    </Avatar>
  );
};
