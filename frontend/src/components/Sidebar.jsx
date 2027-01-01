import { NavLink, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import ChecklistIcon from '@mui/icons-material/Checklist';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon fontSize="small" /> },
  { label: 'Tasks', path: '/tasks', icon: <ChecklistIcon fontSize="small" /> },
];

function Sidebar({ drawerWidth, mobileOpen, onClose }) {
  const { pathname } = useLocation();

  const drawerContent = (
    <Box sx={{ height: '100%', bgcolor: 'background.paper' }}>
      <Toolbar>
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box
            sx={{
              width: 32,
              height: 32,
              flexShrink: 0,
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
            }}
          >
            <TaskAltIcon sx={{ fontSize: 18, color: '#FFFFFF' }} />
          </Box>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ lineHeight: 1 }}>
            TaskFlow
          </Typography>
        </Stack>
      </Toolbar>
      <Divider />
      <List sx={{ px: 1.5, py: 2 }}>
        {navItems.map((item) => {
          const isSelected = pathname === item.path || pathname.startsWith(`${item.path}/`);

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={NavLink}
                to={item.path}
                selected={isSelected}
                onClick={onClose}
                sx={{
                  borderRadius: 2,
                  color: isSelected ? 'primary.main' : 'text.secondary',
                  '&.Mui-selected': {
                    bgcolor: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'rgba(129, 140, 248, 0.14)'
                        : 'rgba(79, 70, 229, 0.08)',
                    '& .MuiListItemIcon-root': { color: 'primary.main' },
                  },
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
          paper: { sx: { width: drawerWidth, boxSizing: 'border-box', borderColor: 'divider' } },
        }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="permanent"
        open
        slotProps={{
          paper: { sx: { width: drawerWidth, boxSizing: 'border-box', borderColor: 'divider' } },
        }}
        sx={{ display: { xs: 'none', md: 'block' } }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}

export default Sidebar;

