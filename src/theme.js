import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2ecc71', // Green
      dark: '#27ae60',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#3498db', // Blue
      dark: '#2980b9',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#d4a843', // Amber
      dark: '#b78a2a',
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff',
      paper: '#f9fafb',
    },
    text: {
      primary: '#111827',
      secondary: '#4b5563',
      disabled: '#9ca3af',
    },
    divider: '#e5e7eb',
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 800,
      color: '#111827',
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
      color: '#111827',
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
      color: '#111827',
      lineHeight: 1.25,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
      color: '#111827',
    },
    h5: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 500,
      color: '#111827',
    },
    h6: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 500,
      color: '#111827',
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      lineHeight: 1.7,
      color: '#4b5563',
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      lineHeight: 1.6,
      color: '#4b5563',
    },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 24px',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: '1px solid #e5e7eb',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        },
      },
    },
  },
});

export const globalStyles = {
  ':root': {
    // CSS Custom Properties mapped to light mode design
    '--epgl-black': '#ffffff',
    '--epgl-charcoal': '#f9fafb',
    '--epgl-slate': '#f3f4f6',
    '--epgl-surface': '#e5e7eb',
    '--epgl-border': '#d1d5db',
    '--epgl-border-light': '#e5e7eb',

    '--epgl-text-muted': '#6b7280',
    '--epgl-text': '#374151',
    '--epgl-text-bright': '#111827',
    '--epgl-white': '#111827',
    '--epgl-pure-white': '#ffffff',

    '--epgl-green': '#2ecc71',
    '--epgl-green-dark': '#27ae60',
    '--epgl-green-glow': 'rgba(46, 204, 113, 0.08)',
    '--epgl-green-border': 'rgba(46, 204, 113, 0.2)',

    '--epgl-blue': '#3498db',
    '--epgl-blue-dark': '#2980b9',
    '--epgl-blue-glow': 'rgba(52, 152, 219, 0.08)',
    '--epgl-blue-border': 'rgba(52, 152, 219, 0.2)',

    '--epgl-amber': '#d4a843',
    '--epgl-amber-dark': '#b78a2a',
    '--epgl-amber-glow': 'rgba(212, 168, 67, 0.08)',
    '--epgl-amber-border': 'rgba(212, 168, 67, 0.2)',

    '--epgl-red': '#ef4444',

    '--font-heading': "'Outfit', sans-serif",
    '--font-body': "'Inter', sans-serif",

    '--transition-fast': '0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '--transition-base': '0.35s cubic-bezier(0.4, 0, 0.2, 1)',
    '--transition-slow': '0.6s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  html: {
    scrollBehavior: 'smooth',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
    textRendering: 'optimizeLegibility',
    msOverflowStyle: 'none',
    scrollbarWidth: 'none',
  },
  body: {
    margin: 0,
    padding: 0,
    backgroundColor: '#ffffff',
    color: '#374151',
    fontFamily: "'Inter', sans-serif",
    overflowX: 'hidden',
  },
  '.reveal': {
    opacity: 0,
    transform: 'translateY(30px)',
    transition: 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  '.reveal.visible': {
    opacity: 1,
    transform: 'translateY(0)',
  },
  '.reveal-delay-1': { transitionDelay: '0.1s' },
  '.reveal-delay-2': { transitionDelay: '0.2s' },
  '.reveal-delay-3': { transitionDelay: '0.3s' },
  '.reveal-delay-4': { transitionDelay: '0.4s' },
  '.section-divider': {
    width: '100%',
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #ced4da, transparent)',
    margin: 0,
  },
  '.gradient-text': {
    background: 'linear-gradient(135deg, #2ecc71, #3498db)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  '.gradient-text--amber': {
    background: 'linear-gradient(135deg, #d4a843, #e8c86a)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  '::-webkit-scrollbar': {
    display: 'none',
  },
  '::selection': {
    background: 'rgba(46, 204, 113, 0.25)',
    color: '#111827',
  },
};
