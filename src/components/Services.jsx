import { useState } from 'react';
import { Box, Container, Typography, Tabs, Tab, Grid, Card, CardContent, Stack } from '@mui/material';

const pillars = [
  {
    id: 'hydration',
    badge: 'Pillar I',
    badgeClass: 'section-badge--blue',
    title: 'B2B Corporate Hydration & Pantry Management',
    headline: 'Zero Capital Expenditure. 99.9% Network Uptime.',
    intro: 'Managing bottled water across national business networks is an expensive logistical headache. EPGL eliminates it entirely.',
    model: 'Water-as-a-Service (WaaS)',
    modelDesc: 'We design, install, and service state-of-the-art hot, normal and cold purification dispensers with SS 304 storage tanks, eliminating micro-plastic contaminations. All entirely on our own CAPEX/OPEX.',
    features: [
      { icon: '🛡️', title: 'Absolute Hygiene', desc: 'Direct-line purification without human contact or stagnant container storage.' },
      { icon: '📊', title: 'Total Accountability', desc: 'Predictive maintenance and filter tracking managed entirely by EPGL.' },
      { icon: '💰', title: 'Cost Dominance', desc: 'Pure water delivered at 25% to 40% less than standard commercial carboys.' },
      { icon: '🤝', title: 'Frictionless Partnership', desc: 'Zero installation fees. No minimum duration restrictions.' },
    ],
    accent: 'blue',
    color: '#3498db',
    bgColor: 'rgba(52, 152, 219, 0.08)',
    borderColor: 'rgba(52, 152, 219, 0.2)',
  },
  {
    id: 'forestry',
    badge: 'Pillar II',
    badgeClass: '',
    title: 'Indie Landscape Design & Private Forestry',
    headline: 'The Green Fixed Deposit: ₹499/- Per Sq. Yd.',
    intro: 'Stop waiting for speculative land price hikes. Convert your vacant plots into highly remunerative, carbon-offsetting estates.',
    model: 'Turn-Key Offer',
    modelDesc: 'A flat, all-inclusive rate of ₹499 per sq. yd. covers the entire 3-year lifecycle: professional soil mapping, scientific landscape design, high-grade sapling deployment, and intensive maintenance.',
    features: [
      { icon: '🌳', title: 'Premium Hardwood Timber', desc: 'Sheesham, Sagwan (Teak), or structural Bamboo for long-term value.' },
      { icon: '🍃', title: 'Cash-Crop Canopies', desc: 'Bay leaf, Mulberry, and location-specific spices or fruits.' },
      { icon: '📋', title: '99% Survival Commitment', desc: 'Legally committed 99% plant survival at annual reviews, 95% at Year 3 handover.' },
      { icon: '🗺️', title: 'Scientific Soil Mapping', desc: 'Custom-curated species maximizing long-term commercial yields.' },
    ],
    accent: 'green',
    color: '#2ecc71',
    bgColor: 'rgba(46, 204, 113, 0.08)',
    borderColor: 'rgba(46, 204, 113, 0.2)',
  },
  {
    id: 'microenv',
    badge: 'Pillar III',
    badgeClass: 'section-badge--amber',
    title: 'Self-Sustaining Micro-Environments & CSR',
    headline: 'Complete Coexistence. Solar, Rainwater, and the Voiceless.',
    intro: 'We design integrated community hubs that resolve municipal vulnerabilities while actively protecting stray animal populations.',
    model: 'Integrated Community Hubs',
    modelDesc: 'From solar commons to rainwater catchment systems — every installation is designed for environmental coexistence and absolute self-sustainability.',
    features: [
      { icon: '☀️', title: 'Solar Commons', desc: 'National-scale deployment of sensor-based Solar Street Lights and industrial High-Masts.' },
      { icon: '🌧️', title: 'Rainwater Catchment', desc: 'Advanced hydrological installations to mitigate urban flooding and store freshwater.' },
      { icon: '🐾', title: 'Stewardship of the Voiceless', desc: 'Supreme Court-compliant solar-lit shelters for community dogs and cats.' },
      { icon: '♻️', title: 'Circular Economy', desc: 'RO wastewater finances plant upkeep via local car washes and laundromats.' },
    ],
    accent: 'amber',
    color: '#d4a843',
    bgColor: 'rgba(212, 168, 67, 0.08)',
    borderColor: 'rgba(212, 168, 67, 0.2)',
  },
];

