import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { DEMO_ACCOUNTS } from '@/data/demo-accounts';
import type { DemoAccount } from '@/interface';

interface DemoCredentialsProps {
  onSelect: (account: DemoAccount) => void;
  disabled: boolean;
}

export const DemoCredentials = ({ onSelect, disabled }: DemoCredentialsProps) => {
  return (
    <>
      <Divider sx={{ typography: 'body2', color: 'text.secondary' }}>Fill demo credentials</Divider>
      <Stack direction="row" spacing={1.5}>
        {DEMO_ACCOUNTS.map((account) => (
          <Button
            key={account.email}
            variant="outlined"
            fullWidth
            disabled={disabled}
            onClick={() => onSelect(account)}
          >
            {account.label}
          </Button>
        ))}
      </Stack>
    </>
  );
};
