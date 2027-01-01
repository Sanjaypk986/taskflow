import { alpha, createTheme } from '@mui/material/styles';

export function createAppTheme(mode = 'light') {
  const isDark = mode === 'dark';

  const bgDefault = isDark ? '#0F172A' : '#F4FAFD';
  const bgPaper = isDark ? '#1E293B' : '#FFFFFF';
  const textPrimary = isDark ? '#F1F5F9' : '#0F172A';
  const textSecondary = isDark ? '#94A3B8' : '#475569';
  const border = isDark ? '#334155' : '#E2E8F0';
  const borderHover = isDark ? '#475569' : '#CBD5E1';

  const primaryMain = isDark ? '#4FB3DA' : '#0F5E83';
  const primaryDark = isDark ? '#389AC0' : '#0A3C55';
  const secondaryMain = isDark ? '#389AC0' : '#0A3C55';
  const secondaryDark = isDark ? '#0F5E83' : '#04202E';
  const bannerGradient = isDark
    ? 'linear-gradient(135deg, #04202E 0%, #0A3C55 50%, #0F5E83 100%)'
    : 'linear-gradient(135deg, #0F5E83 0%, #18749E 55%, #258BB8 100%)';

  const statusColors = {
    Pending: isDark ? '#FBBF24' : '#D97706',
    'In Progress': isDark ? '#60A5FA' : '#2563EB',
    Completed: isDark ? '#4ADE80' : '#16A34A',
  };

  const priorityColors = {
    High: isDark ? '#F87171' : '#DC2626',
    Medium: isDark ? '#FB923C' : '#EA580C',
    Low: isDark ? '#2DD4BF' : '#0D9488',
  };

  return createTheme({
    palette: {
      mode,
      primary: {
        main: primaryMain,
        dark: primaryDark,
        light: isDark ? '#7DD3FC' : '#389AC0',
        contrastText: isDark ? '#04202E' : '#FFFFFF',
      },
      secondary: {
        main: secondaryMain,
        dark: secondaryDark,
        light: isDark ? '#7DD3FC' : '#0F5E83',
        contrastText: isDark ? '#04202E' : '#FFFFFF',
      },
      sidebar: {
        bg: '#EAF4FA',
        active: '#0F5E83',
        text: '#334155',
        title: '#0F172A',
        border: '#D6E6F0',
      },
      bannerGradient,
      warning: {
        main: statusColors.Pending,
      },
      info: {
        main: statusColors['In Progress'],
      },
      success: {
        main: statusColors.Completed,
      },
      error: {
        main: priorityColors.High,
      },
      taskStatus: statusColors,
      taskPriority: priorityColors,
      background: {
        default: bgDefault,
        paper: bgPaper,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      divider: border,
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily:
        "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      h4: {
        fontSize: '1.75rem',
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
      },
      h5: {
        fontSize: '1.375rem',
        fontWeight: 700,
        lineHeight: 1.3,
        letterSpacing: '-0.015em',
      },
      h6: {
        fontSize: '1.125rem',
        fontWeight: 600,
        lineHeight: 1.35,
      },
      body1: {
        fontSize: '0.95rem',
        lineHeight: 1.55,
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.45,
      },
      button: {
        fontWeight: 600,
        fontSize: '0.9rem',
        textTransform: 'none',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollbarGutter: 'stable',
            scrollBehavior: 'smooth',
          },
          body: {
            backgroundColor: bgDefault,
            backgroundImage: isDark
              ? 'linear-gradient(135deg, #090D1A 0%, #0A2233 50%, #0F172A 100%)'
              : 'none',
            backgroundAttachment: 'fixed',
            color: textPrimary,
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            '&::-webkit-scrollbar': {
              width: 8,
              height: 8,
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: isDark ? '#334155' : '#CBD5E1',
              borderRadius: 8,
            },
            '&::-webkit-scrollbar-thumb:hover': {
              backgroundColor: isDark ? '#475569' : '#94A3B8',
            },
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '10px 20px',
            minHeight: 40,
            transition: 'background 180ms ease, box-shadow 180ms ease, transform 120ms ease',
          },
          containedPrimary: {
            color: isDark ? '#04202E' : '#FFFFFF',
            background: primaryMain,
            boxShadow: isDark
              ? '0 2px 8px rgba(79, 179, 218, 0.24)'
              : '0 4px 14px rgba(15, 94, 131, 0.24)',
            '&:hover': {
              background: primaryDark,
              boxShadow: isDark
                ? '0 6px 16px rgba(79, 179, 218, 0.32)'
                : '0 6px 18px rgba(15, 94, 131, 0.32)',
            },
          },
          outlined: {
            backgroundColor: isDark ? 'transparent' : '#FFFFFF',
            borderColor: border,
            color: textPrimary,
            '&:hover': {
              borderColor: borderHover,
              backgroundColor: isDark ? alpha(textSecondary, 0.08) : '#F8FAFC',
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            backgroundColor: bgPaper,
            alignItems: 'center',
            transition: 'box-shadow 180ms ease, border-color 180ms ease',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: border,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: borderHover,
            },
            '&.Mui-focused': {
              boxShadow: `0 0 0 3px ${alpha(primaryMain, 0.16)}`,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: primaryMain,
              borderWidth: 1.5,
            },
          },
          input: {
            fontSize: '0.9rem',
            lineHeight: 1.4,
            color: textPrimary,
            '&::placeholder': {
              color: isDark ? '#64748B' : '#94A3B8',
              opacity: 1,
            },
          },
          inputSizeSmall: {
            padding: '9px 12px',
          },
          inputAdornedStart: {
            paddingLeft: 0,
          },
          inputAdornedEnd: {
            paddingRight: 0,
          },
        },
      },
      MuiInputAdornment: {
        styleOverrides: {
          root: {
            color: textSecondary,
            display: 'flex',
            alignItems: 'center',
          },
          positionStart: {
            marginRight: 8,
          },
        },
      },
      MuiMenu: {
        defaultProps: { disableScrollLock: true },
      },
      MuiDialog: {
        defaultProps: { disableScrollLock: true },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            marginLeft: 2,
            marginTop: 3,
            fontSize: '0.78rem',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            backgroundImage: isDark
              ? 'linear-gradient(145deg, rgba(30, 41, 59, 0.92) 0%, rgba(15, 23, 42, 0.92) 100%)'
              : 'none',
            backdropFilter: isDark ? 'blur(12px)' : 'none',
            border: `1px solid ${border}`,
            boxShadow: isDark
              ? '0 2px 12px rgba(0, 0, 0, 0.25)'
              : '0 1px 3px rgba(15, 23, 42, 0.05)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: isDark
              ? 'linear-gradient(145deg, rgba(30, 41, 59, 0.92) 0%, rgba(15, 23, 42, 0.92) 100%)'
              : 'none',
            backdropFilter: isDark ? 'blur(12px)' : 'none',
          },
          rounded: {
            borderRadius: 14,
          },
          outlined: {
            borderColor: border,
            boxShadow: isDark
              ? '0 2px 10px rgba(0, 0, 0, 0.2)'
              : '0 1px 3px rgba(15, 23, 42, 0.04)',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            padding: '12px 16px',
            borderColor: border,
          },
          head: {
            color: textSecondary,
            fontWeight: 600,
            fontSize: '0.8rem',
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.55)' : '#F8FAFC',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            fontSize: '0.875rem',
            textTransform: 'none',
            minHeight: 36,
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            color: primaryMain,
            '&:hover': {
              color: primaryDark,
            },
          },
        },
      },
    },
  });
}

const theme = createAppTheme('light');

export default theme;
