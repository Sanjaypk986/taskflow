import { useState } from 'react';
import { Outlet, useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';

const DRAWER_WIDTH = 240;

function MainLayout({ mode, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useOutletContext();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Navbar
        drawerWidth={DRAWER_WIDTH}
        user={user}
        mode={mode}
        onToggleTheme={onToggleTheme}
        onMenuClick={() => setMobileOpen((prev) => !prev)}
      />

      <Sidebar
        drawerWidth={DRAWER_WIDTH}
        user={user}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          overflowX: 'hidden',
          minHeight: '100vh',
          p: { xs: 2, sm: 3 },
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          bgcolor: 'transparent',
        }}
      >
        <Toolbar />
        <Outlet context={{ user }} />
      </Box>
    </Box>
  );
}

export default MainLayout;
