import { Box, Typography, Button, Stack } from '@mui/material';
import canopyVideo from '../assets/canopyvideo.mp4';
import filterImg from '../assets/filter.png';

const gradientText = {
  background: 'linear-gradient(135deg, #2ecc71, #3498db)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

const gradientTextAmber = {
  background: 'linear-gradient(135deg, #d4a843, #e8c86a)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export default function Hero() {
  return (
    <Box
      component="section"
      id="home"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 'auto', md: '92vh' },
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
      }}
    >
      {/* ===== LEFT HALF: Dark background with text + filter image ===== */}
      <Box
        sx={{
          width: { xs: '100%', md: '55%' },
          backgroundColor: '#070c11',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          pt: { xs: 14, md: 0 },
          pb: { xs: 6, md: 0 },
          overflow: 'hidden',
        }}
      >
        {/* Inner flex container: text on left, filter image on right */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            width: '100%',
            height: '100%',
            pl: { xs: 3, sm: 4, md: 6, lg: 8 },
            pr: 0,
          }}
        >
          {/* Text Content */}
          <Box
            className="reveal"
            sx={{
              flex: '0 0 auto',
              width: { xs: '100%', sm: '55%', md: '52%', lg: '50%' },
              pr: { xs: 2, md: 3 },
              py: { xs: 2, md: 6 },
              zIndex: 2,
            }}
          >
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.75,
                borderRadius: '100px',
                border: '1px solid rgba(46, 204, 113, 0.3)',
                backgroundColor: 'rgba(46, 204, 113, 0.1)',
                color: '#2ecc71',
                fontSize: '0.75rem',
                fontWeight: 600,
                mb: 3,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: '#2ecc71',
                }}
              />
              Since 1984 — 22 States
            </Box>

            {/* Heading */}
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', sm: '2.4rem', md: '2.6rem', lg: '3rem' },
                fontWeight: 800,
                lineHeight: 1.15,
                mb: 2,
                letterSpacing: '-0.02em',
                color: '#ffffff',
              }}
            >
              Engineering<br />
              Industrial{' '}
              <Box component="span" sx={gradientText}>
                Sustainability.
              </Box>
              <br />
              <Box component="span" sx={{ fontWeight: 400, color: 'rgba(255,255,255,0.65)' }}>
                Nurturing
              </Box>
              <br />
              <Box component="span" sx={gradientTextAmber}>
                Ecosystems.
              </Box>
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: '0.85rem', md: '0.92rem' },
                color: 'rgba(255, 255, 255, 0.7)',
                mb: 1,
                lineHeight: 1.6,
              }}
            >
              Since 1984, EPGL has deployed disruptive green infrastructure across India.
              We eliminate operational headaches for corporations while fostering
              self-sustaining communities.
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                color: '#ffffff',
                mb: 3,
                fontSize: { xs: '0.85rem', md: '0.92rem' },
              }}
            >
              12 Million+ beneficiaries. 22 States.
            </Typography>

            {/* Actions */}
            <Stack spacing={1.5} sx={{ maxWidth: 380 }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                sx={{
                  py: 1.4,
                  px: 3,
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  boxShadow: '0 4px 14px rgba(46, 204, 113, 0.3)',
                }}
              >
                REQUEST A WORKPLACE WATER AUDIT
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => document.querySelector('#conversion')?.scrollIntoView({ behavior: 'smooth' })}
                sx={{
                  py: 1.4,
                  px: 3,
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  borderWidth: '1.5px',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: '#ffffff',
                  '&:hover': {
                    borderWidth: '1.5px',
                    borderColor: '#2ecc71',
                    backgroundColor: 'rgba(46, 204, 113, 0.08)',
                  },
                }}
              >
                CALCULATE YOUR PLOT'S ROI AND CARBON FOOTPRINT
              </Button>
            </Stack>
          </Box>

          {/* Filter / Water Dispenser Image */}
          <Box
            className="reveal reveal-delay-1"
            sx={{
              flex: '1 1 auto',
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'flex-end',
              justifyContent: 'center',
              height: '100%',
              position: 'relative',
            }}
          >
            <Box
              component="img"
              src={filterImg}
              alt="EPGL Water Dispenser"
              sx={{
                height: { sm: '70%', md: '80%', lg: '85%' },
                maxHeight: '600px',
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5))',
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* ===== RIGHT HALF: Looping Video + Quote Overlay ===== */}
      <Box
        sx={{
          width: { xs: '100%', md: '45%' },
          position: 'relative',
          minHeight: { xs: '350px', md: 'auto' },
          overflow: 'hidden',
        }}
      >
        {/* Video */}
        <Box
          component="video"
          autoPlay
          loop
          muted
          playsInline
          src={canopyVideo}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1,
          }}
        />

        {/* Dark Overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.35)',
            zIndex: 2,
          }}
        />

        {/* Quote */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 3,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: { xs: 4, md: 6 },
            py: { xs: 8, md: 0 },
            minHeight: { xs: '350px', md: '100%' },
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Outfit", sans-serif',
              fontStyle: 'italic',
              fontWeight: 500,
              color: '#ffffff',
              fontSize: { xs: '1.5rem', sm: '1.9rem', md: '2.1rem', lg: '2.4rem' },
              lineHeight: 1.4,
              maxWidth: '440px',
              textShadow: '0 4px 16px rgba(0, 0, 0, 0.6)',
            }}
          >
            "Where Every Drop Counts and Every Sapling Matters."
          </Typography>
        </Box>
      </Box>

      {/* Scroll Hint */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'none',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: '0.8rem',
          fontWeight: 500,
          zIndex: 4,
        }}
      >
        <Box
          sx={{
            width: '1.5px',
            height: 40,
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 1,
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '40%',
              backgroundColor: '#2ecc71',
              animation: 'scrollHint 2s ease-in-out infinite',
            },
            '@keyframes scrollHint': {
              '0%': { transform: 'translateY(-100%)' },
              '100%': { transform: 'translateY(250%)' },
            },
          }}
        />
        Scroll to explore
      </Box>
    </Box>
  );
}
