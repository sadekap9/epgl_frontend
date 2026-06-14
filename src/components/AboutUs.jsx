import { Box, Container, Grid, Typography, Card, CardContent, Button, Avatar } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import foundationLogo from '../assets/logos/EPG Foundation For Development.png';

const timeline = [
  {
    year: '1984',
    title: 'The Genesis',
    desc: 'Founded in Navrangpura, Ahmedabad as a pioneering sustainability consultancy.',
  },
  {
    year: '1994',
    title: 'Industrial Forestry & Water Entry',
    desc: 'Launched multi-million tree reforestation in Chittorgarh, Rajasthan — guaranteeing 95% survival. Entered water sector for rural safe drinking water.',
  },
  {
    year: '1998',
    title: 'The Circular Water Breakthrough',
    desc: 'Pioneered community RO plants where wastewater finances upkeep via local car washes & laundromats. Zero waste. Zero charity dependence.',
  },
  {
    year: '2008',
    title: 'Global Validation',
    desc: "EPGL's self-sustaining social entrepreneurship model recognized by Santa Clara University, California.",
  },
  {
    year: '2018+',
    title: 'Enterprise Scale',
    desc: "Nationwide infrastructure partners managing core utilities for India's dominant banking & industrial networks.",
  },
];

const gradientTextAmber = {
  background: 'linear-gradient(135deg, #d4a843, #e8c86a)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export default function AboutUs() {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        pt: { xs: 8, md: 11 },
        pb: { xs: 4, md: 6 },
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background gradients */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(212, 168, 67, 0.02) 0%, transparent 70%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <Box className="reveal" sx={{ mb: { xs: 5, md: 7 }, maxWidth: 800 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              px: 2,
              py: 0.75,
              borderRadius: '100px',
              border: '1px solid rgba(212, 168, 67, 0.15)',
              backgroundColor: 'rgba(212, 168, 67, 0.05)',
              color: '#b78a2a',
              fontSize: '0.75rem',
              fontWeight: 700,
              mb: 2,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              boxShadow: '0 2px 8px rgba(212, 168, 67, 0.04)',
            }}
          >
            Our Legacy
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.1rem', sm: '2.5rem', md: '2.85rem' },
              fontWeight: 900,
              mb: 3,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Over 40 Years of <Box component="span" sx={gradientTextAmber}>Ground Truth.</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#475569',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              lineHeight: 1.75,
            }}
          >
            EPGL bridges the gap between corporate efficiency and environmental survival.
            Operating via a highly synchronized dual engine — <strong>EPG Limited</strong> (commercial execution)
            and the <strong>Foundation for Development</strong> (NGO trust for localized intervention) —
            we turn corporate mandates into self-funding community assets.
          </Typography>
        </Box>

        {/* Dual Engine Cards */}
        <Grid container spacing={3.5} sx={{ mb: 8 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              className="reveal reveal-delay-1"
              sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid rgba(15, 23, 42, 0.07)',
                backgroundColor: 'rgba(255, 255, 255, 0.75)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.03)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #2ecc71, #27ae60)',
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
                    boxShadow: '0 8px 20px rgba(46, 204, 113, 0.12)',
                  },
                },
              }}
            >
              <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box
                  className="icon-box"
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(46, 204, 113, 0.06)',
                    color: '#2ecc71',
                    fontSize: '1.4rem',
                    mb: 3,
                    border: '1px solid rgba(255, 255, 255, 0.8)',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.01)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  ⚡
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, fontSize: '1.25rem', color: '#0f172a' }}>
                  EPG Limited
                </Typography>
                <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6, fontSize: '0.875rem' }}>
                  Commercial execution arm driving B2B hydration, private forestry, and industrial-scale infrastructure
                  deployment across 22 states.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              className="reveal reveal-delay-2"
              sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid rgba(15, 23, 42, 0.07)',
                backgroundColor: 'rgba(255, 255, 255, 0.75)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.03)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #d4a843, #b78a2a)',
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
                    boxShadow: '0 8px 20px rgba(212, 168, 67, 0.12)',
                  },
                },
              }}
            >
              <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box
                  className="icon-box"
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(212, 168, 67, 0.03)',
                    mb: 3,
                    border: '1px solid rgba(255, 255, 255, 0.8)',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.01)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    p: 0.5,
                  }}
                >
                  <Box
                    component="img"
                    src={foundationLogo}
                    alt="EPG Foundation for Development"
                    sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, fontSize: '1.25rem', color: '#0f172a' }}>
                  Foundation for Development
                </Typography>
                <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6, fontSize: '0.875rem' }}>
                  NGO trust enabling localized community intervention — from circular-economy water grids to stray animal
                  welfare programs.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Timeline Section (Full-Width Dark Section) */}
      <Box
        sx={{
          backgroundColor: '#0d1117',
          py: { xs: 8, md: 12 },
          position: 'relative',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          mb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '1.8rem', md: '2.4rem' },
              mb: 6,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              textAlign: 'center',
            }}
          >
            Our Journey: <Box component="span" sx={gradientTextAmber}>A Timeline of Innovation</Box>
          </Typography>

          <Box
            sx={{
              position: 'relative',
              pl: 0,
              '&::before': {
                content: '""',
                position: 'absolute',
                left: { xs: '16px', md: '50%' },
                transform: { xs: 'none', md: 'translateX(-50%)' },
                top: 24,
                bottom: 24,
                width: 2,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            {timeline.map((item, i) => (
              <Box
                key={i}
                className={`reveal reveal-delay-${(i % 4) + 1}`}
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  mb: { xs: 6, md: 8 },
                  '&:last-child': { mb: 0 },
                  pl: { xs: 5, md: 0 },
                  '&:hover .timeline-dot': {
                    borderColor: '#d4a843',
                    backgroundColor: '#d4a843',
                    transform: 'translateX(-50%) scale(1.3)',
                    boxShadow: '0 0 0 6px rgba(212, 168, 67, 0.25)',
                  },
                  '&:hover .timeline-card': {
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    borderColor: 'rgba(212, 168, 67, 0.4)',
                    boxShadow: '0 15px 35px -10px rgba(212, 168, 67, 0.15)',
                    transform: {
                      xs: 'translateX(6px)',
                      md: i % 2 === 0 ? 'translateX(-8px)' : 'translateX(8px)',
                    },
                  },
                }}
              >
                {/* Timeline Dot */}
                <Box
                  className="timeline-dot"
                  sx={{
                    position: 'absolute',
                    left: { xs: '16px', md: '50%' },
                    top: { xs: '24px', md: '50%' },
                    transform: {
                      xs: 'translateX(-50%)',
                      md: 'translate(-50%, -50%)',
                    },
                    transformOrigin: 'center',
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: '#0d1117',
                    border: '3px solid rgba(212, 168, 67, 0.4)',
                    boxShadow: '0 0 0 3px rgba(212, 168, 67, 0.1)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    zIndex: 3,
                  }}
                />

                {/* Left Side */}
                {i % 2 === 0 ? (
                  /* Card on Left */
                  <Box
                    className="timeline-card"
                    sx={{
                      width: { xs: '100%', md: 'calc(50% - 40px)' },
                      p: 3.5,
                      borderRadius: '24px',
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.07)',
                      backdropFilter: 'blur(12px)',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="span"
                      sx={{
                        fontWeight: 850,
                        fontSize: '0.95rem',
                        color: '#d4a843',
                        display: 'inline-flex',
                        alignItems: 'center',
                        px: 1.5,
                        py: 0.25,
                        borderRadius: '100px',
                        border: '1px solid rgba(212, 168, 67, 0.3)',
                        backgroundColor: 'rgba(212, 168, 67, 0.08)',
                        mb: 1.5,
                        width: 'fit-content',
                      }}
                    >
                      {item.year}
                    </Typography>
                    <Typography
                      variant="h6"
                      component="h4"
                      sx={{
                        fontWeight: 800,
                        fontSize: '1.15rem',
                        mb: 1,
                        color: '#ffffff',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#cbd5e1', lineHeight: 1.6, fontSize: '0.875rem' }}>
                      {item.desc}
                    </Typography>
                  </Box>
                ) : (
                  /* Faint Year on Left */
                  <Box
                    sx={{
                      width: { xs: '100%', md: 'calc(50% - 40px)' },
                      display: { xs: 'none', md: 'flex' },
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      pr: 6,
                    }}
                  >
                    <Typography
                      variant="h1"
                      sx={{
                        fontWeight: 900,
                        fontSize: '7rem',
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        userSelect: 'none',
                        fontFamily: '"Outfit", sans-serif',
                        letterSpacing: '-0.04em',
                        lineHeight: 1,
                      }}
                    >
                      {item.year}
                    </Typography>
                  </Box>
                )}

                {/* Right Side */}
                {i % 2 === 0 ? (
                  /* Faint Year on Right */
                  <Box
                    sx={{
                      width: { xs: '100%', md: 'calc(50% - 40px)' },
                      display: { xs: 'none', md: 'flex' },
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      pl: 6,
                    }}
                  >
                    <Typography
                      variant="h1"
                      sx={{
                        fontWeight: 900,
                        fontSize: '7rem',
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        userSelect: 'none',
                        fontFamily: '"Outfit", sans-serif',
                        letterSpacing: '-0.04em',
                        lineHeight: 1,
                      }}
                    >
                      {item.year}
                    </Typography>
                  </Box>
                ) : (
                  /* Card on Right */
                  <Box
                    className="timeline-card"
                    sx={{
                      width: { xs: '100%', md: 'calc(50% - 40px)' },
                      p: 3.5,
                      borderRadius: '24px',
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.07)',
                      backdropFilter: 'blur(12px)',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="span"
                      sx={{
                        fontWeight: 850,
                        fontSize: '0.95rem',
                        color: '#d4a843',
                        display: 'inline-flex',
                        alignItems: 'center',
                        px: 1.5,
                        py: 0.25,
                        borderRadius: '100px',
                        border: '1px solid rgba(212, 168, 67, 0.3)',
                        backgroundColor: 'rgba(212, 168, 67, 0.08)',
                        mb: 1.5,
                        width: 'fit-content',
                      }}
                    >
                      {item.year}
                    </Typography>
                    <Typography
                      variant="h6"
                      component="h4"
                      sx={{
                        fontWeight: 800,
                        fontSize: '1.15rem',
                        mb: 1,
                        color: '#ffffff',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#cbd5e1', lineHeight: 1.6, fontSize: '0.875rem' }}>
                      {item.desc}
                    </Typography>
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Leadership Section */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, mb: 0 }}>
        <Grid container spacing={4} alignItems="stretch">
          {/* Card 1 (Profile) */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Card
              className="reveal"
              sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid rgba(15, 23, 42, 0.08)',
                backgroundColor: '#ffffff',
                boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.05)',
                p: 4,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.08)',
                  borderColor: 'rgba(212, 168, 67, 0.25)',
                },
              }}
            >
              {/* SVG Avatar Container */}
              <Box
                sx={{
                  width: 160,
                  height: 160,
                  mb: 3,
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    inset: -6,
                    borderRadius: '50%',
                    border: '2px dashed rgba(212, 168, 67, 0.25)',
                    animation: 'spin 25s linear infinite',
                  },
                  '@keyframes spin': {
                    '100%': { transform: 'rotate(360deg)' },
                  },
                }}
              >
                <Box
                  component="svg"
                  width="100%"
                  height="100%"
                  viewBox="0 0 160 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  sx={{ borderRadius: '50%', overflow: 'hidden' }}
                >
                  <defs>
                    <radialGradient id="avatarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(212, 168, 67, 0.2)" />
                      <stop offset="100%" stopColor="rgba(212, 168, 67, 0)" />
                    </radialGradient>
                    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#475569" />
                      <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="tieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e8c86a" />
                      <stop offset="100%" stopColor="#b78a2a" />
                    </linearGradient>
                  </defs>
                  
                  <circle cx="80" cy="80" r="75" fill="url(#avatarGlow)" />
                  <circle cx="80" cy="80" r="65" fill="url(#bgGrad)" stroke="rgba(212, 168, 67, 0.15)" strokeWidth="1.5" />
                  <circle cx="80" cy="65" r="30" fill="rgba(212, 168, 67, 0.08)" />
                  
                  {/* Suit */}
                  <path d="M42 135 C 42 108, 62 100, 80 100 C 98 100, 118 108, 118 135" fill="url(#suitGrad)" />
                  {/* Shirt */}
                  <path d="M68 100 L 80 118 L 92 100 Z" fill="#ffffff" />
                  {/* Tie */}
                  <path d="M77 113 L 83 113 L 85 138 L 80 144 L 75 138 Z" fill="url(#tieGrad)" />
                  {/* Neck */}
                  <path d="M72 82 C 72 96, 88 96, 88 82" fill="#e2e8f0" />
                  {/* Face */}
                  <circle cx="80" cy="62" r="23" fill="#cbd5e1" />
                  
                  {/* Glasses */}
                  <rect x="66" y="57" width="11" height="7" rx="1.5" stroke="#d4a843" strokeWidth="1.2" fill="rgba(255,255,255,0.15)" />
                  <rect x="83" y="57" width="11" height="7" rx="1.5" stroke="#d4a843" strokeWidth="1.2" fill="rgba(255,255,255,0.15)" />
                  <line x1="77" y1="60" x2="83" y2="60" stroke="#d4a843" strokeWidth="1.2" />
                  
                  {/* Hair / Beard */}
                  <path d="M57 62 C 57 47, 63 39, 80 39 C 97 39, 103 47, 103 62" stroke="#f1f5f9" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M69 82 C 74 87, 86 87, 91 82" stroke="#f1f5f9" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </Box>
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  fontSize: '1.6rem',
                  color: '#0f172a',
                  letterSpacing: '-0.02em',
                  mb: 0.5,
                }}
              >
                Deepinder Mohan
              </Typography>
              
              <Typography
                variant="subtitle2"
                sx={{
                  color: '#d4a843',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  fontSize: '0.8rem',
                  mb: 3,
                }}
              >
                Chief Executive Officer
              </Typography>

              <Box sx={{ width: '100%', height: '1px', bgcolor: 'rgba(15, 23, 42, 0.06)', mb: 3 }} />

              <Button
                variant="outlined"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<LinkedInIcon />}
                sx={{
                  py: 1.25,
                  px: 3.5,
                  borderRadius: '12px',
                  borderColor: 'rgba(15, 23, 42, 0.12)',
                  color: '#0f172a',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  width: '100%',
                  textTransform: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#2ecc71',
                    backgroundColor: 'rgba(46, 204, 113, 0.04)',
                    color: '#27ae60',
                  },
                }}
              >
                Connect on LinkedIn
              </Button>
            </Card>
          </Grid>

          {/* Card 2 (Credentials) */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Card
              className="reveal"
              sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid rgba(15, 23, 42, 0.08)',
                backgroundColor: '#ffffff',
                boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.05)',
                p: { xs: 4, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box>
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
                    mb: 3,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  Executive Credentials
                </Box>
                
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 850,
                    fontSize: '1.25rem',
                    color: '#0f172a',
                    letterSpacing: '-0.02em',
                    mb: 2,
                  }}
                >
                  Academic & Leadership Background
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#475569',
                    lineHeight: 1.7,
                    fontSize: '0.9rem',
                    mb: 4,
                  }}
                >
                  Linking local, ground-level resource challenges with global technical expertise. Over four decades of impact building self-sustaining utilities and forestry models across India.
                </Typography>

                {/* Credentials Mini-Timeline */}
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3.5,
                    position: 'relative',
                    pl: 3.5,
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: '6px',
                      top: '8px',
                      bottom: '8px',
                      width: '2px',
                      backgroundColor: 'rgba(15, 23, 42, 0.08)',
                    },
                  }}
                >
                  {[
                    {
                      year: '1978',
                      inst: 'Punjab Agricultural University (PAU)',
                      desc: 'B.Sc. in Agricultural Engineering. Groundwork in hydrology and local resource conservation.',
                    },
                    {
                      year: '1982',
                      inst: 'Indian Institute of Management, Ahmedabad (IIM-A)',
                      desc: 'MBA / PGDM. Core execution strategies for scaling B2B networks and community systems.',
                    },
                    {
                      year: '2008',
                      inst: 'Santa Clara University (SCU)',
                      desc: 'Social Entrepreneurship Study. Validated and digitized the circular water-waste financing model.',
                    },
                  ].map((edu, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(4px)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          left: '-34px',
                          top: '5px',
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: '#ffffff',
                          border: '3px solid #d4a843',
                          boxShadow: '0 2px 6px rgba(212, 168, 67, 0.3)',
                        }}
                      />
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 850,
                          color: '#d4a843',
                          fontSize: '0.85rem',
                          letterSpacing: '0.02em',
                          mb: 0.5,
                        }}
                      >
                        {edu.year} — {edu.inst}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.825rem', lineHeight: 1.5 }}>
                        {edu.desc}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Quote Box */}
              <Box
                sx={{
                  mt: 4,
                  p: 2.5,
                  borderRadius: '16px',
                  backgroundColor: 'rgba(212, 168, 67, 0.04)',
                  borderLeft: '4px solid #d4a843',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontStyle: 'italic',
                    color: '#475569',
                    lineHeight: 1.6,
                    fontSize: '0.85rem',
                  }}
                >
                  "Real sustainability is not about charity. It's about designing circular utility models that empower local communities while meeting strict corporate mandates."
                </Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
