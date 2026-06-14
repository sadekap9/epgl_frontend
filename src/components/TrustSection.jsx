import { Box, Container, Grid, Typography, Card, CardContent, Avatar } from '@mui/material';
import glaxoLogo from '../assets/GlaxoSmithKline.jpg';
import hindustanZincLogo from '../assets/hinustan zinc limited.jpg';
import iciciLogo from '../assets/icici bank.webp';
import iimLogo from '../assets/iim ahmedabad.png';
import kotakLogo from '../assets/kotak mahindra.png';
import mudraLogo from '../assets/mudra institute.jpeg';
import arcelorLogo from '../assets/arcelor-mittal-logo-416x274.png';
import PublicIcon from '@mui/icons-material/Public';

const clients = [
  { name: 'MICA (Mudra Institute)', since: 2003, logo: mudraLogo },
  { name: 'ISRO Colony', since: 2004 },
  { name: 'BSNL Colony', since: 2005 },
  { name: 'IIM Ahmedabad', since: 2006, logo: iimLogo },
  { name: 'ICICI Bank', since: 2007, logo: iciciLogo },
  { name: 'Kotak Mahindra Bank', since: 2008, logo: kotakLogo },
  { name: 'Hindustan Zinc Limited', since: 2011, logo: hindustanZincLogo },
  { name: 'GlaxoSmithKline', since: 2012, logo: glaxoLogo },
  { name: 'ArcelorMittal', since: 2022, logo: arcelorLogo },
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

export default function TrustSection() {
  return (
    <Box component="section" id="trust" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#ffffff' }}>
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
              border: '1px solid',
              borderColor: 'rgba(212, 168, 67, 0.2)',
              backgroundColor: 'rgba(212, 168, 67, 0.08)',
              color: '#b78a2a',
              fontSize: '0.8rem',
              fontWeight: 600,
              mb: 2.5,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Proven Footprint
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem', md: '2.75rem' },
              fontWeight: 800,
              mb: 2,
              color: 'text.primary',
              letterSpacing: '-0.02em',
            }}
          >
            Institutional Trust & <Box component="span" sx={gradientTextAmber}>Decades of Operations</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.7,
            }}
          >
            A proven track record of uncompromised service retention across India's most prestigious institutions.
          </Typography>
        </Box>

        {/* Clients Grid */}
        <Grid container spacing={3} sx={{ mb: 10 }}>
          {clients.map((client, i) => {
            const initials = client.name
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('');
            const years = new Date().getFullYear() - client.since;

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i} className={`reveal reveal-delay-${(i % 3) + 1}`}>
                <Card
                  sx={{
                    borderRadius: 3.5,
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: 'none',
                    backgroundColor: 'background.paper',
                    height: '100%',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.04)',
                      transform: 'translateY(-2px)',
                      borderColor: 'warning.light',
                      '& .client-logo-box': {
                        transform: 'scale(1.04)',
                        borderColor: 'warning.main',
                      }
                    },
                  }}
                >
                  <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    {/* Logo or Initials Container Box */}
                    <Box
                      className="client-logo-box"
                      sx={{
                        width: 60,
                        height: 38,
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#ffffff',
                        border: '1px solid rgba(15, 23, 42, 0.08)',
                        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.01)',
                        overflow: 'hidden',
                        p: client.logo ? 0.5 : 0,
                        flexShrink: 0,
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      {client.logo ? (
                        <Box
                          component="img"
                          src={client.logo}
                          alt={client.name}
                          sx={{
                            width: 'auto',
                            height: 'auto',
                            maxWidth: '100%',
                            maxHeight: '24px', // Compact height normalization
                            objectFit: 'contain',
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            fontWeight: 800,
                            fontSize: '0.8rem',
                            color: 'warning.main',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {initials}
                        </Typography>
                      )}
                    </Box>

                    {/* Info */}
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 750,
                          fontSize: '0.92rem',
                          lineHeight: 1.25,
                          mb: 0.25,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          color: 'text.primary',
                        }}
                        title={client.name}
                      >
                        {client.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '0.72rem' }}>
                        Partner since {client.since}
                      </Typography>
                    </Box>

                    {/* Years indicator */}
                    <Box sx={{ textAlign: 'right', minWidth: 48, flexShrink: 0 }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: 'warning.main', fontSize: '1.1rem', lineHeight: 1 }}>
                        {years}+
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem', fontWeight: 500 }}>
                        years
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Alliances */}
        <Box
          className="reveal"
          sx={{
            p: { xs: 4, md: 5 },
            borderRadius: 5,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: 'background.paper',
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, fontSize: '1.35rem' }}>
            Strategic Alliances
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, maxWidth: 600, mx: 'auto' }}>
            Validated by global development bodies and industry leaders.
          </Typography>

          <Grid container spacing={2} sx={{ justifyContent: 'center' }}>
            {alliances.map((ally, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i} sx={{ display: 'flex' }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    px: 3,
                    py: 2,
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: '#ffffff',
                    width: '100%',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      borderColor: 'primary.main',
                      backgroundColor: 'rgba(46, 204, 113, 0.03)',
                      boxShadow: '0 4px 15px rgba(46, 204, 113, 0.05)',
                      transform: 'translateY(-2px)',
                      '& .alliance-icon': {
                        transform: 'scale(1.1) rotate(15deg)',
                        color: 'primary.main',
                      }
                    },
                  }}
                >
                  <PublicIcon
                    className="alliance-icon"
                    sx={{
                      color: 'primary.light',
                      fontSize: '1.4rem',
                      flexShrink: 0,
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      textAlign: 'left',
                      lineHeight: 1.35,
                      fontSize: '0.88rem',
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
