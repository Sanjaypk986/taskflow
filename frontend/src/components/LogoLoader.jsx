import { keyframes } from '@emotion/react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.94); opacity: 0.85; }
`;

function LogoLoader({ label = '', fullScreen = false, size = 'medium' }) {
  const isSmall = size === 'small';
  const ringSize = isSmall ? 46 : 64;
  const logoSize = isSmall ? 30 : 42;
  const iconSize = isSmall ? 18 : 24;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isSmall ? 1 : 1.5,
        ...(fullScreen ? { minHeight: '100vh', width: '100%' } : { py: isSmall ? 2 : 3 }),
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: ringSize,
          height: ringSize,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress
          size={ringSize}
          thickness={2.6}
          sx={{
            position: 'absolute',
            color: 'primary.main',
          }}
        />
        <Box
          sx={(theme) => ({
            width: logoSize,
            height: logoSize,
            borderRadius: isSmall ? '9px' : '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: theme.palette.bannerGradient,
            animation: `${pulse} 1.4s ease-in-out infinite`,
            boxShadow: '0 4px 12px rgba(15, 94, 131, 0.24)',
          })}
        >
          <TaskAltIcon sx={{ fontSize: iconSize, color: '#FFFFFF' }} />
        </Box>
      </Box>

      {label && (
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          {label}
        </Typography>
      )}
    </Box>
  );
}

export default LogoLoader;
