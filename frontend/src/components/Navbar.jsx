import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { logoutUser } from '../api/authApi.js';

function Navbar({ drawerWidth, mode, onToggleTheme, onMenuClick }) {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleLogout = async () => {
    try {
      const response = await logoutUser();
      enqueueSnackbar(response.data?.message || 'Logged out successfully', {
        variant: 'success',
      });
      navigate('/login', { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot reach the server';
      enqueueSnackbar(message, { variant: 'error' });
    }
  };

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={(theme) => {
        const isDark = theme.palette.mode === 'dark';
        return {
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backgroundImage: isDark
            ? 'linear-gradient(90deg, rgba(15, 23, 42, 0.86) 0%, rgba(24, 22, 54, 0.86) 55%, rgba(15, 23, 42, 0.86) 100%)'
            : 'none',
          bgcolor: isDark ? 'transparent' : 'background.paper',
          backdropFilter: isDark ? 'blur(12px)' : 'none',
          borderBottom: '1px solid',
          borderColor: 'divider',
        };
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Open navigation menu"
            onClick={onMenuClick}
            sx={{ display: { md: 'none' }, color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        <Stack direction="row" spacing={1.25} alignItems="center">
          <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              sx={{
                position: 'relative',
                width: 38,
                height: 38,
                borderRadius: '10px',
                color: 'text.primary',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <LightModeOutlinedIcon
                fontSize="small"
                sx={{
                  position: 'absolute',
                  opacity: mode === 'dark' ? 1 : 0,
                  transform: mode === 'dark' ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.6)',
                  transition: 'transform 260ms ease, opacity 220ms ease',
                }}
              />
              <DarkModeOutlinedIcon
                fontSize="small"
                sx={{
                  position: 'absolute',
                  opacity: mode === 'dark' ? 0 : 1,
                  transform: mode === 'dark' ? 'rotate(90deg) scale(0.6)' : 'rotate(0deg) scale(1)',
                  transition: 'transform 260ms ease, opacity 220ms ease',
                }}
              />
            </IconButton>
          </Tooltip>

          <Button
            variant="outlined"
            size="small"
            startIcon={<LogoutIcon fontSize="small" />}
            onClick={handleLogout}
            sx={{ height: 38, minHeight: 38, px: 1.75 }}
          >
            Logout
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;

