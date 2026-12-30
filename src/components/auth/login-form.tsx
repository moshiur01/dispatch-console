import { useRef, useState, type SubmitEvent } from 'react';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { toast } from 'sonner';
import type { DemoAccount } from '@/interface';
import { isAuthConfigured, login } from '@/lib/auth';
import { DemoCredentials } from './demo-credentials';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  email?: string;
  password?: string;
}

const validate = (email: string, password: string): FieldErrors => {
  const errors: FieldErrors = {};
  if (!email) errors.email = 'Enter your email';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email, like name@company.com';
  if (!password) errors.password = 'Enter your password';
  return errors;
};

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const fillDemo = (account: DemoAccount) => {
    setEmail(account.email);
    setPassword(account.password);
    setFieldErrors({});
    setFormError('');
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const errors = validate(trimmedEmail, password);
    setFieldErrors(errors);
    setFormError('');
    if (errors.email) return emailRef.current?.focus();
    if (errors.password) return passwordRef.current?.focus();

    setIsSubmitting(true);
    try {
      // On success the auth state changes and GuestOnly redirects to the right page.
      await login(trimmedEmail, password);
      toast.success('Signed in', { description: trimmedEmail });
    } catch (error) {
      setFormError((error as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Stack component="form" noValidate onSubmit={handleSubmit} spacing={2.5}>
      {!isAuthConfigured && (
        <Alert severity="warning">
          Firebase is not configured. Copy .env.example to .env, fill it in and restart the server.
        </Alert>
      )}
      {formError && <Alert severity="error">{formError}</Alert>}

      <TextField
        label="Email"
        type="email"
        autoComplete="username"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setFieldErrors((errors) => ({ ...errors, email: undefined }));
        }}
        error={Boolean(fieldErrors.email)}
        helperText={fieldErrors.email}
        disabled={isSubmitting}
        inputRef={emailRef}
        fullWidth
      />
      <TextField
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
          setFieldErrors((errors) => ({ ...errors, password: undefined }));
        }}
        error={Boolean(fieldErrors.password)}
        helperText={fieldErrors.password}
        disabled={isSubmitting}
        inputRef={passwordRef}
        fullWidth
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((shown) => !shown)}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={isSubmitting}
        startIcon={isSubmitting && <CircularProgress size={18} color="inherit" />}
      >
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </Button>

      <DemoCredentials onSelect={fillDemo} disabled={isSubmitting} />
    </Stack>
  );
};
