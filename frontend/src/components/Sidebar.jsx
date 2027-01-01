import { NavLink, useLocation } from 'react-router-dom';
import { alpha } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import ChecklistIcon from '@mui/icons-material/Checklist';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon fontSize="small" /> },
  { label: 'Tasks', path: '/tasks', icon: <ChecklistIcon fontSize="small" /> },
];

function Sidebar({ drawerWidth, user, mobileOpen, onClose }) {
  const { pathname } = useLocation();

  const initials = (user?.name || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const drawerContent = (
    <Box
      sx={(theme) => {
        const isDark = theme.palette.mode === 'dark';
        return {
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          color: isDark ? '#F8FAFC' : theme.palette.sidebar.text,
          bgcolor: isDark ? 'transparent' : theme.palette.sidebar.bg,
          backgroundImage: isDark
            ? 'linear-gradient(180deg, rgba(15, 23, 42, 0.94) 0%, rgba(4, 32, 46, 0.94) 60%, rgba(15, 23, 42, 0.94) 100%)'
            : 'none',
          backdropFilter: isDark ? 'blur(12px)' : 'none',
          borderRight: '1px solid',
          borderColor: isDark ? 'divider' : theme.palette.sidebar.border,
        };
      }}
    >
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            sx={(theme) => ({
              width: 32,
              height: 32,
              flexShrink: 0,
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: theme.palette.mode === 'dark' ? 'primary.main' : theme.palette.sidebar.active,
            })}
          >
            <TaskAltIcon
              sx={(theme) => ({
                fontSize: 18,
                color: theme.palette.mode === 'dark' ? 'primary.contrastText' : '#FFFFFF',
              })}
            />
          </Box>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={(theme) => ({
              lineHeight: 1,
              color: theme.palette.mode === 'dark' ? '#FFFFFF' : theme.palette.sidebar.title,
            })}
          >
            TaskFlow
          </Typography>
        </Box>
      </Toolbar>
      <Divider
        sx={(theme) => ({
          borderColor:
            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : theme.palette.sidebar.border,
        })}
      />
      <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>
        {navItems.map((item) => {
          const isSelected = pathname === item.path || pathname.startsWith(`${item.path}/`);

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.75 }}>
              <ListItemButton
                component={NavLink}
                to={item.path}
                selected={isSelected}
                onClick={onClose}
                sx={(theme) => {
                  const isDark = theme.palette.mode === 'dark';
                  return {
                    borderRadius: 2.5,
                    color: isSelected
                      ? '#FFFFFF'
                      : isDark
                        ? 'rgba(248, 250, 252, 0.75)'
                        : theme.palette.sidebar.text,
                    transition: 'all 180ms ease',
                    '&:hover': {
                      bgcolor: isDark
                        ? 'rgba(255, 255, 255, 0.08)'
                        : alpha(theme.palette.primary.main, 0.08),
                      color: isDark ? '#FFFFFF' : theme.palette.sidebar.title,
                    },
                    '&.Mui-selected': {
                      color: '#FFFFFF',
                      bgcolor: isDark
                        ? alpha(theme.palette.primary.main, 0.22)
                        : theme.palette.sidebar.active,
                      '& .MuiListItemIcon-root': { color: '#FFFFFF' },
                      '&:hover': {
                        bgcolor: isDark
                          ? alpha(theme.palette.primary.main, 0.3)
                          : theme.palette.primary.dark,
                      },
                    },
                  };
                }}
              >
                <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{ primary: { variant: 'body2', fontWeight: isSelected ? 600 : 500 } }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider
        sx={(theme) => ({
          borderColor:
            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : theme.palette.sidebar.border,
        })}
      />
      <Box sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Avatar
          sx={(theme) => ({
            width: 34,
            height: 34,
            fontSize: '0.85rem',
            fontWeight: 600,
            bgcolor: theme.palette.mode === 'dark' ? 'primary.main' : theme.palette.sidebar.active,
            color: theme.palette.mode === 'dark' ? 'primary.contrastText' : '#FFFFFF',
            flexShrink: 0,
          })}
        >
          {initials}
        </Avatar>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            variant="body2"
            fontWeight={600}
            noWrap
            sx={(theme) => ({
              lineHeight: 1.3,
              color: theme.palette.mode === 'dark' ? '#FFFFFF' : theme.palette.sidebar.title,
            })}
          >
            {user?.name || 'User'}
          </Typography>
          {user?.email && (
            <Typography
              variant="caption"
              noWrap
              sx={(theme) => ({
                display: 'block',
                lineHeight: 1.3,
                color: theme.palette.mode === 'dark' ? 'rgba(248, 250, 252, 0.65)' : theme.palette.sidebar.text,
              })}
            >
              {user.email}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      aria-label="Sidebar navigation"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        slotProps={{
          root: { keepMounted: true },
          paper: { sx: { width: drawerWidth, boxSizing: 'border-box', borderColor: 'divider', bgcolor: 'transparent' } },
        }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="permanent"
        open
        slotProps={{
          paper: { sx: { width: drawerWidth, boxSizing: 'border-box', borderColor: 'divider', bgcolor: 'transparent' } },
        }}
        sx={{ display: { xs: 'none', md: 'block' } }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}

export default Sidebar;

