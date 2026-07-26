import { createTheme } from '@mui/material/styles';

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0b5fff',
    },
    secondary: {
      main: '#ff7a18',
    },
    background: {
      default: '#f3f5f8',
      paper: '#ffffff',
    },
    text: {
      primary: '#142136',
      secondary: '#4c5a70',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Trebuchet MS", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: 0.2,
    },
    h6: {
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 10px 25px rgba(20, 33, 54, 0.1)',
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          transition: 'transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          boxShadow: '0 12px 28px rgba(20, 33, 54, 0.12)',
        },
      },
    },
  },
});
