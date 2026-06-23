import { useState, useEffect, useRef } from 'react';
import { Box, Container, Grid, Typography, SvgIcon } from '@mui/material';

const ApartmentIcon = (props) => (
  <SvgIcon {...props}>
    <path d="M17 11V3H7v4H3v14h18V11h-4zm-8 8H5v-2h4v2zm0-4H5v-2h4v2zm0-4H5V9h4v2zm6 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V9h4v2zm0-4h-4V5h4v2zm6 12h-4v-2h4v2zm0-4h-4v-2h4v2z" />
  </SvgIcon>
);

const TreeIcon = (props) => (
  <SvgIcon {...props}>
    <path d="M17 12h2L12 2 5.05 12H7l-3.9 6h6.92v4h3.96v-4H21z" />
  </SvgIcon>
);

const WaterDropletIcon = (props) => (
  <SvgIcon {...props}>
    <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8M7.83 14c.37 0 .67.26.74.62.41 2.22 2.28 2.98 3.64 2.87.43-.02.79.32.79.75 0 .4-.32.73-.72.75-2.13.13-4.62-1.09-5.19-4.12-.08-.45.28-.87.74-.87" />
  </SvgIcon>
);

const HandshakeIcon = (props) => (
  <SvgIcon {...props}>
    <path d="M16.48 10.41c-.39.39-1.04.39-1.43 0l-4.47-4.46-7.05 7.04-.66-.63c-1.17-1.17-1.17-3.07 0-4.24l4.24-4.24c1.17-1.17 3.07-1.17 4.24 0L16.48 9c.39.39.39 1.02 0 1.41m.7-2.12c.78.78.78 2.05 0 2.83-1.27 1.27-2.61.22-2.83 0l-3.76-3.76-5.57 5.57c-.39.39-.39 1.02 0 1.41s1.02.39 1.42 0l4.62-4.62.71.71-4.62 4.62c-.39.39-.39 1.02 0 1.41s1.02.39 1.42 0l4.62-4.62.71.71-4.62 4.62c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l4.62-4.62.71.71-4.62 4.62c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l8.32-8.34c1.17-1.17 1.17-3.07 0-4.24l-4.24-4.24c-1.15-1.15-3.01-1.17-4.18-.06z" />
  </SvgIcon>
);

const stats = [
  { value: 9153, suffix: '+', label: 'Corporate Branches', icon: ApartmentIcon },
  { value: 5001311, suffix: '+', label: 'Trees Managed', icon: TreeIcon },
  { value: 5000, suffix: '+', label: 'Community RO Plants', icon: WaterDropletIcon },
  { value: 600, suffix: '+', label: 'CSR Communities', icon: HandshakeIcon },
];

function formatNumber(num) {
  return num.toLocaleString('en-IN');
}

function AnimatedNumber({ target, suffix, started }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const duration = 2200;

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [started, target]);

  return (
    <Typography
      variant="h3"
      component="span"
      sx={{
        fontWeight: 800,
        fontSize: { xs: '1.4rem', md: '1.75rem' },
        color: '#ffffff',
        letterSpacing: '-0.02em',
        lineHeight: 1.1,
      }}
    >
      {formatNumber(current)}
      {suffix}
    </Typography>
  );
}

export default function ImpactTicker() {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component="section"
      ref={ref}
      sx={{
        backgroundColor: '#0d1117',
        borderTop: '1px solid rgba(46, 204, 113, 0.15)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        py: { xs: 3, md: 3.5 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 3, md: 2 }} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          {stats.map((stat, i) => (
            <Grid
              item
              xs={6}
              md={3}
              key={i}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                borderRight: {
                  xs: 'none',
                  md: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                },
                px: { xs: 1, md: 3 },
              }}
            >
              <stat.icon
                sx={{
                  fontSize: '2rem',
                  color: '#ffffff',
                  opacity: 0.85,
                  mb: 1.5,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px) scale(1.1)',
                    opacity: 1,
                  },
                }}
              />
              <AnimatedNumber target={stat.value} suffix={stat.suffix} started={started} />
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  mt: 0.5,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {stat.label}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
