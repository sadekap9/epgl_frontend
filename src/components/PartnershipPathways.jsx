import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  TextField,
  FormControlLabel,
  Checkbox,
  RadioGroup,
  Radio,
  Button,
  Stack,
  FormControl,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import CheckIcon from '@mui/icons-material/Check';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ParkIcon from '@mui/icons-material/Park';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

const pathways = [
  {
    id: 'waas',
    icon: WaterDropIcon,
    title: 'Workplace Hydration & Pantry Management (WaaS)',
    desc: 'Transition your commercial spaces to our Water-as-a-Service model with a single, predictable monthly subscription.',
    features: [
      'Zero CAPEX / Zero OPEX Headaches',
      '25% to 40% Cost Reduction vs. traditional jars',
      '99.9% Network Uptime with 24-hour response',
      'Corporate Water Audits included',
    ],
    accent: 'blue',
    color: '#3498db',
    bgColor: 'rgba(52, 152, 219, 0.08)',
  },
  {
    id: 'forestry',
    icon: ParkIcon,
    title: 'Private Forestry & Indie Landscape Management',
    desc: 'Turn idle landbanks into carbon-offsetting green assets for ₹499/sq.yd. over a managed 3-year cycle.',
    features: [
      'Turn-Key Forestry with soil mapping & design',
      'Premium Timber: Teak, Sheesham, Bamboo',
      '95% Survival Guarantee at Year 3 handover',
      'Cash-crop canopies: Bay leaf, Mulberry',
    ],
    accent: 'green',
    color: '#2ecc71',
    bgColor: 'rgba(46, 204, 113, 0.08)',
  },
  {
    id: 'csr',
    icon: WbSunnyIcon,
    title: 'Strategic CSR Infrastructure & Micro-Environments',
    desc: 'Deploy audited, high-impact CSR capital into self-contained community utility hubs.',
    features: [
      'Solar Street Lighting & High-Masts',
      'Flood Mitigation & Rainwater Catchment',
      'Supreme Court-Compliant Stray Animal Shelters',
      'Circular Economy Community RO Utilities',
    ],
    accent: 'amber',
    color: '#d4a843',
    bgColor: 'rgba(212, 168, 67, 0.08)',
  },
];

const steps = [
  { num: '01', title: 'Resource Mapping & Audit', desc: 'Baseline assessment of utility costs & sustainability targets.' },
  { num: '02', title: 'SLA Customization', desc: 'Fixed monthly rates, survival guarantees, predefined impact metrics.' },
  { num: '03', title: 'National Deployment', desc: 'Installations, plumbing, forestry, community alignment & service.' },
];

const gradientText = {
  background: 'linear-gradient(135deg, #2ecc71, #3498db)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

const inputStyle = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(243, 244, 246, 0.4)',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: 'rgba(0, 0, 0, 0.08)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(46, 204, 113, 0.4)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#2ecc71',
      boxShadow: '0 0 0 4px rgba(46, 204, 113, 0.12)',
    },
  },
  '& .MuiInputLabel-root': {
    '&.Mui-focused': {
      color: '#2ecc71',
    },
  },
};

