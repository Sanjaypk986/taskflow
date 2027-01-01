import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { getProfile } from '../api/authApi.js';

function ProtectedRoute() {
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        const response = await getProfile();
        if (isMounted) {
          setUser(response.data.user);
          setStatus('authenticated');
        }
      } catch {
        if (isMounted) setStatus('unauthenticated');
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  if (status === 'loading') {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  return <Outlet context={{ user }} />;
}

export default ProtectedRoute;
