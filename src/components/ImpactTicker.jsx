import { useState, useEffect, useRef } from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

const stats = [
  { value: 9153, suffix: '+', label: 'Corporate Branches', icon: '🏢' },
  { value: 5001311, suffix: '+', label: 'Trees Managed', icon: '🌳' },
  { value: 5000, suffix: '+', label: 'Community RO Plants', icon: '💧' },
  { value: 600, suffix: '+', label: 'CSR Communities', icon: '🤝' },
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
              <Typography sx={{ fontSize: '1.4rem', mb: 0.5, lineHeight: 1 }}>
                {stat.icon}
              </Typography>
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
