import { Box, Container, Grid, Typography, Card, CardContent, Link } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import groLogo from '../assets/logos/GRO Logo.png';
import solarLogo from '../assets/logos/Off-Grid - Solar Street Lights.png';
import rainLogo from '../assets/logos/Rain Reap - Rainwater Harvesting.png';
import untamedLogo from '../assets/logos/Untamed - Tree Plantation & Landscaping.png';

const items = [
  {
    logo: null,
    icon: '💧',
    title: 'B2B Workplace Hydration',
    desc: 'Zero-CAPEX, high-tech integrated purification replacing unhygienic water jars across national branch networks.',
    accent: 'blue',
    color: '#3498db',
    bgColor: 'rgba(52, 152, 219, 0.06)',
  },
  {
    logo: untamedLogo,
    icon: null,
    title: 'Indie Landscape Forestry',
    desc: 'Turning vacant private plots into high-yielding timber and spice assets with 95% survival guarantee.',
    accent: 'green',
    color: '#2ecc71',
    bgColor: 'rgba(46, 204, 113, 0.06)',
  },
  {
    logo: groLogo,
    icon: null,
    title: 'Community RO Utilities',
    desc: 'Self-sustaining clean water grids that repurpose reject runoff into local micro-businesses. Zero waste.',
    accent: 'blue',
    color: '#3498db',
    bgColor: 'rgba(52, 152, 219, 0.06)',
  },
  {
    logo: null,
    icon: '☀️',
    title: 'Renewable Micro-Environments',
    desc: 'Solar illumination and flood-mitigating rainwater ponds designed for absolute coexistence.',
    accent: 'amber',
    color: '#d4a843',
    bgColor: 'rgba(212, 168, 67, 0.06)',
  },
];

export default function ExpertiseMatrix() {
  return (
    <Box
      component="section"
      id="expertise"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative subtle background shape */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(46, 204, 113, 0.03) 0%, rgba(52, 152, 219, 0.03) 50%, transparent 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <Box
          className="reveal"
          sx={{
            textAlign: 'center',
            maxWidth: 720,
            mx: 'auto',
            mb: { xs: 5, md: 7 },
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              px: 2,
              py: 0.75,
              borderRadius: '100px',
              border: '1px solid rgba(46, 204, 113, 0.15)',
              backgroundColor: 'rgba(46, 204, 113, 0.05)',
              color: '#2ecc71',
              fontSize: '0.75rem',
              fontWeight: 700,
              mb: 2,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              boxShadow: '0 2px 8px rgba(46, 204, 113, 0.05)',
            }}
          >
            Core Capabilities
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.1rem', sm: '2.5rem', md: '2.85rem' },
              fontWeight: 900,
              mb: 2,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Interactive Expertise Matrix
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#64748b',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              lineHeight: 1.6,
              maxWidth: '640px',
              mx: 'auto',
            }}
          >
            Four pillars of disruptive green infrastructure, each engineered for
            industrial-scale impact and absolute sustainability.
          </Typography>
        </Box>

        {/* Grid */}
        <Grid container spacing={3.5}>
          {items.map((item, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 6 }} key={i}>
              <Card
                className={`reveal reveal-delay-${i + 1}`}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: 'rgba(255, 255, 255, 0.75)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(15, 23, 42, 0.07)',
                  borderRadius: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.03)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${item.color}, ${item.color}bb)`,
                    opacity: 0,
                    transform: 'scaleX(0.2)',
                    transformOrigin: 'left',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  },
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.08)',
                    borderColor: 'rgba(15, 23, 42, 0.12)',
                    '&::before': {
                      opacity: 1,
                      transform: 'scaleX(1)',
                    },
                    '& .icon-box': {
                      transform: 'scale(1.08) translateY(-2px)',
                      boxShadow: `0 8px 20px ${item.bgColor}`,
                    },
                    '& .arrow-icon': {
                      transform: 'translateX(4px)',
                    },
                  },
                }}
              >
                <CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column', height: '100%', flexGrow: 1 }}>
                  {/* Icon Area */}
                  <Box
                    className="icon-box"
                    sx={{
                      width: item.logo ? 80 : 52,
                      height: 52,
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: item.bgColor,
                      mb: 3,
                      overflow: 'hidden',
                      p: item.logo ? 1.5 : 0,
                      border: '1px solid rgba(255, 255, 255, 0.8)',
                      boxShadow: `0 4px 10px rgba(0, 0, 0, 0.02)`,
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {item.logo ? (
                      <Box
                        component="img"
                        src={item.logo}
                        alt={item.title}
                        sx={{
                          width: 'auto',
                          height: 'auto',
                          maxWidth: '100%',
                          maxHeight: '24px', // Normalizes visual weight
                          objectFit: 'contain',
                          filter: 'brightness(0)',
                        }}
                      />
                    ) : (
                      <Typography sx={{ fontSize: '1.6rem', lineHeight: 1 }}>{item.icon}</Typography>
                    )}
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 800,
                      mb: 1.5,
                      fontSize: '1.15rem',
                      color: '#0f172a',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#475569',
                      mb: 3.5,
                      flexGrow: 1,
                      lineHeight: 1.6,
                      fontSize: '0.875rem',
                    }}
                  >
                    {item.desc}
                  </Typography>

                  {/* Learn More Link */}
                  <Link
                    href="#services"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      color: item.color,
                      textDecoration: 'none',
                      mt: 'auto',
                      width: 'fit-content',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        color: item.color,
                        opacity: 0.85,
                      },
                    }}
                  >
                    Learn More
                    <ArrowForwardIcon className="arrow-icon" sx={{ fontSize: '0.95rem', transition: 'transform 0.2s ease' }} />
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
