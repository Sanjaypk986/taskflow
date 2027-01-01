import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode = 'light') {
  const isDark = mode === 'dark';

  const bgDefault = isDark ? '#0F172A' : '#F8FAFC';
  const bgPaper = isDark ? '#1E293B' : '#FFFFFF';
  const textPrimary = isDark ? '#F1F5F9' : '#1E293B';
  const textSecondary = isDark ? '#94A3B8' : '#64748B';
  const border = isDark ? '#334155' : '#E2E8F0';
  const borderHover = isDark ? '#475569' : '#CBD5E1';
  const primaryMain = isDark ? '#818CF8' : '#4F46E5';
  const primaryDark = isDark ? '#6366F1' : '#4338CA';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: primaryMain,
        dark: primaryDark,
        light: isDark ? '#A5B4FC' : '#6366F1',
        contrastText: isDark ? '#0F172A' : '#FFFFFF',
      },
      secondary: {
        main: isDark ? '#A78BFA' : '#7C3AED',
        dark: isDark ? '#8B5CF6' : '#6D28D9',
        light: isDark ? '#C4B5FD' : '#8B5CF6',
        contrastText: isDark ? '#0F172A' : '#FFFFFF',
      },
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
      borderRadius: 10,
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
          },
          body: {
            backgroundColor: bgDefault,
            color: textPrimary,
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '10px 20px',
            minHeight: 42,
            transition: 'background-color 180ms ease, box-shadow 180ms ease',
          },
          containedPrimary: {
            boxShadow: '0 1px 2px rgba(79, 70, 229, 0.25)',
            '&:hover': {
              backgroundColor: primaryDark,
              boxShadow: '0 6px 16px rgba(79, 70, 229, 0.25)',
            },
          },
          outlined: {
            borderColor: border,
            color: textPrimary,
            '&:hover': {
              borderColor: borderHover,
              backgroundColor: isDark ? 'rgba(148, 163, 184, 0.08)' : '#F8FAFC',
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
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
              boxShadow: isDark
                ? '0 0 0 3px rgba(129, 140, 248, 0.2)'
                : '0 0 0 3px rgba(79, 70, 229, 0.14)',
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
            borderRadius: 12,
            backgroundImage: 'none',
            border: `1px solid ${border}`,
            boxShadow: isDark
              ? '0 1px 3px rgba(0, 0, 0, 0.25)'
              : '0 1px 3px rgba(15, 23, 42, 0.04)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          rounded: {
            borderRadius: 12,
          },
          outlined: {
            borderColor: border,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: border,
          },
          head: {
            color: textSecondary,
            fontWeight: 600,
            fontSize: '0.825rem',
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : '#F8FAFC',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            fontSize: '0.9rem',
            textTransform: 'none',
            minHeight: 38,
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
