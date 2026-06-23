import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Stack,
  CircularProgress,
  Collapse,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import ForestIcon from '@mui/icons-material/Forest';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';

/* ─────────────────────────────────────────────
   Design Tokens (Linear/Stripe Inspired)
   ───────────────────────────────────────────── */
const T = {
  bg: '#ffffff',
  cardBg: '#ffffff',
  border: 'rgba(15, 23, 42, 0.08)',
  borderHover: 'rgba(15, 23, 42, 0.16)',
  green: '#2ecc71',
  greenLight: 'rgba(46, 204, 113, 0.04)',
  greenBorder: 'rgba(46, 204, 113, 0.15)',
  red: '#e74c3c',
  redLight: 'rgba(231, 76, 60, 0.04)',
  redBorder: 'rgba(231, 76, 60, 0.15)',
  amber: '#f39c12',
  amberLight: 'rgba(243, 156, 18, 0.04)',
  amberBorder: 'rgba(243, 156, 18, 0.15)',
  text: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#94a3b8',
  radius: '16px',
  radiusSm: '10px',
  radiusXs: '8px',
  shadow: '0 1px 3px rgba(0,0,0,0.01), 0 10px 40px -20px rgba(0,0,0,0.04)',
  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  font: '"Inter", -apple-system, sans-serif',
};

const inputSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: '#f8fafc',
    borderRadius: T.radiusSm,
    fontSize: '0.875rem',
    fontFamily: T.font,
    transition: T.transition,
    '& fieldset': { borderColor: T.border, transition: T.transition },
    '&:hover fieldset': { borderColor: T.borderHover },
    '&.Mui-focused fieldset': { borderColor: T.text, borderWidth: '1.5px' },
    '&.Mui-focused': { backgroundColor: '#fff' },
  },
  '& .MuiInputLabel-root': { color: T.textMuted, fontSize: '0.85rem', fontFamily: T.font, '&.Mui-focused': { color: T.text, fontWeight: 600 } },
  '& .MuiOutlinedInput-input': { color: T.text, fontFamily: T.font },
};

/* ─────────────────────────────────────────────
   Mock Client Data
   ───────────────────────────────────────────── */
const MOCK_CLIENTS = {
  'EPGL-100': { companyName: 'Tata Steel Ltd', siteAddress: 'Kalinganagar Industrial Area, Duburi, Odisha - 755026', contactName: 'R. K. Sen (Facility Mgr)', contactPhone: '+91 94370 12345' },
  'EPGL-200': { companyName: 'ICICI Corporate Office', siteAddress: 'Bandra Kurla Complex, Mumbai, Maharashtra - 400051', contactName: 'Ananya Sharma (Procurement)', contactPhone: '+91 98200 98765' },
  'EPGL-300': { companyName: 'Hindustan Zinc Ltd', siteAddress: 'Yashad Bhawan, Udaipur, Rajasthan - 313004', contactName: 'Vikram Singh (Operations)', contactPhone: '+91 294 2412345' },
  'client@example.com': { companyName: 'Green Canopy Ventures', siteAddress: 'Whitefield Main Road, Bangalore, Karnataka - 560066', contactName: 'Nikhil Gowda', contactPhone: '+91 80 4123 4567' },
};

/* ─────────────────────────────────────────────
   Image Compression Utility
   ───────────────────────────────────────────── */
const compressImage = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        const max = 800;
        if (w > h) { if (w > max) { h *= max / w; w = max; } }
        else { if (h > max) { w *= max / h; h = max; } }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });

/* ─────────────────────────────────────────────
   Steps Config
   ───────────────────────────────────────────── */
const STEPS = ['Intent & Asset', 'Client Verification', 'SLA & Context'];

/* ─────────────────────────────────────────────
   Asset Categories
   ───────────────────────────────────────────── */