const gradientText = {
  background: 'linear-gradient(135deg, #2ecc71, #3498db)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);
  const pillar = pillars[activeTab];

  return (
    <Box
      component="section"
      id="services"
      sx={{
        pt: { xs: 5, md: 6 },
        pb: { xs: 8, md: 10 },
        backgroundColor: '#ffffff',
      }}
    >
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
            Our Services
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.85rem', sm: '2.2rem', md: '2.5rem' },
              fontWeight: 900,
              mb: 2,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Three Pillars of <Box component="span" sx={gradientText}>Disruptive Infrastructure</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#475569',
              fontSize: { xs: '0.95rem', md: '1.02rem' },
              lineHeight: 1.6,
              maxWidth: '650px',
              mx: 'auto',
            }}
          >
            Deep-dive into each service vertical engineered for national-scale impact.
          </Typography>
        </Box>

        {/* Custom Segmented Tab Bar */}
        <Box
          className="reveal"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            mb: 7,
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              p: 0.75,
              borderRadius: '20px',
              backgroundColor: '#f8fafc',
              border: '1px solid rgba(15, 23, 42, 0.06)',
              boxShadow: '0 4px 20px -5px rgba(0, 0, 0, 0.02)',
              gap: 1,
              flexWrap: { xs: 'wrap', sm: 'nowrap' },
              justifyContent: 'center',
            }}
          >
            {pillars.map((item, idx) => {
              const isActive = activeTab === idx;
              const icons = ['💧', '🌲', '☀️'];
              return (
                <Box
                  key={item.id}
                  onClick={() => setActiveTab(idx)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    px: { xs: 3, sm: 4.5 },
                    py: 1.75,
                    borderRadius: '14px',
                    cursor: 'pointer',
                    userSelect: 'none',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    color: isActive ? '#ffffff' : '#64748b',
                    backgroundColor: isActive ? item.color : 'transparent',
                    boxShadow: isActive ? `0 8px 25px -5px ${item.color}44` : 'none',
                    border: isActive ? `1px solid ${item.color}` : '1px solid transparent',
                    '&:hover': {
                      color: isActive ? '#ffffff' : item.color,
                      backgroundColor: isActive ? item.color : `${item.color}0a`,
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '1.2rem' }}>{icons[idx]}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 750 }}>
                    {item.badge.split(' ')[1]}. {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Active Pillar Content */}
        <Box key={pillar.id}>
          {/* Main info row */}
          <Grid container spacing={5} sx={{ mb: 7 }} className="reveal" alignItems="stretch">
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: '100px',
                  border: '1px solid',
                  borderColor: pillar.borderColor,
                  backgroundColor: pillar.bgColor,
                  color: pillar.color,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  mb: 3,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  width: 'fit-content',
                }}
              >
                {pillar.badge}
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 900, fontSize: { xs: '1.6rem', md: '1.95rem' }, mb: 2, color: '#0f172a', letterSpacing: '-0.02em' }}>
                {pillar.title}
              </Typography>
              <Typography variant="h6" sx={{ color: pillar.color, fontWeight: 800, fontSize: '1.05rem', mb: 3, letterSpacing: '-0.01em' }}>
                {pillar.headline}
              </Typography>
              <Typography variant="body1" sx={{ color: '#475569', mb: 4, lineHeight: 1.6, fontSize: '0.95rem', maxWidth: '550px' }}>
                {pillar.intro}
              </Typography>
            </Grid>

            {/* Interactive Visualization / Dashboard Widget */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', alignItems: 'stretch' }}>
              <Card
                sx={{
                  width: '100%',
                  borderRadius: '24px',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.04)',
                  backgroundColor: '#ffffff',
                  p: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Background decorative grid */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.02,
                    backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                    pointerEvents: 'none',
                  }}
                />

                {pillar.id === 'hydration' && (
                  <Box sx={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: pillar.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          WaaS System Telemetry
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: '#2ecc71',
                            animation: 'pulse 1.5s infinite',
                            '@keyframes pulse': {
                              '0%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(46, 204, 113, 0.7)' },
                              '70%': { transform: 'scale(1)', boxShadow: '0 0 0 5px rgba(46, 204, 113, 0)' },
                              '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(46, 204, 113, 0)' },
                            }
                          }} />
                          <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>Active Monitor</Typography>
                        </Box>
                      </Box>

                      <Typography variant="h5" sx={{ fontWeight: 850, color: '#0f172a', mb: 1, fontSize: '1.1rem' }}>
                        Asset Purification Performance
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', mb: 3.5 }}>
                        Predictive diagnostics track usage, storage tank levels, and cartridge lifespan autonomously.
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                      {/* Metric 1 */}
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#475569' }}>Purification Uptime</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 800, color: pillar.color }}>99.98%</Typography>
                        </Box>
                        <Box sx={{ width: '100%', height: 6, bgcolor: '#f1f5f9', borderRadius: 3, overflow: 'hidden' }}>
                          <Box sx={{ width: '99.98%', height: '100%', bgcolor: pillar.color }} />
                        </Box>
                      </Box>

                      {/* Metric 2 */}
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#475569' }}>Filter Health (Predictive)</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 800, color: '#27ae60' }}>94%</Typography>
                        </Box>
                        <Box sx={{ width: '100%', height: 6, bgcolor: '#f1f5f9', borderRadius: 3, overflow: 'hidden' }}>
                          <Box sx={{ width: '94%', height: '100%', bgcolor: '#2ecc71' }} />
                        </Box>
                      </Box>
                    </Box>

                    <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(15, 23, 42, 0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', textTransform: 'uppercase', fontWeight: 600 }}>Logistics Cost Reduction</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a' }}>25% - 40%</Typography>
                      </Box>
                      <Box sx={{ px: 2, py: 1, borderRadius: '12px', bgcolor: 'rgba(52, 152, 219, 0.05)', border: '1px solid rgba(52, 152, 219, 0.1)', color: pillar.color, fontSize: '0.8rem', fontWeight: 700 }}>
                        CAPEX: Zero
                      </Box>
                    </Box>
                  </Box>
                )}

                {pillar.id === 'forestry' && (
                  <Box sx={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: pillar.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Timber Asset Lifecycle
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#2ecc71', fontWeight: 700, px: 1.5, py: 0.25, bgcolor: 'rgba(46, 204, 113, 0.08)', borderRadius: '100px', border: '1px solid rgba(46, 204, 113, 0.15)' }}>
                          Legally Committed
                        </Typography>
                      </Box>

                      <Typography variant="h5" sx={{ fontWeight: 850, color: '#0f172a', mb: 1, fontSize: '1.1rem' }}>
                        Scientific Forestry Projection
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', mb: 3.5 }}>
                        Lifecycle management system guaranteeing timber survival from initial soil map to Year 3 handover.
                      </Typography>
                    </Box>

                    {/* Step Tracker */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pl: 3, position: 'relative', '&::before': { content: '""', position: 'absolute', left: '4px', top: '6px', bottom: '6px', width: '2px', backgroundColor: 'rgba(46, 204, 113, 0.15)' } }}>
                      {[
                        { step: 'Year 1: Sapling Density', status: 'Professional planting, scientific soil preparation' },
                        { step: 'Year 2: 99% Survival Review', status: 'Intensive inspection and replacement guarantee' },
                        { step: 'Year 3: Hardwood Handover', status: '95%+ mature asset delivery (Teak, Sheesham, Bamboo)' },
                      ].map((item, idx) => (
                        <Box key={idx} sx={{ position: 'relative' }}>
                          <Box sx={{ position: 'absolute', left: '-31px', top: '5px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffffff', border: `2.5px solid ${pillar.color}` }} />
                          <Typography variant="body2" sx={{ fontWeight: 750, color: '#475569', fontSize: '0.85rem' }}>{item.step}</Typography>
                          <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 0.25 }}>{item.status}</Typography>
                        </Box>
                      ))}
                    </Box>

                    <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(15, 23, 42, 0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', textTransform: 'uppercase', fontWeight: 600 }}>All-inclusive Turn-Key Rate</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a' }}>₹499 <Box component="span" sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#64748b' }}>/ sq. yd.</Box></Typography>
                      </Box>
                      <Box sx={{ px: 2, py: 1, borderRadius: '12px', bgcolor: 'rgba(46, 204, 113, 0.05)', border: '1px solid rgba(46, 204, 113, 0.15)', color: pillar.color, fontSize: '0.8rem', fontWeight: 700 }}>
                        Handover: 95%+
                      </Box>
                    </Box>
                  </Box>
                )}

                {pillar.id === 'microenv' && (
                  <Box sx={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: pillar.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Circular Community Flow
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: '#d4a843',
                            animation: 'pulse-gold 1.5s infinite',
                            '@keyframes pulse-gold': {
                              '0%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(212, 168, 67, 0.7)' },
                              '70%': { transform: 'scale(1)', boxShadow: '0 0 0 5px rgba(212, 168, 67, 0)' },
                              '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(212, 168, 67, 0)' },
                            }
                          }} />
                          <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>Self-Funding Loop</Typography>
                        </Box>
                      </Box>

                      <Typography variant="h5" sx={{ fontWeight: 850, color: '#0f172a', mb: 1, fontSize: '1.1rem' }}>
                        Integrated CSR Eco-Hub
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', mb: 3.5 }}>
                        Reject water runoff feeds commercial operations (laundromats, car washes) to sustain the filtration assets.
                      </Typography>
                    </Box>

                    {/* Circular visual flow */}
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                      {[
                        { title: '☀️ Solar Commons', val: 'Sensor Streetlights & Masts' },
                        { title: '🌧️ Hydrological Capture', val: 'Rainwater Flooding Mitigation' },
                        { title: '🐾 Animal Welfare', val: 'Rescue, Vaccinate & Adopt' },
                        { title: '♻️ Reject Wastewater', val: 'Finances Plant Maintenance' },
                      ].map((item, idx) => (
                        <Box key={idx} sx={{ p: 1.5, borderRadius: '12px', border: '1px solid rgba(15, 23, 42, 0.05)', bgcolor: 'rgba(212, 168, 67, 0.02)' }}>
                          <Typography variant="body2" sx={{ fontWeight: 750, color: '#475569', fontSize: '0.8rem' }}>{item.title}</Typography>
                          <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 0.25 }}>{item.val}</Typography>
                        </Box>
                      ))}
                    </Box>

                    <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(15, 23, 42, 0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', textTransform: 'uppercase', fontWeight: 600 }}>Upkeep Dependability</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a' }}>100% <Box component="span" sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#64748b' }}>Self-Sustaining</Box></Typography>
                      </Box>
                      <Box sx={{ px: 2, py: 1, borderRadius: '12px', bgcolor: 'rgba(212, 168, 67, 0.05)', border: '1px solid rgba(212, 168, 67, 0.15)', color: pillar.color, fontSize: '0.8rem', fontWeight: 700 }}>
                        Municipal Aid
                      </Box>
                    </Box>
                  </Box>
                )}
              </Card>
            </Grid>
          </Grid>

          {/* Features Grid */}
          <Grid container spacing={4}>
            {pillar.features.map((feat, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i} className={`reveal reveal-delay-${i + 1}`}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: '24px',
                    border: '1px solid rgba(15, 23, 42, 0.07)',
                    boxShadow: '0 4px 20px -5px rgba(0, 0, 0, 0.02)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      borderColor: pillar.color,
                      transform: 'translateY(-6px)',
                      boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.06)',
                      '& .feature-icon-box': {
                        transform: 'scale(1.08) translateY(-2px)',
                        boxShadow: `0 8px 20px ${pillar.color}20`,
                      }
                    },
                  }}
                >
                  <CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box
                      className="feature-icon-box"
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${pillar.color}0a`,
                        color: pillar.color,
                        fontSize: '1.4rem',
                        mb: 2.5,
                        border: `1px solid ${pillar.color}15`,
                        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.01)',
                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      {feat.icon}
                    </Box>
                    <Typography variant="h6" component="h4" sx={{ fontWeight: 800, fontSize: '0.95rem', mb: 1, color: '#0f172a', letterSpacing: '-0.01em' }}>
                      {feat.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.5, flexGrow: 1, fontSize: '0.85rem' }}>
                      {feat.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
