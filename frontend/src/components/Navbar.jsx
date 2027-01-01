import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { logoutUser } from '../api/authApi.js';

function Navbar({ drawerWidth, user, mode, onToggleTheme, onMenuClick }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const initials = (user?.name || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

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

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              sx={{
                position: 'relative',
                width: 40,
                height: 40,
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

          <Tooltip title="Account">
            <IconButton
              onClick={(event) => setAnchorEl(event.currentTarget)}
              aria-label="Account info"
              sx={{ p: 0 }}
            >
              <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                }}
              >
                {initials}
              </Avatar>
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              paper: {
                sx: { mt: 1, minWidth: 220, border: '1px solid', borderColor: 'divider' },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="body2" fontWeight={600} color="text.primary" noWrap>
                {user?.name || 'User'}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                {user?.email || ''}
              </Typography>
            </Box>
            <Divider />
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {user?.created_at
                  ? `Joined ${moment(Number(user.created_at)).utcOffset(330).format('MMM D, YYYY, h:mm A')}`
                  : 'Signed in'}
              </Typography>
            </Box>
          </Menu>

          <Button
            variant="outlined"
            size="small"
            startIcon={<LogoutIcon fontSize="small" />}
            onClick={handleLogout}
            sx={{ minHeight: 38, px: 1.75 }}
          >
            Logout
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;