export default function PartnershipPathways() {
  const [form, setForm] = useState({
    orgName: '',
    objectives: [],
    footprint: '',
    contactName: '',
    designation: '',
    email: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleObjective = (obj) => {
    setForm((prev) => ({
      ...prev,
      objectives: prev.objectives.includes(obj)
        ? prev.objectives.filter((o) => o !== obj)
        : [...prev.objectives, obj],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const objectives = [
    'Streamline Workplace Hydration & Reduce Pantry Costs',
    'Develop Commercial Timber Estates / Corporate Landscaping (₹499/sq.yd)',
    'Deploy Solar Street Lighting & High-Mast Infrastructure',
    'Implement Rainwater Harvesting, Flood Mitigation & Tiny Ponds',
    'Execute Supreme Court-Compliant Stray Animal Shelters & Community Welfare',
  ];

  const footprintOptions = [
    'Single Large Corporate Campus / Industrial Unit',
    '1 – 50 Regional Branches / Outlets',
    '51 – 500 National Branches',
    '500+ Multi-State Branch Network',
  ];

  return (
    <Box component="section" id="partners" sx={{ py: { xs: 5, md: 7 }, backgroundColor: '#ffffff' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          className="reveal"
          sx={{
            textAlign: 'center',
            maxWidth: 720,
            mx: 'auto',
            mb: { xs: 4, md: 5 },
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
              borderColor: 'rgba(46, 204, 113, 0.2)',
              backgroundColor: 'rgba(46, 204, 113, 0.08)',
              color: 'primary.main',
              fontSize: '0.8rem',
              fontWeight: 600,
              mb: 2.5,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Choose Your Path
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.4rem' },
              fontWeight: 800,
              mb: 2,
              color: 'text.primary',
              letterSpacing: '-0.02em',
            }}
          >
            Partnership <Box component="span" sx={gradientText}>Pathways</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: '0.95rem', md: '1.02rem' },
              lineHeight: 1.6,
              maxWidth: '650px',
              mx: 'auto',
            }}
          >
            Three proven models engineered for zero-headache institutional partnerships.
          </Typography>
        </Box>

        {/* Pathway Cards Grid */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {pathways.map((pw, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={pw.id} className={`reveal reveal-delay-${i + 1}`}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: 'none',
                  backgroundColor: 'background.paper',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
                    borderColor: pw.color,
                  },
                }}
              >
                <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: pw.bgColor,
                      mb: 2,
                    }}
                  >
                    <pw.icon sx={{ fontSize: '1.35rem', color: '#000000' }} />
                  </Box>
                  <Typography variant="h5" component="h3" sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.25rem' }}>
                    {pw.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.6 }}>
                    {pw.desc}
                  </Typography>
                  <Stack spacing={1.5} sx={{ mt: 'auto' }}>
                    {pw.features.map((f, j) => (
                      <Box key={j} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                        <Box sx={{ color: pw.color, display: 'inline-flex', mt: 0.25 }}>
                          <CheckIcon sx={{ fontSize: '1.1rem', strokeWidth: 2 }} />
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                          {f}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Onboarding Steps */}
        <Box
          className="reveal"
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: '16px',
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: 'background.paper',
            mb: 6,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.35rem', md: '1.6rem' },
              mb: 3.5,
              textAlign: 'center',
            }}
          >
            The Onboarding Process: <Box component="span" sx={gradientText}>3 Steps to Zero Headaches</Box>
          </Typography>

          <Grid container spacing={4} sx={{ position: 'relative' }}>
            {steps.map((step, i) => (
              <Grid size={{ xs: 12, md: 4 }} key={i} sx={{ position: 'relative' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', px: { xs: 2, md: 4 } }}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 900,
                      color: 'primary.light',
                      opacity: 0.3,
                      fontSize: '3rem',
                      lineHeight: 1,
                      mb: 1.5,
                    }}
                  >
                    {step.num}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 750, mb: 1, fontSize: '1.05rem' }}>
                    {step.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                    {step.desc}
                  </Typography>
                </Box>

                {/* Arrow Icon */}
                {i < steps.length - 1 && (
                  <Box
                    sx={{
                      display: { xs: 'none', md: 'block' },
                      position: 'absolute',
                      right: 0,
                      top: '40%',
                      transform: 'translateY(-50%)',
                      color: 'primary.main',
                      zIndex: 2,
                    }}
                  >
                    <ArrowForwardIcon />
                  </Box>
                )}
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Corporate Intake Form */}
        <Box id="contact" sx={{ pt: { xs: 4, md: 6 }, scrollMarginTop: { xs: '80px', md: '100px' } }}>
          <Card
            className="reveal"
            sx={{
              borderRadius: '24px',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.04)',
              backgroundColor: 'background.paper',
              overflow: 'hidden',
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4.5 } }}>
              <Box sx={{ mb: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, fontSize: '1.2rem', mb: 1 }}>
                  Initiate Your Institutional Onboarding
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Route your requirement directly to our corporate accounts engineering division.
                </Typography>
              </Box>

              {submitted ? (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 6,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <CheckCircleOutlineIcon color="primary" sx={{ fontSize: '4rem' }} />
                  <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
                    Onboarding Request Submitted
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 480, mx: 'auto' }}>
                    Our corporate accounts team will contact you within 24 hours to schedule your initial consultation.
                  </Typography>
                </Box>
              ) : (
                <form onSubmit={handleSubmit}>
                  <Grid container spacing={3.5}>
                    {/* Left Column: Contact & Organization Details */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Stack spacing={3}>
                        <TextField
                          label="Organization Name"
                          placeholder="Your organization"
                          required
                          fullWidth
                          value={form.orgName}
                          onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                          sx={inputStyle}
                        />

                        <TextField
                          label="Primary Contact Person"
                          placeholder="Full name"
                          required
                          fullWidth
                          value={form.contactName}
                          onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                          sx={inputStyle}
                        />

                        <TextField
                          label="Designation"
                          placeholder="e.g. Procurement Head, CSR Director"
                          fullWidth
                          value={form.designation}
                          onChange={(e) => setForm({ ...form, designation: e.target.value })}
                          sx={inputStyle}
                        />

                        <TextField
                          label="Official Corporate Email"
                          placeholder="name@company.com"
                          type="email"
                          required
                          fullWidth
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          sx={inputStyle}
                        />

                        <TextField
                          label="Contact Phone Number"
                          placeholder="+91 XXXXX XXXXX"
                          type="tel"
                          required
                          fullWidth
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          sx={inputStyle}
                        />
                      </Stack>
                    </Grid>

                    {/* Right Column: Objectives & Footprint */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Stack spacing={3} sx={{ height: '100%', justifyContent: 'space-between' }}>
                        <FormControl component="fieldset" fullWidth>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                            Primary Corporate Objective
                          </Typography>
                          <Stack spacing={1}>
                            {objectives.map((obj, i) => (
                              <Box
                                key={i}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  px: 2,
                                  py: 0.5,
                                  borderRadius: '12px',
                                  border: '1px solid',
                                  borderColor: form.objectives.includes(obj) ? 'primary.main' : 'rgba(0,0,0,0.08)',
                                  backgroundColor: form.objectives.includes(obj) ? 'rgba(46, 204, 113, 0.03)' : 'transparent',
                                  transition: 'all 0.2s',
                                  '&:hover': {
                                    borderColor: 'primary.light',
                                  },
                                }}
                              >
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      checked={form.objectives.includes(obj)}
                                      onChange={() => toggleObjective(obj)}
                                      color="primary"
                                      size="small"
                                    />
                                  }
                                  label={
                                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', fontSize: '0.82rem' }}>
                                      {obj}
                                    </Typography>
                                  }
                                  sx={{ width: '100%', m: 0 }}
                                />
                              </Box>
                            ))}
                          </Stack>
                        </FormControl>

                        <FormControl component="fieldset" required fullWidth>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                            Estimated Operational Footprint
                          </Typography>
                          <RadioGroup
                            name="footprint"
                            value={form.footprint}
                            onChange={(e) => setForm({ ...form, footprint: e.target.value })}
                          >
                            <Grid container spacing={1.5}>
                              {footprintOptions.map((opt, i) => (
                                <Grid size={{ xs: 12, sm: 6 }} key={i}>
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      px: 1.5,
                                      py: 0.5,
                                      borderRadius: '12px',
                                      border: '1px solid',
                                      borderColor: form.footprint === opt ? 'primary.main' : 'rgba(0,0,0,0.08)',
                                      backgroundColor: form.footprint === opt ? 'rgba(46, 204, 113, 0.03)' : 'transparent',
                                      transition: 'all 0.2s',
                                      '&:hover': {
                                        borderColor: 'primary.light',
                                      },
                                    }}
                                  >
                                    <FormControlLabel
                                      value={opt}
                                      control={<Radio color="primary" size="small" />}
                                      label={
                                        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', fontSize: '0.78rem' }}>
                                          {opt}
                                        </Typography>
                                      }
                                      sx={{ width: '100%', m: 0 }}
                                    />
                                  </Box>
                                </Grid>
                              ))}
                            </Grid>
                          </RadioGroup>
                        </FormControl>
                      </Stack>
                    </Grid>

                    {/* Submit Button */}
                    <Grid size={{ xs: 12 }} sx={{ mt: 1 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        sx={{
                          py: 1.4,
                          borderRadius: '12px',
                          background: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
                          color: '#ffffff',
                          fontWeight: 700,
                          letterSpacing: '0.03em',
                          boxShadow: '0 4px 15px rgba(46, 204, 113, 0.25)',
                          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #4ee390 0%, #2ecc71 100%)',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 25px rgba(46, 204, 113, 0.35)',
                          },
                        }}
                      >
                        Submit Onboarding Request & Schedule Initial Consultation
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              )}
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
