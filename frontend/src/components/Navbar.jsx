import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import { alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import { logoutUser } from '../api/authApi.js';
import {
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '../api/notificationApi.js';

function Navbar({ drawerWidth, user, mode, onToggleTheme, onMenuClick }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const initials = (user?.name || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  useEffect(() => {
    const loadUnreadCount = async () => {
      try {
        const response = await getUnreadNotificationCount();
        setUnreadCount(response.data?.unreadCount || 0);
      } catch {
        // Ignore silent indicator refresh failures.
      }
    };

    loadUnreadCount();
  }, [pathname]);

  const fetchNotificationsPage = async (targetPage) => {
    setLoadingNotifications(true);
    try {
      const response = await getNotifications({ page: targetPage });
      setNotifications(response.data?.notifications || []);
      setPage(response.data?.page || targetPage);
      setTotalPages(response.data?.totalPages || 1);
      if (typeof response.data?.unreadCount === 'number') {
        setUnreadCount(response.data.unreadCount);
      }
    } catch {
      enqueueSnackbar('Failed to load notifications', { variant: 'error' });
    } finally {
      setLoadingNotifications(false);
    }
  };

  const handleOpenNotifications = (event) => {
    setAnchorEl(event.currentTarget);
    fetchNotificationsPage(1);
  };

  const handleMarkAsRead = async (item) => {
    if (Number(item.is_read) === 0) return;
    try {
      await markNotificationAsRead(item.id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, is_read: 0 } : n)),
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch {
      enqueueSnackbar('Failed to mark notification as read', { variant: 'error' });
    }
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) return;
    try {
      await markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: 0 })));
      setUnreadCount(0);
    } catch {
      enqueueSnackbar('Failed to mark all notifications as read', { variant: 'error' });
    }
  };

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
          <Tooltip title="Notifications">
            <IconButton
              onClick={handleOpenNotifications}
              aria-label="Notifications"
              sx={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                color: 'text.primary',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Badge variant="dot" color="error" invisible={unreadCount === 0}>
                <NotificationsNoneOutlinedIcon fontSize="small" />
              </Badge>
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
                sx: {
                  mt: 1,
                  width: { xs: 300, sm: 340 },
                  maxWidth: 'calc(100vw - 24px)',
                  border: '1px solid',
                  borderColor: 'divider',
                },
              },
            }}
          >
            <Box
              sx={{
                px: 2,
                py: 1.25,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="subtitle2" fontWeight={700}>
                Notifications
              </Typography>
              <Button
                size="small"
                onClick={handleMarkAllAsRead}
                disabled={unreadCount === 0}
                sx={{ minHeight: 28, px: 1, py: 0.25, fontSize: '0.75rem' }}
              >
                Mark all as read
              </Button>
            </Box>
            <Divider />

            <Box sx={{ maxHeight: 340, overflowY: 'auto' }}>
              {loadingNotifications ? (
                <Typography variant="body2" color="text.secondary" sx={{ px: 2, py: 3, textAlign: 'center' }}>
                  Loading notifications...
                </Typography>
              ) : notifications.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ px: 2, py: 3, textAlign: 'center' }}>
                  No notifications yet
                </Typography>
              ) : (
                notifications.map((item) => {
                  const isUnread = Number(item.is_read) === 1;

                  return (
                    <Box
                      key={item.id}
                      onClick={() => handleMarkAsRead(item)}
                      sx={(theme) => ({
                        px: 2,
                        py: 1.25,
                        cursor: isUnread ? 'pointer' : 'default',
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        bgcolor: isUnread ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                        '&:hover': isUnread
                          ? { bgcolor: alpha(theme.palette.primary.main, 0.14) }
                          : {},
                        '&:last-of-type': { borderBottom: 'none' },
                      })}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                        <Avatar
                          sx={{
                            width: 30,
                            height: 30,
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText',
                            flexShrink: 0,
                          }}
                        >
                          {initials}
                        </Avatar>
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography
                            variant="body2"
                            fontWeight={isUnread ? 600 : 400}
                            color="text.primary"
                            sx={{ lineHeight: 1.4 }}
                          >
                            {item.message}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                            {moment(Number(item.created_at)).utcOffset(330).fromNow()}
                          </Typography>
                        </Box>
                        {isUnread && (
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              bgcolor: 'primary.main',
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </Box>
                    </Box>
                  );
                })
              )}
            </Box>

            {totalPages > 1 && (
              <>
                <Divider />
                <Box
                  sx={{
                    px: 1.5,
                    py: 0.75,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <IconButton
                    size="small"
                    aria-label="Previous notifications page"
                    disabled={page <= 1 || loadingNotifications}
                    onClick={() => fetchNotificationsPage(page - 1)}
                  >
                    <ChevronLeftIcon fontSize="small" />
                  </IconButton>
                  <Typography variant="caption" color="text.secondary">
                    Page {page} of {totalPages}
                  </Typography>
                  <IconButton
                    size="small"
                    aria-label="Next notifications page"
                    disabled={page >= totalPages || loadingNotifications}
                    onClick={() => fetchNotificationsPage(page + 1)}
                  >
                    <ChevronRightIcon fontSize="small" />
                  </IconButton>
                </Box>
              </>
            )}
          </Menu>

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

