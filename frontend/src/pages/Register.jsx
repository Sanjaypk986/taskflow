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
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { registerSchema } from '../schemas/registerSchema.js';
import { registerUser } from '../api/authApi.js';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  const handleRegister = async (data) => {
    try {
      const response = await registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      });

      enqueueSnackbar(response.data?.message || 'Account created successfully', {
        variant: 'success',
      });
      navigate('/login');
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    }
  };

  return (
    <Fade in timeout={300}>
      <Box component="form" noValidate onSubmit={handleSubmit(handleRegister)}>
        <Typography variant="h4" component="h1" align="center" sx={{ mb: 2.5 }}>
          Create your account
        </Typography>

        <Stack spacing={1.5}>
          <Box>
            <Typography component="label" htmlFor="register-name" variant="body2" fontWeight={500} sx={{ display: 'block', mb: 0.5 }}>
              Full Name
            </Typography>
            <Controller
              name="fullName"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="register-name"
                  size="small"
                  placeholder="Alex Morgan"
                  autoComplete="name"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    input: { startAdornment: <InputAdornment position="start"><PersonOutlinedIcon fontSize="small" /></InputAdornment> },
                  }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography component="label" htmlFor="register-email" variant="body2" fontWeight={500} sx={{ display: 'block', mb: 0.5 }}>
              Email
            </Typography>
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="register-email"
                  type="email"
                  size="small"
                  placeholder="you@example.com"
                  autoComplete="email"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    input: { startAdornment: <InputAdornment position="start"><EmailOutlinedIcon fontSize="small" /></InputAdornment> },
                  }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography component="label" htmlFor="register-password" variant="body2" fontWeight={500} sx={{ display: 'block', mb: 0.5 }}>
              Password
            </Typography>
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  size="small"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    input: {
                      startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="button"
                            size="small"
                            edge="end"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            {showPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography component="label" htmlFor="register-confirm-password" variant="body2" fontWeight={500} sx={{ display: 'block', mb: 0.5 }}>
              Confirm Password
            </Typography>
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  size="small"
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    input: {
                      startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="button"
                            size="small"
                            edge="end"
                            aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                          >
                            {showConfirmPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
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
            {isSubmitting ? 'Creating account...' : 'Register'}
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
          Already have an account?{' '}
          <Link component={RouterLink} to="/login" underline="hover">
            Log in
          </Link>
        </Typography>
      </Box>
    </Fade>
  );
}

export default Register;
