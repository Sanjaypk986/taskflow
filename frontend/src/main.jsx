import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, styled } from '@mui/material/styles';
import { MaterialDesignContent, SnackbarProvider } from 'notistack';
import './index.css';
import App from './App.jsx';
import theme from './themes/theme.js';

// Style notistack popups so they match the TaskFlow MUI theme.
const StyledSnackbar = styled(MaterialDesignContent)(({ theme: muiTheme }) => ({
  fontFamily: muiTheme.typography.fontFamily,
  fontSize: '0.875rem',
  fontWeight: 500,
  borderRadius: `${muiTheme.shape.borderRadius}px`,
  boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.14)',
  '&.notistack-MuiContent-success': {
    backgroundColor: '#16A34A',
    color: '#FFFFFF',
  },
  '&.notistack-MuiContent-error': {
    backgroundColor: '#DC2626',
    color: '#FFFFFF',
  },
}));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider
        maxSnack={3}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        Components={{
          success: StyledSnackbar,
          error: StyledSnackbar,
        }}
      >
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SnackbarProvider>
    </ThemeProvider>
  </StrictMode>,
);
