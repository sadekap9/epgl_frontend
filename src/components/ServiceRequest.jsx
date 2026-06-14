import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Grid,
  Stack,
  Chip,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';

const gradientTextAmber = {
  background: 'linear-gradient(135deg, #d4a843, #e8c86a)',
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
      borderColor: 'rgba(212, 168, 67, 0.4)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#d4a843',
      boxShadow: '0 0 0 4px rgba(212, 168, 67, 0.12)',
    },
  },
  '& .MuiInputLabel-root': {
    '&.Mui-focused': {
      color: '#d4a843',
    },
  },
};

export default function ServiceRequest() {
  const [form, setForm] = useState({
    ticketId: '',
    organization: '',
    category: '',
    issueType: '',
    description: '',
    contact: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <Box component="section" id="service-request" sx={{ py: { xs: 8, md: 10 }, backgroundColor: '#ffffff' }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box
          className="reveal"
          sx={{
            textAlign: 'center',
            maxWidth: 720,
            mx: 'auto',
            mb: { xs: 5, md: 6 },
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
            Existing Clients
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.4rem', md: '2.65rem' },
              fontWeight: 800,
              mb: 2,
              color: 'text.primary',
              letterSpacing: '-0.02em',
            }}
          >
            Raise an Online <Box component="span" sx={gradientTextAmber}>Service Request</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: '0.95rem', md: '1rem' },
              lineHeight: 1.6,
            }}
          >
            <strong>SLA Target: 24-Hour On-Site Resolution Protocol.</strong> If you are an active corporate client,
            facility manager, or community partner experiencing a technical issue, log your request below.
          </Typography>
        </Box>

        {/* Form Card */}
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
                <CheckCircleOutlineIcon color="warning" sx={{ fontSize: '4rem' }} />
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
                  Service Ticket Launched
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 480, mx: 'auto' }}>
                  Your request has been routed to our regional engineering team. Expected on-site resolution within 24 hours.
                </Typography>
              </Box>
            ) : (
              <form onSubmit={handleSubmit}>
                <Grid container spacing={3.5}>
                  {/* Left Column: General & Contact Info */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack spacing={3}>
                      <TextField
                        label="Corporate Client / Ticket ID"
                        placeholder="If known"
                        fullWidth
                        value={form.ticketId}
                        onChange={(e) => setForm({ ...form, ticketId: e.target.value })}
                        sx={inputStyle}
                      />
                      
                      <TextField
                        label="Organization Name & Location"
                        placeholder="e.g. ICICI Bank, Sector 62, Noida"
                        required
                        fullWidth
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        sx={inputStyle}
                      />

                      <FormControl fullWidth required sx={inputStyle}>
                        <InputLabel id="request-category-label">Asset Category Requiring Service</InputLabel>
                        <Select
                          labelId="request-category-label"
                          label="Asset Category Requiring Service"
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                        >
                          <MenuItem value="">Select asset category</MenuItem>
                          <MenuItem value="water-dispenser">B2B Water Dispenser / Purification</MenuItem>
                          <MenuItem value="community-ro">Community RO Utility Plant</MenuItem>
                          <MenuItem value="solar">Solar Street Lighting / High-Mast</MenuItem>
                          <MenuItem value="rainwater">Rainwater Catchment / Micro-Pond</MenuItem>
                          <MenuItem value="forestry">Indie Landscape / Forestry Plot</MenuItem>
                        </Select>
                      </FormControl>

                      <TextField
                        label="On-Site Contact Person & Phone"
                        placeholder="Name — +91 XXXXX XXXXX"
                        required
                        fullWidth
                        value={form.contact}
                        onChange={(e) => setForm({ ...form, contact: e.target.value })}
                        sx={inputStyle}
                      />
                    </Stack>
                  </Grid>

                  {/* Right Column: Issue Specification */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack spacing={3} sx={{ height: '100%' }}>
                      <FormControl component="fieldset" required fullWidth>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                          Nature of the Issue
                        </Typography>
                        <RadioGroup
                          name="issueType"
                          value={form.issueType}
                          onChange={(e) => setForm({ ...form, issueType: e.target.value })}
                        >
                          <Stack spacing={1}>
                            {[
                              { value: 'breakdown', label: 'Breakdown / No Output', tag: 'Emergency' },
                              { value: 'degraded', label: 'Degraded Performance' },
                              { value: 'preventive', label: 'Routine Preventive Maintenance' },
                              { value: 'damage', label: 'Structural / Environmental Damage' },
                            ].map((opt) => (
                              <Box
                                key={opt.value}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  px: 2,
                                  py: 0.75,
                                  borderRadius: '10px',
                                  border: '1px solid',
                                  borderColor: form.issueType === opt.value ? 'warning.main' : 'rgba(0,0,0,0.08)',
                                  backgroundColor: form.issueType === opt.value ? 'rgba(212, 168, 67, 0.04)' : 'transparent',
                                  transition: 'all 0.2s',
                                  '&:hover': {
                                    borderColor: 'warning.light',
                                  },
                                }}
                              >
                                <FormControlLabel
                                  value={opt.value}
                                  control={<Radio color="warning" size="small" />}
                                  label={
                                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', fontSize: '0.85rem' }}>
                                      {opt.label}
                                    </Typography>
                                  }
                                  sx={{ width: '100%', m: 0 }}
                                />
                                {opt.tag && (
                                  <Chip
                                    label={opt.tag}
                                    size="small"
                                    color="error"
                                    sx={{ fontWeight: 700, fontSize: '0.62rem', height: '18px' }}
                                  />
                                )}
                              </Box>
                            ))}
                          </Stack>
                        </RadioGroup>
                      </FormControl>

                      <TextField
                        label="Description of Issue"
                        placeholder="Describe the issue in detail..."
                        multiline
                        rows={2.5}
                        fullWidth
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        sx={inputStyle}
                      />
                    </Stack>
                  </Grid>

                  {/* Submit Button */}
                  <Grid size={{ xs: 12 }} sx={{ mt: 1 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="warning"
                      size="large"
                      fullWidth
                      sx={{
                        py: 1.8,
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #d4a843 0%, #b78a2a 100%)',
                        color: '#ffffff',
                        fontWeight: 700,
                        letterSpacing: '0.03em',
                        boxShadow: '0 4px 15px rgba(212, 168, 67, 0.25)',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #e8c86a 0%, #d4a843 100%)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(212, 168, 67, 0.35)',
                        },
                      }}
                    >
                      🚀 Launch Service Ticket & Dispatch Engineer
                    </Button>
                  </Grid>
                </Grid>
              </form>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
