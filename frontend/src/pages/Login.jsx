import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSnackbar } from 'notistack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { loginSchema } from '../schemas/loginSchema.js';
import { loginUser } from '../api/authApi.js';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });

  const handleLogin = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });

      enqueueSnackbar(response.data?.message || 'Login successful', {
        variant: 'success',
      });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    }
  };

  return (
    <Fade in timeout={300}>
      <Box component="form" noValidate onSubmit={handleSubmit(handleLogin)}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Enter your email and password to access your account.
          </Typography>
        </Box>

        <Stack spacing={1.75}>
          <Box>
            <Typography
              component="label"
              htmlFor="login-email"
              variant="body2"
              fontWeight={500}
              sx={{ display: 'block', mb: 0.5 }}
            >
              Email
            </Typography>
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="login-email"
                  type="email"
                  size="small"
                  placeholder="you@example.com"
                  autoComplete="email"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlinedIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography
              component="label"
              htmlFor="login-password"
              variant="body2"
              fontWeight={500}
              sx={{ display: 'block', mb: 0.5 }}
            >
              Password
            </Typography>
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  size="small"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlinedIcon fontSize="small" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="button"
                            size="small"
                            edge="end"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            {showPassword ? (
                              <VisibilityOffOutlinedIcon fontSize="small" />
                            ) : (
                              <VisibilityOutlinedIcon fontSize="small" />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />
          </Box>

          <Button type="submit" variant="contained" fullWidth disabled={isSubmitting} sx={{ mt: 0.5 }}>
            {isSubmitting ? 'Logging in...' : 'Log in'}
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2.5 }}>
          Don&apos;t have an account?{' '}
          <Link component={RouterLink} to="/register" underline="hover">
            Register
          </Link>
        </Typography>
      </Box>
    </Fade>
  );
}

export default Login;
