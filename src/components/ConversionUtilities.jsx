import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Stack,
} from '@mui/material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ForestIcon from '@mui/icons-material/Forest';

const gradientText = {
  background: 'linear-gradient(135deg, #2ecc71 0%, #3498db 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export default function ConversionUtilities() {
  // Water Audit state
  const [waterForm, setWaterForm] = useState({ company: '', branches: '', cost: '' });
  const [waterResult, setWaterResult] = useState(null);

  // Land ROI state
  const [landForm, setLandForm] = useState({ plotSize: '', region: '' });
  const [landResult, setLandResult] = useState(null);

  const calculateWaterSavings = (e) => {
    e.preventDefault();
    const branches = parseInt(waterForm.branches) || 1;
    const cost = parseFloat(waterForm.cost) || 50000;
    const savings = Math.round(cost * branches * 0.32);
    const annual = savings * 12;
    setWaterResult({ monthly: savings, annual, branches });
  };

  const calculateLandROI = (e) => {
    e.preventDefault();
    const plotSqYd = parseFloat(landForm.plotSize) || 500;
    const investmentCost = plotSqYd * 499;
    const treeCount = Math.floor(plotSqYd / 6);
    const carbonTons = (treeCount * 22 * 3) / 1000;
    const assetValue = treeCount * 1800;
    setLandResult({ treeCount, carbonTons: carbonTons.toFixed(1), assetValue, investmentCost });
  };

  return (
    <Box
      component="section"
      id="conversion"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#090d16',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Radial Lights */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(52, 152, 219, 0.05) 0%, transparent 70%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(46, 204, 113, 0.05) 0%, transparent 70%)',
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
              border: '1px solid rgba(46, 204, 113, 0.25)',
              backgroundColor: 'rgba(46, 204, 113, 0.1)',
              color: '#2ecc71',
              fontSize: '0.75rem',
              fontWeight: 700,
              mb: 2.5,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Conversion Utilities
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.9rem', sm: '2.35rem', md: '2.6rem' },
              fontWeight: 900,
              mb: 2,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Calculate Your <Box component="span" sx={gradientText}>Impact & Savings</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#94a3b8',
              fontSize: { xs: '0.95rem', md: '1.02rem' },
              lineHeight: 1.6,
              maxWidth: '650px',
              mx: 'auto',
            }}
          >
            Use our interactive calculators to quantify operational savings and environmental ROI.
          </Typography>
        </Box>

        {/* Calculators Grid */}
        <Grid container spacing={5}>
          {/* Water Audit Calculator */}
          <Grid size={{ xs: 12, md: 6 }} className="reveal">
            <Card
              sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: 'none',
                backgroundColor: 'rgba(15, 23, 42, 0.45)',
                backdropFilter: 'blur(16px)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: 'rgba(52, 152, 219, 0.4)',
                  boxShadow: '0 20px 40px -15px rgba(52, 152, 219, 0.2)',
                },
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 4 }}>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(52, 152, 219, 0.12)',
                      color: '#3498db',
                      border: '1px solid rgba(52, 152, 219, 0.25)',
                      boxShadow: '0 4px 12px rgba(52, 152, 219, 0.1)',
                    }}
                  >
                    <WaterDropIcon sx={{ fontSize: '1.6rem' }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff', mb: 0.5 }}>
                      Enterprise Water Audit
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                      Calculate your operational savings with EPGL's WaaS model.
                    </Typography>
                  </Box>
                </Box>

                <form onSubmit={calculateWaterSavings}>
                  <Stack spacing={3.5}>
                    <TextField
                      label="Company Name"
                      placeholder="Your organization"
                      fullWidth
                      value={waterForm.company}
                      onChange={(e) => setWaterForm({ ...waterForm, company: e.target.value })}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#ffffff',
                          backgroundColor: 'rgba(15, 23, 42, 0.55)',
                          borderRadius: '14px',
                          transition: 'all 0.3s ease',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(52, 152, 219, 0.35)',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#3498db',
                            boxShadow: '0 0 0 4px rgba(52, 152, 219, 0.15)',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#94a3b8',
                          fontSize: '0.95rem',
                          '&.Mui-focused': {
                            color: '#3498db',
                          },
                        },
                        '& .MuiOutlinedInput-input::placeholder': {
                          color: '#64748b',
                          opacity: 1,
                        },
                      }}
                    />

                    <FormControl
                      fullWidth
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#ffffff',
                          backgroundColor: 'rgba(15, 23, 42, 0.55)',
                          borderRadius: '14px',
                          transition: 'all 0.3s ease',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(52, 152, 219, 0.35)',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#3498db',
                            boxShadow: '0 0 0 4px rgba(52, 152, 219, 0.15)',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#94a3b8',
                          fontSize: '0.95rem',
                          '&.Mui-focused': {
                            color: '#3498db',
                          },
                        },
                        '& .MuiSelect-icon': {
                          color: '#94a3b8',
                        },
                      }}
                    >
                      <InputLabel id="water-branches-label">Branch Count</InputLabel>
                      <Select
                        labelId="water-branches-label"
                        label="Branch Count"
                        value={waterForm.branches}
                        onChange={(e) => setWaterForm({ ...waterForm, branches: e.target.value })}
                        MenuProps={{
                          PaperProps: {
                            sx: {
                              backgroundColor: '#0f172a',
                              border: '1px solid rgba(255, 255, 255, 0.12)',
                              borderRadius: '12px',
                              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)',
                              mt: 1,
                              '& .MuiMenuItem-root': {
                                color: '#cbd5e1',
                                fontSize: '0.9rem',
                                py: 1.25,
                                '&:hover': {
                                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                  color: '#ffffff',
                                },
                                '&.Mui-selected': {
                                  backgroundColor: 'rgba(52, 152, 219, 0.15)',
                                  color: '#3498db',
                                  fontWeight: 600,
                                  '&:hover': {
                                    backgroundColor: 'rgba(52, 152, 219, 0.25)',
                                  },
                                },
                              },
                            },
                          },
                        }}
                      >
                        <MenuItem value="">Select branch count</MenuItem>
                        <MenuItem value="1">1 – 10 Branches</MenuItem>
                        <MenuItem value="25">11 – 50 Branches</MenuItem>
                        <MenuItem value="100">51 – 200 Branches</MenuItem>
                        <MenuItem value="350">200 – 500 Branches</MenuItem>
                        <MenuItem value="750">500+ Branches</MenuItem>
                      </Select>
                    </FormControl>

                    <TextField
                      label="Current Monthly Hydration Cost (₹)"
                      placeholder="e.g. 50000"
                      type="number"
                      fullWidth
                      value={waterForm.cost}
                      onChange={(e) => setWaterForm({ ...waterForm, cost: e.target.value })}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#ffffff',
                          backgroundColor: 'rgba(15, 23, 42, 0.55)',
                          borderRadius: '14px',
                          transition: 'all 0.3s ease',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(52, 152, 219, 0.35)',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#3498db',
                            boxShadow: '0 0 0 4px rgba(52, 152, 219, 0.15)',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#94a3b8',
                          fontSize: '0.95rem',
                          '&.Mui-focused': {
                            color: '#3498db',
                          },
                        },
                        '& .MuiOutlinedInput-input::placeholder': {
                          color: '#64748b',
                          opacity: 1,
                        },
                      }}
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      sx={{
                        py: 1.4,
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                        color: '#ffffff',
                        fontWeight: 700,
                        letterSpacing: '0.03em',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: '0 4px 15px rgba(52, 152, 219, 0.25)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #4fa8e3 0%, #3498db 100%)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(52, 152, 219, 0.35)',
                        },
                      }}
                    >
                      Calculate My Operational Savings
                    </Button>
                  </Stack>
                </form>

                {waterResult && (
                  <Box
                    sx={{
                      mt: 4,
                      p: 3,
                      borderRadius: '20px',
                      border: '1px solid rgba(52, 152, 219, 0.25)',
                      background: 'linear-gradient(135deg, rgba(52, 152, 219, 0.06) 0%, rgba(15, 23, 42, 0.3) 100%)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 800,
                        mb: 2.5,
                        color: '#3498db',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontSize: '0.75rem',
                      }}
                    >
                      Estimated Savings
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid size={{ xs: 6 }}>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: '"Outfit", sans-serif',
                            fontSize: { xs: '1.55rem', sm: '1.75rem' },
                          }}
                        >
                          ₹{waterResult.monthly.toLocaleString('en-IN')}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, mt: 0.5, display: 'block' }}>
                          Monthly Savings
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 6 }}>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: '"Outfit", sans-serif',
                            fontSize: { xs: '1.55rem', sm: '1.75rem' },
                          }}
                        >
                          ₹{waterResult.annual.toLocaleString('en-IN')}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, mt: 0.5, display: 'block' }}>
                          Annual Savings
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.25,
                            mt: 1,
                            p: 1.5,
                            borderRadius: '10px',
                            backgroundColor: 'rgba(52, 152, 219, 0.08)',
                            border: '1px solid rgba(52, 152, 219, 0.15)',
                          }}
                        >
                          <Box sx={{ fontSize: '0.9rem', color: '#3498db', display: 'flex', alignItems: 'center' }}>✓</Box>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.85rem' }}>
                            {waterResult.branches} branches covered under WaaS SLA.
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Land ROI Calculator */}
          <Grid size={{ xs: 12, md: 6 }} className="reveal reveal-delay-2">
            <Card
              sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: 'none',
                backgroundColor: 'rgba(15, 23, 42, 0.45)',
                backdropFilter: 'blur(16px)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: 'rgba(46, 204, 113, 0.4)',
                  boxShadow: '0 20px 40px -15px rgba(46, 204, 113, 0.2)',
                },
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 4 }}>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(46, 204, 113, 0.12)',
                      color: '#2ecc71',
                      border: '1px solid rgba(46, 204, 113, 0.25)',
                      boxShadow: '0 4px 12px rgba(46, 204, 113, 0.1)',
                    }}
                  >
                    <ForestIcon sx={{ fontSize: '1.6rem' }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff', mb: 0.5 }}>
                      Private Land ROI Engine
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                      Discover your plot's tree capacity, carbon offset, and asset value.
                    </Typography>
                  </Box>
                </Box>

                <form onSubmit={calculateLandROI}>
                  <Stack spacing={3.5}>
                    <TextField
                      label="Plot Size (Sq. Yards)"
                      placeholder="e.g. 1000"
                      type="number"
                      fullWidth
                      value={landForm.plotSize}
                      onChange={(e) => setLandForm({ ...landForm, plotSize: e.target.value })}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#ffffff',
                          backgroundColor: 'rgba(15, 23, 42, 0.55)',
                          borderRadius: '14px',
                          transition: 'all 0.3s ease',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(46, 204, 113, 0.35)',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#2ecc71',
                            boxShadow: '0 0 0 4px rgba(46, 204, 113, 0.15)',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#94a3b8',
                          fontSize: '0.95rem',
                          '&.Mui-focused': {
                            color: '#2ecc71',
                          },
                        },
                        '& .MuiOutlinedInput-input::placeholder': {
                          color: '#64748b',
                          opacity: 1,
                        },
                      }}
                    />

                    <FormControl
                      fullWidth
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#ffffff',
                          backgroundColor: 'rgba(15, 23, 42, 0.55)',
                          borderRadius: '14px',
                          transition: 'all 0.3s ease',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(46, 204, 113, 0.35)',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#2ecc71',
                            boxShadow: '0 0 0 4px rgba(46, 204, 113, 0.15)',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#94a3b8',
                          fontSize: '0.95rem',
                          '&.Mui-focused': {
                            color: '#2ecc71',
                          },
                        },
                        '& .MuiSelect-icon': {
                          color: '#94a3b8',
                        },
                      }}
                    >
                      <InputLabel id="land-region-label">Region</InputLabel>
                      <Select
                        labelId="land-region-label"
                        label="Region"
                        value={landForm.region}
                        onChange={(e) => setLandForm({ ...landForm, region: e.target.value })}
                        MenuProps={{
                          PaperProps: {
                            sx: {
                              backgroundColor: '#0f172a',
                              border: '1px solid rgba(255, 255, 255, 0.12)',
                              borderRadius: '12px',
                              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)',
                              mt: 1,
                              '& .MuiMenuItem-root': {
                                color: '#cbd5e1',
                                fontSize: '0.9rem',
                                py: 1.25,
                                '&:hover': {
                                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                  color: '#ffffff',
                                },
                                '&.Mui-selected': {
                                  backgroundColor: 'rgba(46, 204, 113, 0.15)',
                                  color: '#2ecc71',
                                  fontWeight: 600,
                                  '&:hover': {
                                    backgroundColor: 'rgba(46, 204, 113, 0.25)',
                                  },
                                },
                              },
                            },
                          },
                        }}
                      >
                        <MenuItem value="">Select region</MenuItem>
                        <MenuItem value="rajasthan">Rajasthan</MenuItem>
                        <MenuItem value="gujarat">Gujarat</MenuItem>
                        <MenuItem value="maharashtra">Maharashtra</MenuItem>
                        <MenuItem value="mp">Madhya Pradesh</MenuItem>
                        <MenuItem value="delhi">Delhi NCR</MenuItem>
                        <MenuItem value="karnataka">Karnataka</MenuItem>
                        <MenuItem value="uttarakhand">Uttarakhand</MenuItem>
                        <MenuItem value="arunachal">Arunachal Pradesh</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                    </FormControl>

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      sx={{
                        py: 1.4,
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
                        color: '#ffffff',
                        fontWeight: 700,
                        letterSpacing: '0.03em',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: '0 4px 15px rgba(46, 204, 113, 0.25)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #4ee390 0%, #2ecc71 100%)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(46, 204, 113, 0.35)',
                        },
                      }}
                    >
                      Deploy My 3-Year Managed Plot
                    </Button>
                  </Stack>
                </form>

                {landResult && (
                  <Box
                    sx={{
                      mt: 4,
                      p: 3,
                      borderRadius: '20px',
                      border: '1px solid rgba(46, 204, 113, 0.25)',
                      background: 'linear-gradient(135deg, rgba(46, 204, 113, 0.06) 0%, rgba(15, 23, 42, 0.3) 100%)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 800,
                        mb: 2.5,
                        color: '#2ecc71',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontSize: '0.75rem',
                      }}
                    >
                      Your Plot's Potential
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid size={{ xs: 6 }}>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: '"Outfit", sans-serif',
                            fontSize: { xs: '1.55rem', sm: '1.75rem' },
                          }}
                        >
                          {landResult.treeCount.toLocaleString('en-IN')}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, mt: 0.5, display: 'block' }}>
                          Tree Capacity
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 6 }}>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: '"Outfit", sans-serif',
                            fontSize: { xs: '1.55rem', sm: '1.75rem' },
                          }}
                        >
                          {landResult.carbonTons} T
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, mt: 0.5, display: 'block' }}>
                          CO₂ Offset / 3 Yrs
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 6 }}>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: '"Outfit", sans-serif',
                            fontSize: { xs: '1.55rem', sm: '1.75rem' },
                          }}
                        >
                          ₹{landResult.assetValue.toLocaleString('en-IN')}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, mt: 0.5, display: 'block' }}>
                          Asset Valuation
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 6 }}>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: '"Outfit", sans-serif',
                            fontSize: { xs: '1.55rem', sm: '1.75rem' },
                          }}
                        >
                          ₹{landResult.investmentCost.toLocaleString('en-IN')}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, mt: 0.5, display: 'block' }}>
                          Total Investment
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
