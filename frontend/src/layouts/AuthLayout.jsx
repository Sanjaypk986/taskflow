import { Outlet } from 'react-router-dom';
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Fade from '@mui/material/Fade';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

function AuthLayout() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const primary = theme.palette.primary.main;
  const secondary = theme.palette.secondary.main;
  const pendingColor = theme.palette.taskStatus.Pending;
  const inProgressColor = theme.palette.taskStatus['In Progress'];
  const completedColor = theme.palette.taskStatus.Completed;
  const highColor = theme.palette.taskPriority.High;
  const mediumColor = theme.palette.taskPriority.Medium;
  const lowColor = theme.palette.taskPriority.Low;

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Soft tinted background frames the card and avoids stark empty space.
        background: `linear-gradient(135deg, ${alpha(primary, 0.1)} 0%, ${theme.palette.background.default} 48%, ${alpha(secondary, 0.08)} 100%)`,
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
          boxShadow: isDark
            ? `0 24px 60px -12px rgba(0, 0, 0, 0.65), 0 0 36px -10px ${alpha(primary, 0.28)}`
            : `0 24px 60px -14px ${alpha(primary, 0.22)}, 0 8px 24px -6px rgba(15, 23, 42, 0.08)`,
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
          <Box sx={{ width: '100%', maxWidth: 360, mx: 'auto' }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  flexShrink: 0,
                  borderRadius: 1.75,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: theme.palette.bannerGradient,
                }}
              >
                <TaskAltIcon sx={{ fontSize: 20, color: '#FFFFFF' }} />
              </Box>
              <Typography
                variant="h6"
                component="span"
                fontWeight={700}
                color="text.primary"
                sx={{ display: 'flex', alignItems: 'center', lineHeight: 1.2 }}
              >
                TaskFlow
              </Typography>
            </Box>
          </Box>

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
            background: theme.palette.bannerGradient,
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
                p: 2.25,
                borderRadius: '14px',
                bgcolor: 'background.paper',
                color: 'text.primary',
                border: '1px solid',
                borderColor: isDark ? 'divider' : 'rgba(255, 255, 255, 0.6)',
                boxShadow: isDark
                  ? '0 18px 40px rgba(0, 0, 0, 0.45)'
                  : '0 18px 40px rgba(15, 23, 42, 0.22)',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  mb: 1.5,
                }}
              >
                <Typography variant="body2" fontWeight={700}>
                  Dashboard Overview
                </Typography>
                <Chip
                  label="Today"
                  size="small"
                  sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: alpha(primary, 0.14), color: primary }}
                />
              </Box>

              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1.25, mb: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: '10px', bgcolor: alpha(primary, 0.1), border: `1px solid ${alpha(primary, 0.22)}` }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    Total
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: primary, lineHeight: 1.3 }}>
                    24
                  </Typography>
                </Box>

                <Box sx={{ p: 1.2, borderRadius: '10px', bgcolor: alpha(pendingColor, 0.1), border: `1px solid ${alpha(pendingColor, 0.22)}` }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    Pending
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: pendingColor, lineHeight: 1.3 }}>
                    6
                  </Typography>
                </Box>

                <Box sx={{ p: 1.2, borderRadius: '10px', bgcolor: alpha(inProgressColor, 0.1), border: `1px solid ${alpha(inProgressColor, 0.22)}` }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    In Progress
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: inProgressColor, lineHeight: 1.3 }}>
                    8
                  </Typography>
                </Box>

                <Box sx={{ p: 1.2, borderRadius: '10px', bgcolor: alpha(completedColor, 0.1), border: `1px solid ${alpha(completedColor, 0.22)}` }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
                    Completed
                  </Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ color: completedColor, lineHeight: 1.3 }}>
                    10
                  </Typography>
                </Box>
              </Box>

              <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                Recent Tasks
              </Typography>

              <Stack spacing={1}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    px: 1.25,
                    py: 0.9,
                    borderRadius: '8px',
                    bgcolor: isDark ? 'rgba(15, 23, 42, 0.55)' : 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="body2" fontWeight={500} noWrap sx={{ mr: 1, fontSize: '0.82rem' }}>
                    Finalize project proposal
                  </Typography>
                  <Chip
                    label="High"
                    size="small"
                    sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: alpha(highColor, 0.14), color: highColor }}
                  />
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    px: 1.25,
                    py: 0.9,
                    borderRadius: '8px',
                    bgcolor: isDark ? 'rgba(15, 23, 42, 0.55)' : 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="body2" fontWeight={500} noWrap sx={{ mr: 1, fontSize: '0.82rem' }}>
                    Review dashboard wireframes
                  </Typography>
                  <Chip
                    label="Medium"
                    size="small"
                    sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: alpha(mediumColor, 0.14), color: mediumColor }}
                  />
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    px: 1.25,
                    py: 0.9,
                    borderRadius: '8px',
                    bgcolor: isDark ? 'rgba(15, 23, 42, 0.55)' : 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="body2" fontWeight={500} noWrap sx={{ mr: 1, fontSize: '0.82rem' }}>
                    Update weekly checklist
                  </Typography>
                  <Chip
                    label="Low"
                    size="small"
                    sx={{ height: 22, fontSize: '0.72rem', fontWeight: 600, bgcolor: alpha(lowColor, 0.14), color: lowColor }}
                  />
                </Box>
              </Stack>
            </Paper>
          </Grow>
        </Box>
      </Paper>
    </Box>
  );
}

export default AuthLayout;
