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
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          p: { xs: 2, sm: 3 },
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          background: (theme) =>
            theme.palette.mode === 'dark'
              ? 'linear-gradient(135deg, #0F172A 0%, #151B33 50%, #1B1633 100%)'
              : 'linear-gradient(135deg, #EEF2FF 0%, #F8FAFC 50%, #F5F3FF 100%)',
        }}
      >
        <Toolbar />
        <Outlet context={{ user }} />
      </Box>
    </Box>
  );
}

export default MainLayout;
