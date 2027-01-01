import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Fade from '@mui/material/Fade';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Soft tinted background frames the card and avoids stark empty space.
        background: 'linear-gradient(135deg, #EEF2FF 0%, #F8FAFC 48%, #F3E8FF 100%)',
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 2, md: 3 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 1080,
          minHeight: { md: 590 },
          display: 'flex',
          flexDirection: 'row',
          overflow: 'hidden',
          borderRadius: '20px',
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          boxShadow: '0 20px 50px -16px rgba(79, 70, 229, 0.14), 0 4px 12px rgba(15, 23, 42, 0.04)',
        }}
      >
        {/* Left side: logo top-left and active form (Login or Register) */}
        <Box
          sx={{
            flex: { xs: '1 1 100%', md: '0 0 45%' },
            display: 'flex',
            flexDirection: 'column',
            p: { xs: 3, sm: 4 },
            bgcolor: 'background.paper',
          }}
        >
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Box
              sx={{
                width: 34,
                height: 34,
                flexShrink: 0,
                borderRadius: 1.75,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
              }}
            >
              <TaskAltIcon sx={{ fontSize: 20, color: '#FFFFFF' }} />
            </Box>
            <Typography variant="h6" component="span" fontWeight={700} color="text.primary" sx={{ lineHeight: 1 }}>
              TaskFlow
            </Typography>
          </Stack>

          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              py: { xs: 3, md: 2 },
            }}
          >
            <Box sx={{ width: '100%', maxWidth: 360 }}>
              <Outlet />
            </Box>
          </Box>
        </Box>

        {/* Right side: purple panel with dashboard preview (hidden on mobile) */}
        <Box
          sx={{
            flex: 1,
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            justifyContent: 'center',
            m: 1.5,
            p: 4,
            borderRadius: '16px',
            position: 'relative',
            overflow: 'hidden',
            color: '#FFFFFF',
            background: 'linear-gradient(145deg, #4F46E5 0%, #6D28D9 55%, #7C3AED 100%)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -90,
              right: -70,
              width: 260,
              height: 260,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -110,
              left: -60,
              width: 240,
              height: 240,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.06)',
            },
          }}
        >
          <Fade in timeout={550}>
            <Box sx={{ position: 'relative', zIndex: 1, mb: 3 }}>
              <Typography variant="h4" component="h2" sx={{ mb: 1, fontSize: '1.75rem', lineHeight: 1.25 }}>
                Keep your daily tasks in one place
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                Log in to add, track and complete your tasks.
              </Typography>
            </Box>
          </Fade>

          {/* Static preview card animates in once when AuthLayout mounts */}
          <Grow in timeout={650} style={{ transitionDelay: '150ms' }}>
            <Paper
              elevation={0}
              sx={{
                position: 'relative',
                zIndex: 1,
                p: 2,
                borderRadius: '14px',
                bgcolor: 'background.paper',
                color: 'text.primary',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.22)',
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                <Typography variant="body2" fontWeight={700}>
                  Dashboard Overview
                </Typography>
                <Chip
                  label="Today"
                  size="small"
                  sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: '#EEF2FF', color: '#4F46E5' }}
                />
              </Stack>

              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, mb: 2 }}>
                <Box sx={{ p: 1.1, borderRadius: 2, bgcolor: '#EEF2FF', border: '1px solid #E0E7FF' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    Total
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: '#4F46E5', lineHeight: 1.3 }}>
                    24
                  </Typography>
                </Box>

                <Box sx={{ p: 1.1, borderRadius: 2, bgcolor: '#FFFBEB', border: '1px solid #FEF3C7' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    Pending
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: '#D97706', lineHeight: 1.3 }}>
                    6
                  </Typography>
                </Box>

                <Box sx={{ p: 1.1, borderRadius: 2, bgcolor: '#F5F3FF', border: '1px solid #EDE9FE' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    In Progress
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: '#7C3AED', lineHeight: 1.3 }}>
                    8
                  </Typography>
                </Box>

                <Box sx={{ p: 1.1, borderRadius: 2, bgcolor: '#F0FDF4', border: '1px solid #DCFCE7' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    Completed
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: '#16A34A', lineHeight: 1.3 }}>
                    10
                  </Typography>
                </Box>
              </Box>

              <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                Recent Tasks
              </Typography>

              <Stack spacing={1}>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ px: 1.25, py: 0.9, borderRadius: 1.5, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0' }}
                >
                  <Typography variant="body2" fontWeight={500} noWrap sx={{ mr: 1, fontSize: '0.82rem' }}>
                    Finalize project proposal
                  </Typography>
                  <Chip
                    label="High"
                    size="small"
                    sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: '#FEE2E2', color: '#DC2626' }}
                  />
                </Stack>

                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ px: 1.25, py: 0.9, borderRadius: 1.5, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0' }}
                >
                  <Typography variant="body2" fontWeight={500} noWrap sx={{ mr: 1, fontSize: '0.82rem' }}>
                    Review dashboard wireframes
                  </Typography>
                  <Chip
                    label="Medium"
                    size="small"
                    sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: '#FEF3C7', color: '#D97706' }}
                  />
                </Stack>

                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ px: 1.25, py: 0.9, borderRadius: 1.5, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0' }}
                >
                  <Typography variant="body2" fontWeight={500} noWrap sx={{ mr: 1, fontSize: '0.82rem' }}>
                    Update weekly checklist
                  </Typography>
                  <Chip
                    label="Low"
                    size="small"
                    sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: '#DCFCE7', color: '#16A34A' }}
                  />
                </Stack>
              </Stack>
            </Paper>
          </Grow>
        </Box>
      </Paper>
    </Box>
  );
}

export default AuthLayout;
