import { Box, Container, Grid, Typography } from '@mui/material';
import glaxoLogo from '../assets/GlaxoSmithKline.jpg';
import hindustanZincLogo from '../assets/hinustan zinc limited.jpg';
import iciciLogo from '../assets/icici.jpg';
import iimLogo from '../assets/iim ahmedabad.png';
import kotakLogo from '../assets/kotak.png';
import mudraLogo from '../assets/mudra institute.jpeg';
import arcelorLogo from '../assets/arcelor-mittal-logo-416x274.png';
import isroLogo from '../assets/isro.png';
import bsnlLogo from '../assets/bsnl.png';
import PublicIcon from '@mui/icons-material/Public';

const clients = [
  { name: 'MICA (Mudra Institute)', logo: mudraLogo },
  { name: 'ISRO Colony', logo: isroLogo },
  { name: 'BSNL Colony', logo: bsnlLogo },
  { name: 'IIM Ahmedabad', logo: iimLogo },
  { name: 'ICICI Bank', logo: iciciLogo },
  { name: 'Kotak Mahindra Bank', logo: kotakLogo },
  { name: 'Hindustan Zinc Limited', logo: hindustanZincLogo },
  { name: 'GlaxoSmithKline', logo: glaxoLogo },
  { name: 'ArcelorMittal', logo: arcelorLogo },
];

const alliances = [
  'Eureka Forbes Ltd',
  'Acumen Fund, New York',
  'Grassroots Business Fund, Washington',
  'WASMO, Govt. of Gujarat',
  'Cordaid, Switzerland',
];

const gradientTextAmber = {
  background: 'linear-gradient(135deg, #d4a843, #e8c86a)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

const T = {
  bg: '#ffffff',
  cardBg: '#f8fafc', // slate-50
  border: 'rgba(15, 23, 42, 0.08)',
  borderHover: 'rgba(15, 23, 42, 0.16)',
  amber: '#d4a843',
  amberLight: 'rgba(212, 168, 67, 0.04)',
  amberBorder: 'rgba(212, 168, 67, 0.15)',
  text: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#94a3b8',
  radius: '24px',
  radiusSm: '16px',
  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  font: '"Inter", -apple-system, sans-serif',
};

export default function TrustSection() {
  return (
    <Box component="section" id="trust" sx={{ py: { xs: 7, md: 10 }, backgroundColor: T.bg }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          className="reveal"
          sx={{
            textAlign: 'center',
            maxWidth: 720,
            mx: 'auto',
            mb: { xs: 6, md: 8 },
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              px: 2,
              py: 0.75,
              borderRadius: '100px',
              border: '1px solid rgba(212, 168, 67, 0.25)',
              backgroundColor: 'rgba(212, 168, 67, 0.08)',
              color: T.amber,
              fontSize: '0.72rem',
              fontWeight: 700,
              mb: 2.5,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontFamily: T.font,
            }}
          >
            Proven Footprint
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)',
              fontWeight: 800,
              mb: 2,
              color: T.text,
              letterSpacing: '-0.02em',
              fontFamily: T.font,
            }}
          >
            Institutional Trust & <Box component="span" sx={gradientTextAmber}>Decades of Operations</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: T.textSecondary,
              fontSize: 'clamp(0.85rem, 1vw, 0.95rem)',
              lineHeight: 1.6,
              maxWidth: '650px',
              mx: 'auto',
              fontFamily: T.font,
            }}
          >
            A proven track record of uncompromised service retention across India's most prestigious institutions.
          </Typography>
        </Box>

        {/* Clients Marquee (Elegant Clean Floating Logos) */}
        <Box
          className="reveal"
          sx={{
            width: '100%',
            overflow: 'hidden',
            py: 3,
            mb: 8,
            position: 'relative',
            // Soft fading effect on the edges
            '&::before, &::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              width: { xs: 60, md: 180 },
              height: '100%',
              zIndex: 2,
              pointerEvents: 'none',
            },
            '&::before': {
              left: 0,
              background: 'linear-gradient(to right, #ffffff, transparent)',
            },
            '&::after': {
              right: 0,
              background: 'linear-gradient(to left, #ffffff, transparent)',
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              width: 'max-content',
              animation: 'marquee 35s linear infinite',
              '@keyframes marquee': {
                '0%': { transform: 'translateX(0%)' },
                '100%': { transform: 'translateX(-50%)' },
              },
              '&:hover': {
                animationPlayState: 'paused',
              },
            }}
          >
            {/* Render the logos list twice for a seamless infinite loop */}
            {[...clients, ...clients].map((client, i) => (
              <Box
                key={i}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: { xs: 4, md: 6 },
                  width: { xs: 150, md: 195 },
                  height: 64,
                  transition: T.transition,
                }}
              >
                <Box
                  component="img"
                  src={client.logo}
                  alt={client.name}
                  sx={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    pointerEvents: 'none',
                    opacity: 0.85,
                    transition: T.transition,
                    '&:hover': {
                      opacity: 1,
                      transform: 'scale(1.05)',
                    },
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* Alliances Card Container */}
        <Box
          className="reveal"
          sx={{
            p: { xs: 4, md: 5 },
            borderRadius: T.radius,
            border: `1px solid ${T.border}`,
            backgroundColor: T.cardBg,
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, fontSize: '1.25rem', color: T.text, fontFamily: T.font, letterSpacing: '-0.01em' }}>
            Strategic Alliances
          </Typography>
          <Typography variant="body2" sx={{ color: T.textSecondary, mb: 4, maxWidth: 600, mx: 'auto', fontFamily: T.font }}>
            Validated by global development bodies and industry leaders.
          </Typography>

          <Grid container spacing={2.5} sx={{ justifyContent: 'center' }}>
            {alliances.map((ally, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i} sx={{ display: 'flex' }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    px: 3,
                    py: 2.25,
                    borderRadius: T.radiusSm,
                    border: '1.5px solid rgba(15, 23, 42, 0.05)',
                    backgroundColor: '#ffffff',
                    width: '100%',
                    transition: T.transition,
                    '&:hover': {
                      borderColor: T.amber,
                      backgroundColor: T.amberLight,
                      boxShadow: '0 4px 20px -5px rgba(212, 168, 67, 0.12)',
                      transform: 'translateY(-2px)',
                      '& .alliance-icon': {
                        transform: 'scale(1.1) rotate(10deg)',
                        color: T.amber,
                      }
                    },
                  }}
                >
                  <PublicIcon
                    className="alliance-icon"
                    sx={{
                      color: T.amber,
                      fontSize: '1.35rem',
                      flexShrink: 0,
                      transition: T.transition,
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      color: T.text,
                      textAlign: 'left',
                      lineHeight: 1.35,
                      fontSize: '0.85rem',
                      fontFamily: T.font,
                    }}
                  >
                    {ally}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
