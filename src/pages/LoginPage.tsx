import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login } from '../store/slices/authSlice';

interface LocationState {
  from?: {
    pathname?: string;
  };
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { token, loading, error } = useAppSelector((state) => state.auth);

  const [mode, setMode] = useState<'procurement' | 'supplier'>('procurement');
  const [email, setEmail] = useState('ps1@mockscm.com');
  const [password, setPassword] = useState('');

  if (token) {
    const state = location.state as LocationState | null;
    const destination = state?.from?.pathname ?? '/';

    return <Navigate to={destination} replace />;
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = await dispatch(login({ mode, email, password }));

    if (login.fulfilled.match(result)) {
      const state = location.state as LocationState | null;
      navigate(state?.from?.pathname ?? '/', { replace: true });
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        p: 2,
        bgcolor: 'background.default',
      }}
    >
      <Paper sx={{ width: '100%', maxWidth: 420, p: 3 }}>
        <Stack component="form" spacing={2} onSubmit={submit}>
          <Typography variant="h4">Sign in</Typography>
          <Typography variant="body2" color="text.secondary">
            Use procurement login for PS/Admin or supplier login for supplier users.
          </Typography>
          <TextField
            label="Portal"
            value={mode}
            onChange={(event) => setMode(event.target.value as 'procurement' | 'supplier')}
            select
            fullWidth
          >
            <MenuItem value="procurement">Procurement</MenuItem>
            <MenuItem value="supplier">Supplier</MenuItem>
          </TextField>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            fullWidth
          />
          {mode === 'supplier' ? (
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              fullWidth
            />
          ) : null}
          {error ? <Alert severity="error">{error}</Alert> : null}
          <Button variant="contained" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
