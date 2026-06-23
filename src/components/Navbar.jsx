import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Container,
  useTheme,
  useMediaQuery,
  SvgIcon,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ApartmentIcon from '@mui/icons-material/Apartment';

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  // { label: 'TRUST', href: '#trust' },
  { label: 'PARTNERS', href: '#partners' },
  { label: 'CONTACT US', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const drawerContent = (
    <Box sx={{ width: 280, p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <ApartmentIcon sx={{ fontSize: 32, color: '#000000' }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: -0.5 }}>
            EPGL
          </Typography>
        </Box>
        <IconButton onClick={() => setMobileOpen(false)}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ flex: 1 }}>
        {navLinks.map((link) => (
          <ListItem disablePadding key={link.href} sx={{ mb: 1.5 }}>
            <ListItemButton
              onClick={(e) => handleNavClick(e, link.href)}
              sx={{
                borderRadius: 2,
                color: 'text.primary',
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: 'rgba(46, 204, 113, 0.08)',
                  color: 'primary.main',
                },
              }}
            >
              <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 500 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={(e) => handleNavClick(e, '#service-request')}
        sx={{ mt: 'auto', py: 1.5 }}
      >
        Service Request
      </Button>
    </Box>
  );

  return (
    <AppBar
      position="fixed"
      sx={{
        background: '#ffffff',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        boxShadow: scrolled ? '0 10px 30px -10px rgba(0,0,0,0.08)' : '0 4px 20px -10px rgba(0,0,0,0.04)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        py: scrolled ? 0.5 : 1,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Box
            component="a"
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              gap: 1.5,
              cursor: 'pointer',
            }}
          >
            <ApartmentIcon sx={{ fontSize: 38, color: '#000000', transition: 'font-size 0.3s' }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
              <Typography variant="h6" sx={{ fontWeight: 850, color: 'text.primary', letterSpacing: -0.5, fontSize: '1.25rem' }}>
                EPGL
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.65rem', letterSpacing: '0.05em' }}>
                SUSTAINABILITY. ENGINEERED.
              </Typography>
            </Box>
          </Box>

          {/* Desktop Nav Links */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 650,
                    fontSize: '0.82rem',
                    letterSpacing: '0.04em',
                    px: 1.25,
                    py: 0.75,
                    '&:hover': {
                      color: 'primary.main',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                variant="contained"
                color="primary"
                onClick={(e) => handleNavClick(e, '#service-request')}
                sx={{
                  ml: 1.5,
                  px: 2,
                  py: 1,
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  boxShadow: '0 4px 14px rgba(46, 204, 113, 0.25)',
                  '&:hover': {
                    boxShadow: '0 6px 20px rgba(46, 204, 113, 0.35)',
                    backgroundColor: 'primary.dark',
                  },
                }}
              >
                REQUEST AUDIT
              </Button>
            </Box>
          )}

          {/* Hamburger Icon */}
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => setMobileOpen(true)}
              sx={{ color: 'text.primary' }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </Container>

      {/* Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        {drawerContent}
      </Drawer>
    </AppBar>
  );
}
