import { Box, Container, Grid, Typography, Link, Divider, Stack } from '@mui/material';
import logo from '../assets/logos/EPGL LOGO.png';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Trust & Clients', href: '#trust' },
  { label: 'Partnership Pathways', href: '#partners' },
  { label: 'Service Request', href: '#service-request' },
];

const services = [
  'B2B Water-as-a-Service',
  'Private Forestry & Landscaping',
  'Community RO Plants',
  'Solar Street Lighting',
  'Rainwater Harvesting',
  'CSR Infrastructure',
];

const footprints = [
  'Maharashtra', 'Rajasthan', 'Madhya Pradesh',
  'Delhi NCR', 'Karnataka', 'Uttarakhand',
  'Arunachal Pradesh', 'Gujarat',
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#090d16',
        color: '#94a3b8',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative ambient light */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: '10%',
          width: '350px',
          height: '150px',
          background: 'radial-gradient(ellipse at bottom, rgba(46, 204, 113, 0.04) 0%, transparent 70%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Main Footer Info */}
      <Box sx={{ py: { xs: 8, md: 10 }, position: 'relative', zIndex: 2 }}>
        <Container maxWidth="lg">
          <Grid container spacing={5}>
            {/* Brand Column */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                  <img
                    src={logo}
                    alt="EPGL Logo"
                    style={{
                      height: 44,
                      filter: 'invert(1)', // Convert black logo to white line art
                    }}
                  />
                  <Box sx={{ lineHeight: 1.1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', fontSize: '1.2rem' }}>
                      EPGL
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.03em' }}>
                      Environment Planning Group Limited
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" sx={{ color: '#94a3b8', lineHeight: 1.7, maxWidth: 380, mb: 4, fontSize: '0.9rem' }}>
                  Engineering Industrial Sustainability. Nurturing Ecosystems. Since 1984.
                </Typography>

                <Stack spacing={3}>
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 800,
                        display: 'block',
                        mb: 0.5,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontSize: '0.72rem',
                      }}
                    >
                      Headquarters
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.9rem' }}>
                      Navrangpura, Ahmedabad, Gujarat
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 800,
                        display: 'block',
                        mb: 0.5,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontSize: '0.72rem',
                      }}
                    >
                      Operations Hub
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.9rem' }}>
                      Gwal Pahadi, Gurgaon, Delhi NCR
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Grid>

            {/* Quick Links */}
            <Grid size={{ xs: 6, sm: 4, lg: 2.3 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 900,
                  mb: 3.5,
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  letterSpacing: '0.06em',
                  fontSize: '0.8rem',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -6,
                    left: 0,
                    width: '20px',
                    height: '2px',
                    backgroundColor: 'primary.main',
                  }
                }}
              >
                Quick Links
              </Typography>
              <Stack spacing={1.75}>
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    sx={{
                      color: '#94a3b8',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      display: 'inline-block',
                      width: 'fit-content',
                      transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      '&:hover': {
                        color: 'primary.main',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Grid>

            {/* Services */}
            <Grid size={{ xs: 6, sm: 4, lg: 2.3 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 900,
                  mb: 3.5,
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  letterSpacing: '0.06em',
                  fontSize: '0.8rem',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -6,
                    left: 0,
                    width: '20px',
                    height: '2px',
                    backgroundColor: 'primary.main',
                  }
                }}
              >
                Services
              </Typography>
              <Stack spacing={1.75}>
                {services.map((s, i) => (
                  <Typography
                    key={i}
                    variant="body2"
                    sx={{
                      color: '#94a3b8',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      transition: 'color 0.2s ease',
                      '&:hover': {
                        color: '#ffffff',
                      }
                    }}
                  >
                    {s}
                  </Typography>
                ))}
              </Stack>
            </Grid>

            {/* Core Footprints */}
            <Grid size={{ xs: 12, sm: 4, lg: 2.4 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 900,
                  mb: 3.5,
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  letterSpacing: '0.06em',
                  fontSize: '0.8rem',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -6,
                    left: 0,
                    width: '20px',
                    height: '2px',
                    backgroundColor: 'primary.main',
                  }
                }}
              >
                Core Footprints
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {footprints.map((f, i) => (
                  <Box
                    key={i}
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '100px',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      color: '#cbd5e1',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      '&:hover': {
                        borderColor: 'primary.main',
                        color: '#ffffff',
                        backgroundColor: 'rgba(46, 204, 113, 0.08)',
                        boxShadow: '0 4px 12px rgba(46, 204, 113, 0.1)',
                        transform: 'translateY(-1px)',
                      }
                    }}
                  >
                    {f}
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.06)' }} />

      {/* Bottom Copyright Bar */}
      <Box sx={{ py: 4.5, px: 2, position: 'relative', zIndex: 2 }}>
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column-reverse', sm: 'row' }}
            spacing={2.5}
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, fontSize: '0.8rem' }}>
              © 2026 Environment Planning Group Limited. Near-Zero Waste Infrastructural Excellence.
            </Typography>
            <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
              <Link
                href="#partners"
                onClick={(e) => handleClick(e, '#partners')}
                sx={{
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  transition: 'color 0.2s ease',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                Work With Us
              </Link>
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.12)' }}>
                |
              </Typography>
              <Link
                href="#contact"
                onClick={(e) => handleClick(e, '#contact')}
                sx={{
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  transition: 'color 0.2s ease',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                Partner with the Foundation
              </Link>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