const ASSETS = [
  { key: 'water-dispenser', label: 'Water Dispenser', sub: 'B2B purification', Icon: WaterDropIcon },
  { key: 'community-ro', label: 'Community RO', sub: 'High-capacity RO', Icon: FilterAltIcon },
  { key: 'solar', label: 'Solar Lights', sub: 'Off-grid lighting', Icon: WbSunnyIcon },
  { key: 'rainwater', label: 'Rain Catchment', sub: 'Rain harvesting', Icon: ThunderstormIcon },
  { key: 'forestry', label: 'Forestry Plot', sub: 'Timber & landscape', Icon: ForestIcon },
];

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */
export default function ServiceRequest({ selectedType, setSelectedType, step, setStep }) {
  const [localStep, setLocalStep] = useState(1);
  const [localSelectedType, setLocalSelectedType] = useState('');

  const currentStep = step !== undefined ? step : localStep;
  const setCurrentStep = setStep || setLocalStep;
  const intentType = selectedType && selectedType !== '' ? selectedType : localSelectedType;
  const setIntentType = (val) => { if (setSelectedType) setSelectedType(val); setLocalSelectedType(val); };

  const [formData, setFormData] = useState({
    clientId: '', companyName: '', siteAddress: '', contactName: '', contactPhone: '',
    assetCategory: '', urgencyLevel: 'standard', description: '', attachment: null, attachmentName: '',
  });
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(null);
  const [compressing, setCompressing] = useState(false);
  const [compressionRatio, setCompressionRatio] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync from Hero CTAs
  useEffect(() => { if (selectedType) setIntentType(selectedType); }, [selectedType]);

  // Debounced contract verification
  useEffect(() => {
    if (!formData.clientId) { setVerificationSuccess(null); return; }
    setIsVerifying(true); setVerificationSuccess(null);
    const t = setTimeout(() => {
      const m = MOCK_CLIENTS[formData.clientId];
      if (m) {
        setFormData(p => ({ ...p, ...m }));
        setVerificationSuccess(true);
      } else {
        setVerificationSuccess(false);
      }
      setIsVerifying(false);
    }, 800);
    return () => clearTimeout(t);
  }, [formData.clientId]);

  const handleAssetSelect = (key) => {
    setFormData(p => ({ ...p, assetCategory: key }));
    setCurrentStep(2);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (file.type.startsWith('image/')) {
      setCompressing(true);
      try {
        const c = await compressImage(file);
        const savings = Math.round(((file.size - (c.length - c.indexOf(',') - 1) * 0.75) / file.size) * 100);
        setFormData(p => ({ ...p, attachment: c, attachmentName: file.name }));
        setCompressionRatio(savings > 0 ? savings : 12);
      } catch {
        setFormData(p => ({ ...p, attachment: file, attachmentName: file.name }));
      } finally {
        setCompressing(false);
      }
    } else {
      setFormData(p => ({ ...p, attachment: file, attachmentName: file.name }));
      setCompressionRatio(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const handleReset = () => {
    setFormData({
      clientId: '', companyName: '', siteAddress: '', contactName: '', contactPhone: '',
      assetCategory: '', urgencyLevel: 'standard', description: '', attachment: null, attachmentName: ''
    });
    setIntentType('');
    setIsManualEntry(false);
    setVerificationSuccess(null);
    setCompressionRatio(null);
    setSubmitted(false);
    setCurrentStep(1);
  };

  const sla = (() => {
    switch (formData.urgencyLevel) {
      case 'critical':
        return {
          text: 'Emergency Dispatch — Regional manager notified. On-site unit mobilized. System callback within 15 minutes.',
          color: T.red,
          bg: T.redLight,
          border: T.redBorder
        };
      case 'urgent':
        return {
          text: 'Priority Response — Engineer assigned. On-site arrival guaranteed within 4 hours.',
          color: T.amber,
          bg: T.amberLight,
          border: T.amberBorder
        };
      default:
        return {
          text: 'Standard Protocol — Routine maintenance scheduled. Technical resolution target within 24 hours.',
          color: T.green,
          bg: T.greenLight,
          border: T.greenBorder
        };
    }
  })();

  return (
    <Box component="section" id="service-request" sx={{ py: { xs: 6, md: 8 }, backgroundColor: T.bg }}>
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: { xs: 2, sm: 3 } }}>

        {/* ── Section Header ── */}
        <Box className="reveal" sx={{ textAlign: 'center', mb: 5 }}>
          <Box sx={{
            display: 'inline-flex', alignItems: 'center', gap: 0.75,
            px: 1.75, py: 0.5, mb: 2, borderRadius: '100px',
            backgroundColor: T.greenLight, border: `1px solid ${T.greenBorder}`,
            fontSize: '0.7rem', fontWeight: 700, color: T.green,
            textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: T.font,
          }}>
            <VerifiedOutlinedIcon sx={{ fontSize: '0.85rem', color: '#0f172a' }} />
            SERVICE DISPATCH & QUOTING
          </Box>
          <Typography sx={{
            fontSize: { xs: '1.65rem', md: '2.1rem' }, fontWeight: 800,
            color: T.text, letterSpacing: '-0.03em', fontFamily: T.font,
            lineHeight: 1.2, mb: 1.5,
          }}>
            Report & Request Infrastructure Services
          </Typography>
          <Typography sx={{
            fontSize: '0.88rem', color: T.textSecondary, lineHeight: 1.6,
            maxWidth: 580, mx: 'auto', fontFamily: T.font,
          }}>
            Rapid ticket routing for corporate water systems, solar setups, private forestry, and community RO facilities across all active regions.
          </Typography>
        </Box>

        {/* ── Main Container (Split-Panel Card) ── */}
        <Box
          className="reveal"
          sx={{
            backgroundColor: T.cardBg,
            borderRadius: '16px',
            border: `1px solid ${T.border}`,
            boxShadow: T.shadow,
            overflow: 'hidden',
            transition: T.transition,
          }}
        >
          {submitted ? (
            /* ═══ Success State ═══ */
            <Box sx={{ textAlign: 'center', py: 8, px: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2.5 }}>
              <Box sx={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: T.greenLight, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1.5px solid ${T.greenBorder}` }}>
                <CheckCircleOutlineIcon sx={{ fontSize: '2rem', color: T.green }} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: T.text, fontFamily: T.font, letterSpacing: '-0.02em', mb: 1 }}>
                  Request Dispatched Successfully
                </Typography>
                <Typography sx={{ fontSize: '0.85rem', color: T.textSecondary, maxWidth: 440, mx: 'auto', lineHeight: 1.6, fontFamily: T.font }}>
                  {intentType === 'breakdown'
                    ? 'Your emergency breakdown ticket is active. Our engineering unit will respond within the specified SLA window.'
                    : 'Your quote request has been routed to commercial analysis. A proposal agent will connect within 24 hours.'}
                </Typography>
              </Box>
              <Button onClick={handleReset} sx={{
                mt: 1, px: 3.5, height: 42, borderRadius: T.radiusSm, textTransform: 'none',
                fontWeight: 600, fontSize: '0.82rem', color: T.textSecondary, border: `1px solid ${T.border}`,
                fontFamily: T.font, transition: T.transition, backgroundColor: 'transparent',
                '&:hover': { borderColor: T.borderHover, backgroundColor: '#f8fafc' },
              }}>
                Create another request
              </Button>
            </Box>
          ) : (
            <Grid container sx={{ minHeight: 520 }}>
              
              {/* ═══ LEFT PANEL: Checklist Stepper & Live Summary ═══ */}
              <Grid size={{ xs: 12, md: 4.2 }} sx={{
                backgroundColor: '#f8fafc',
                borderRight: { md: `1px solid ${T.border}` },
                borderBottom: { xs: `1px solid ${T.border}`, md: 'none' },
                p: { xs: 3, sm: 4 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}>
                <Box>
                  <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.1em', mb: 3.5, fontFamily: T.font, textTransform: 'uppercase' }}>
                    Service Gateway
                  </Typography>

                  {/* Vertical Stepper */}
                  <Stack spacing={3.5} sx={{ mb: 4 }}>
                    {[
                      { title: 'Intent & Asset', desc: 'Select dispatch or proposal type' },
                      { title: 'Client Verification', desc: 'Contract lookup or manually register' },
                      { title: 'SLA & Context', desc: 'Define urgency and context details' },
                    ].map((s, i) => {
                      const stepNum = i + 1;
                      const isDone = currentStep > stepNum;
                      const isActive = currentStep === stepNum;
                      return (
                        <Box key={i} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                          <Box sx={{
                            width: 24, height: 24, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.72rem', fontWeight: 700, fontFamily: T.font,
                            backgroundColor: isDone ? T.green : isActive ? T.text : '#ffffff',
                            color: isDone || isActive ? '#ffffff' : T.textMuted,
                            border: isActive ? `2.5px solid ${T.text}` : isDone ? `2px solid ${T.green}` : `1.5px solid ${T.border}`,
                            transition: T.transition,
                            flexShrink: 0,
                          }}>
                            {isDone ? '✓' : stepNum}
                          </Box>
                          <Box>
                            <Typography sx={{ fontSize: '0.82rem', fontWeight: isActive ? 700 : 600, color: isActive ? T.text : T.textSecondary, fontFamily: T.font, lineHeight: 1.2 }}>
                              {s.title}
                            </Typography>
                            <Typography sx={{ fontSize: '0.7rem', color: T.textMuted, fontFamily: T.font, mt: 0.25 }}>
                              {s.desc}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Stack>
                </Box>

                {/* Live Ticket Draft Summary */}
                <Box sx={{
                  border: `1.5px solid ${T.border}`,
                  backgroundColor: '#ffffff',
                  borderRadius: T.radiusSm,
                  p: 2.5,
                  mt: { xs: 2, md: 4 },
                }}>
                  <Typography sx={{ fontSize: '0.62rem', fontWeight: 800, color: T.textSecondary, letterSpacing: '0.08em', mb: 2, fontFamily: T.font, textTransform: 'uppercase' }}>
                    Ticket Summary
                  </Typography>
                  <Stack spacing={1.25}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '0.72rem', color: T.textSecondary, fontFamily: T.font }}>Type:</Typography>
                      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: intentType === 'breakdown' ? T.red : intentType === 'quote' ? T.green : T.textMuted, fontFamily: T.font }}>
                        {intentType === 'breakdown' ? 'Emergency Dispatch' : intentType === 'quote' ? 'Commercial Quote' : 'Pending selection'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '0.72rem', color: T.textSecondary, fontFamily: T.font }}>Target Asset:</Typography>
                      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: formData.assetCategory ? T.text : T.textMuted, fontFamily: T.font }}>
                        {formData.assetCategory ? ASSETS.find(a => a.key === formData.assetCategory)?.label : 'Pending selection'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '0.72rem', color: T.textSecondary, fontFamily: T.font }}>Client:</Typography>
                      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: formData.companyName ? T.text : T.textMuted, fontFamily: T.font, maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {formData.companyName || 'Enter company details'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '0.72rem', color: T.textSecondary, fontFamily: T.font }}>SLA Response:</Typography>
                      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: formData.urgencyLevel === 'critical' ? T.red : formData.urgencyLevel === 'urgent' ? T.amber : T.green, fontFamily: T.font }}>
                        {formData.urgencyLevel === 'critical' ? '15 Minutes Callback' : formData.urgencyLevel === 'urgent' ? '4 Hours On-site' : '24 Hours target'}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>

              {/* ═══ RIGHT PANEL: Form Inputs & Workspace ═══ */}
              <Grid size={{ xs: 12, md: 7.8 }} sx={{
                p: { xs: 3, sm: 4 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: '#ffffff',
              }}>
                
                {/* Mobile Stepper Header */}
                <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', justifyContent: 'space-between', mb: 3, pb: 1.5, borderBottom: `1px solid ${T.border}` }}>
                  <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: T.text, fontFamily: T.font }}>
                    Step {currentStep} of 3: {STEPS[currentStep - 1]}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {[1, 2, 3].map((stepNum) => (
                      <Box
                        key={stepNum}
                        sx={{
                          width: 20,
                          height: 4,
                          borderRadius: '2px',
                          backgroundColor: stepNum === currentStep ? T.text : stepNum < currentStep ? T.green : '#e2e8f0',
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* ═══════════════════════════════
                    STEP 1: Intent & Asset Selection
                   ═══════════════════════════════ */}
                {currentStep === 1 && (
                  <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography sx={{ fontWeight: 855, fontSize: '1.1rem', color: T.text, fontFamily: T.font, letterSpacing: '-0.02em', mb: 0.5 }}>
                      Select Request Type & Asset
                    </Typography>
                    <Typography sx={{ fontSize: '0.78rem', color: T.textSecondary, fontFamily: T.font, mb: 3 }}>
                      Configure the dispatch routing type and select the targeting infrastructure asset.
                    </Typography>

                    {/* Intent Options */}
                    <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', mb: 1.5, fontFamily: T.font, textTransform: 'uppercase' }}>
                      Request Intent
                    </Typography>

                    <Grid container spacing={2} sx={{ mb: 3.5 }}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Box
                          onClick={() => setIntentType('breakdown')}
                          sx={{
                            cursor: 'pointer', borderRadius: T.radius, p: 2.5,
                            border: '1.5px solid',
                            borderColor: intentType === 'breakdown' ? T.text : T.border,
                            backgroundColor: intentType === 'breakdown' ? 'rgba(15, 23, 42, 0.02)' : '#ffffff',
                            transition: T.transition,
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            '&:hover': { borderColor: intentType === 'breakdown' ? T.text : T.borderHover },
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                            <ReportProblemOutlinedIcon sx={{ fontSize: '1.3rem', color: T.text }} />
                            <Box sx={{
                              width: 16, height: 16, borderRadius: '50%',
                              border: `1.5px solid ${intentType === 'breakdown' ? T.text : T.textMuted}`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {intentType === 'breakdown' && <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: T.text }} />}
                            </Box>
                          </Box>
                          <Box>
                            <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: T.text, fontFamily: T.font, mb: 0.5 }}>
                              Report Asset Breakdown
                            </Typography>
                            <Typography sx={{ fontSize: '0.72rem', color: T.textSecondary, fontFamily: T.font, lineHeight: 1.4 }}>
                              For active contract holders requiring immediate on-site engineer dispatch & service calls.
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Box
                          onClick={() => setIntentType('quote')}
                          sx={{
                            cursor: 'pointer', borderRadius: T.radius, p: 2.5,
                            border: '1.5px solid',
                            borderColor: intentType === 'quote' ? T.text : T.border,
                            backgroundColor: intentType === 'quote' ? 'rgba(15, 23, 42, 0.02)' : '#ffffff',
                            transition: T.transition,
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            '&:hover': { borderColor: intentType === 'quote' ? T.text : T.borderHover },
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                            <AssignmentOutlinedIcon sx={{ fontSize: '1.3rem', color: T.text }} />
                            <Box sx={{
                              width: 16, height: 16, borderRadius: '50%',
                              border: `1.5px solid ${intentType === 'quote' ? T.text : T.textMuted}`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {intentType === 'quote' && <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: T.text }} />}
                            </Box>
                          </Box>
                          <Box>
                            <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: T.text, fontFamily: T.font, mb: 0.5 }}>
                              Request Commercial Quote
                            </Typography>
                            <Typography sx={{ fontSize: '0.72rem', color: T.textSecondary, fontFamily: T.font, lineHeight: 1.4 }}>
                              For new clients requesting customized proposals, site assessments, or procurement pricing models.
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>

                    {/* Asset Cards */}
                    <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', mb: 1.5, fontFamily: T.font, textTransform: 'uppercase' }}>
                      Asset Category
                    </Typography>

                    <Grid container spacing={1.5} sx={{ mb: 2 }}>
                      {ASSETS.map((a) => {
                        const sel = formData.assetCategory === a.key;
                        return (
                          <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={a.key}>
                            <Box
                              onClick={() => handleAssetSelect(a.key)}
                              sx={{
                                cursor: 'pointer', borderRadius: T.radius,
                                border: '1.5px solid', borderColor: sel ? T.green : T.border,
                                backgroundColor: sel ? T.greenLight : '#ffffff',
                                p: 2, textAlign: 'center', transition: T.transition,
                                display: 'flex', flexDirection: 'column', height: '100%',
                                justifyContent: 'center', alignItems: 'center',
                                '&:hover': {
                                  transform: 'translateY(-2px)',
                                  borderColor: sel ? T.green : T.borderHover,
                                },
                              }}
                            >
                              <Box sx={{
                                width: 38, height: 38, borderRadius: T.radiusSm, mb: 1,
                                backgroundColor: sel ? 'rgba(46, 204, 113, 0.1)' : '#f8fafc',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                transition: T.transition,
                              }}>
                                <a.Icon sx={{ fontSize: '1.15rem', color: '#0f172a' }} />
                              </Box>
                              <Typography sx={{ fontWeight: 700, fontSize: '0.75rem', color: T.text, fontFamily: T.font, mb: 0.25 }}>
                                {a.label}
                              </Typography>
                              <Typography sx={{ fontSize: '0.6rem', color: T.textSecondary, fontFamily: T.font, lineHeight: 1.2 }}>
                                {a.sub}
                              </Typography>
                            </Box>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Box>
                )}

                {/* ═══════════════════════════════
                    STEP 2: Client Verification
                   ═══════════════════════════════ */}
                {currentStep === 2 && (
                  <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: T.text, fontFamily: T.font, letterSpacing: '-0.02em', mb: 0.5 }}>
                      {intentType === 'breakdown' ? 'Verify Service Contract' : 'Commercial Client Registration'}
                    </Typography>
                    <Typography sx={{ fontSize: '0.78rem', color: T.textSecondary, fontFamily: T.font, mb: 3 }}>
                      {intentType === 'breakdown'
                        ? 'Search for active records from your Client ID/email or complete details manually.'
                        : 'Register details below to structure your commercial quotation proposal.'}
                    </Typography>

                    {/* Contract Lookup */}
                    {intentType === 'breakdown' && !isManualEntry && (
                      <Box sx={{ mb: 3.5 }}>
                        <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', mb: 1, fontFamily: T.font, textTransform: 'uppercase' }}>
                          Contract ID Lookup
                        </Typography>
                        <TextField
                          placeholder="Enter Client ID or email (try: EPGL-100)"
                          fullWidth size="small"
                          value={formData.clientId}
                          onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                          sx={inputSx}
                          InputProps={{
                            endAdornment: isVerifying && <CircularProgress size={16} sx={{ mr: 1, color: T.textMuted }} />
                          }}
                        />
                        {verificationSuccess === true && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                            <CheckCircleOutlineIcon sx={{ fontSize: '0.85rem', color: T.green }} />
                            <Typography sx={{ color: T.green, fontSize: '0.72rem', fontWeight: 600, fontFamily: T.font }}>
                              Contract verified — profile loaded successfully
                            </Typography>
                          </Box>
                        )}
                        {verificationSuccess === false && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                            <ReportProblemOutlinedIcon sx={{ fontSize: '0.85rem', color: T.red }} />
                            <Typography sx={{ color: T.red, fontSize: '0.72rem', fontWeight: 600, fontFamily: T.font }}>
                              ID not found — verify details or switch to manual entry below
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    )}

                    {/* Section Header with Manual Entry Toggle */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                      <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', fontFamily: T.font, textTransform: 'uppercase' }}>
                        Site Details
                      </Typography>
                      {intentType === 'breakdown' && (
                        <Button
                          size="small"
                          onClick={() => {
                            setIsManualEntry(!isManualEntry);
                            setVerificationSuccess(null);
                            setFormData(p => ({ ...p, clientId: '', companyName: '', siteAddress: '', contactName: '', contactPhone: '' }));
                          }}
                          sx={{
                            textTransform: 'none', color: T.green, fontSize: '0.72rem', fontWeight: 600,
                            fontFamily: T.font, minWidth: 'auto', p: 0, '&:hover': { color: '#27ae60', background: 'transparent' }
                          }}
                        >
                          {isManualEntry ? 'Use contract lookup' : 'Enter details manually'}
                        </Button>
                      )}
                    </Box>

                    {/* Site Details Grid Fields - FIXED alignment */}
                    <Grid container spacing={2.5} sx={{ mb: 4 }}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          label="Company name *"
                          fullWidth size="small"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          disabled={!isManualEntry && intentType === 'breakdown' && verificationSuccess === true}
                          sx={inputSx}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          label="Site address *"
                          fullWidth size="small"
                          value={formData.siteAddress}
                          onChange={(e) => setFormData({ ...formData, siteAddress: e.target.value })}
                          disabled={!isManualEntry && intentType === 'breakdown' && verificationSuccess === true}
                          sx={inputSx}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          label="Contact person *"
                          fullWidth size="small"
                          value={formData.contactName}
                          onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                          disabled={!isManualEntry && intentType === 'breakdown' && verificationSuccess === true}
                          sx={inputSx}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          label="Phone number *"
                          placeholder="+91 XXXXX XXXXX"
                          fullWidth size="small"
                          value={formData.contactPhone}
                          onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                          disabled={!isManualEntry && intentType === 'breakdown' && verificationSuccess === true}
                          sx={inputSx}
                        />
                      </Grid>
                    </Grid>

                    {/* Navigation Buttons */}
                    <Stack direction="row" justifyContent="space-between" sx={{ mt: 'auto', pt: 2 }}>
                      <Button
                        onClick={() => setCurrentStep(1)}
                        startIcon={<ArrowBackIcon sx={{ fontSize: '0.85rem !important' }} />}
                        sx={{
                          height: 42, px: 2.5, borderRadius: T.radiusSm, textTransform: 'none', fontWeight: 600,
                          fontSize: '0.8rem', color: T.textSecondary, border: `1.5px solid rgba(15, 23, 42, 0.08)`, fontFamily: T.font,
                          transition: T.transition, backgroundColor: 'transparent',
                          '&:hover': { borderColor: 'rgba(15, 23, 42, 0.16)', backgroundColor: '#f8fafc' },
                        }}
                      >
                        Back
                      </Button>
                      <Button
                        disabled={!formData.companyName || !formData.siteAddress || !formData.contactName || !formData.contactPhone}
                        onClick={() => setCurrentStep(3)}
                        endIcon={<ArrowForwardIcon sx={{ fontSize: '0.85rem !important' }} />}
                        sx={{
                          height: 42, px: 3, borderRadius: T.radiusSm, textTransform: 'none', fontWeight: 700,
                          fontSize: '0.8rem', fontFamily: T.font, transition: T.transition,
                          backgroundColor: '#0f172a', color: '#fff',
                          '&:hover': { backgroundColor: '#1e293b' },
                          '&.Mui-disabled': { backgroundColor: '#e2e8f0', color: '#94a3b8', boxShadow: 'none' },
                        }}
                      >
                        Continue
                      </Button>
                    </Stack>
                  </Box>
                )}

                {/* ═══════════════════════════════
                    STEP 3: Urgency & Context
                   ═══════════════════════════════ */}
                {currentStep === 3 && (
                  <form onSubmit={handleSubmit} style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: T.text, fontFamily: T.font, letterSpacing: '-0.02em', mb: 0.5 }}>
                        Urgency & Request Details
                      </Typography>
                      <Typography sx={{ fontSize: '0.78rem', color: T.textSecondary, fontFamily: T.font, mb: 3.5 }}>
                        Choose the dispatch priority details and describe the failure context.
                      </Typography>

                      {/* Urgency Selector */}
                      <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', mb: 1.5, fontFamily: T.font, textTransform: 'uppercase' }}>
                        Urgency Level
                      </Typography>

                      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
                        {[
                          { key: 'standard', label: 'Routine Protocol', sub: '24hr Target SLA', color: T.green, bg: T.greenLight, border: T.greenBorder },
                          { key: 'urgent', label: 'Urgent Dispatch', sub: '4hr On-site SLA', color: T.amber, bg: T.amberLight, border: T.amberBorder },
                          { key: 'critical', label: 'Emergency call', sub: '15m Mobilization', color: T.red, bg: T.redLight, border: T.redBorder },
                        ].map((u) => {
                          const sel = formData.urgencyLevel === u.key;
                          return (
                            <Box
                              key={u.key}
                              onClick={() => setFormData({ ...formData, urgencyLevel: u.key })}
                              sx={{
                                cursor: 'pointer', flex: 1, textAlign: 'center',
                                py: 1.5, px: 1, borderRadius: T.radiusSm,
                                border: '1.5px solid',
                                borderColor: sel ? u.color : 'rgba(15, 23, 42, 0.08)',
                                backgroundColor: sel ? u.bg : '#ffffff',
                                transition: T.transition,
                                '&:hover': { borderColor: sel ? u.color : 'rgba(15, 23, 42, 0.16)' },
                              }}
                            >
                              <Typography sx={{ fontWeight: 700, fontSize: '0.78rem', color: sel ? u.color : T.text, fontFamily: T.font }}>
                                {u.label}
                              </Typography>
                              <Typography sx={{ fontSize: '0.62rem', color: T.textSecondary, fontFamily: T.font, mt: 0.25 }}>
                                {u.sub}
                              </Typography>
                            </Box>
                          );
                        })}
                      </Stack>

                      {/* Dynamic SLA Warning Message */}
                      <Collapse in={true}>
                        <Box sx={{
                          mb: 3.5, px: 2, py: 1.5, borderRadius: T.radiusSm,
                          backgroundColor: sla.bg, border: `1px solid ${sla.border}`,
                          transition: T.transition,
                        }}>
                          <Typography sx={{ fontWeight: 600, fontSize: '0.75rem', color: sla.color, fontFamily: T.font, lineHeight: 1.5 }}>
                            {sla.text}
                          </Typography>
                        </Box>
                      </Collapse>

                      {/* Description Area */}
                      <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', mb: 1, fontFamily: T.font, textTransform: 'uppercase' }}>
                        Description of Issue / Scope
                      </Typography>
                      <TextField
                        placeholder="Provide details about the issue context, specific failure coordinates, or procurement scope..."
                        multiline rows={3} required fullWidth size="small"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        sx={{ ...inputSx, mb: 3 }}
                      />

                      {/* File upload */}
                      <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: T.textMuted, letterSpacing: '0.08em', mb: 1, fontFamily: T.font, textTransform: 'uppercase' }}>
                        Attachments
                      </Typography>
                      <Box sx={{
                        mb: 2.5, p: 2.5, borderRadius: T.radiusSm,
                        border: `1.5px dashed rgba(15, 23, 42, 0.12)`,
                        backgroundColor: '#f8fafc',
                        textAlign: 'center', transition: T.transition,
                        cursor: 'pointer',
                        '&:hover': { borderColor: 'rgba(15, 23, 42, 0.24)', backgroundColor: '#f1f5f9' },
                      }}>
                        <Button component="label" sx={{
                          textTransform: 'none', color: T.textSecondary, fontWeight: 600,
                          fontSize: '0.78rem', fontFamily: T.font, gap: 1, p: 0, minWidth: 'auto',
                          '&:hover': { background: 'transparent' }
                        }}>
                          <CloudUploadOutlinedIcon sx={{ fontSize: '1.2rem', color: '#0f172a' }} />
                          {formData.attachmentName || 'Upload image or video context'}
                          <input type="file" accept="image/*,video/*" hidden onChange={handleFileChange} />
                        </Button>
                        {compressing && <CircularProgress size={14} sx={{ ml: 1, color: T.textMuted }} />}
                      </Box>

                      {compressionRatio !== null && (
                        <Typography sx={{ color: T.green, fontSize: '0.68rem', mt: -1.75, mb: 2.5, fontWeight: 600, fontFamily: T.font }}>
                          ✓ Image compressed by {compressionRatio}% for cellular speed optimization
                        </Typography>
                      )}
                    </Box>

                    {/* Navigation Buttons */}
                    <Stack direction="row" justifyContent="space-between" sx={{ mt: 'auto', pt: 2 }}>
                      <Button
                        onClick={() => setCurrentStep(2)}
                        startIcon={<ArrowBackIcon sx={{ fontSize: '0.85rem !important' }} />}
                        sx={{
                          height: 42, px: 2.5, borderRadius: T.radiusSm, textTransform: 'none', fontWeight: 600,
                          fontSize: '0.8rem', color: T.textSecondary, border: `1.5px solid rgba(15, 23, 42, 0.08)`, fontFamily: T.font,
                          transition: T.transition, backgroundColor: 'transparent',
                          '&:hover': { borderColor: 'rgba(15, 23, 42, 0.16)', backgroundColor: '#f8fafc' },
                        }}
                      >
                        Back
                      </Button>
                      <Button
                        type="submit" disabled={isSubmitting || !formData.description}
                        endIcon={!isSubmitting && <ArrowForwardIcon sx={{ fontSize: '0.85rem !important' }} />}
                        sx={{
                          height: 42, px: 3.5, borderRadius: T.radiusSm, textTransform: 'none', fontWeight: 700,
                          fontSize: '0.8rem', fontFamily: T.font, transition: T.transition,
                          backgroundColor: intentType === 'breakdown' ? '#e74c3c' : '#2ecc71',
                          color: '#fff',
                          '&:hover': {
                            backgroundColor: intentType === 'breakdown' ? '#c0392b' : '#27ae60',
                          },
                          '&.Mui-disabled': { backgroundColor: '#e2e8f0', color: '#94a3b8', boxShadow: 'none' },
                        }}
                      >
                        {isSubmitting ? (
                          <Stack direction="row" spacing={1} alignItems="center">
                            <CircularProgress size={14} color="inherit" />
                            <span>Dispatching…</span>
                          </Stack>
                        ) : (
                          intentType === 'breakdown' ? 'Dispatch Service Team' : 'Submit Quote Request'
                        )}
                      </Button>
                    </Stack>
                  </form>
                )}

              </Grid>

            </Grid>
          )}
        </Box>
      </Box>
    </Box>
  );
}
