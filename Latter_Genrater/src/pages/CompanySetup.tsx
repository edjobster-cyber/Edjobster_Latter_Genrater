import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Divider,
  Avatar,
  Switch,
  FormControlLabel,
  CircularProgress,
  Alert,
  IconButton,
} from '@mui/material';
import {
  Business as BusinessIcon,
  PersonAdd as PersonAddIcon,
  OpenInNew as OpenInNewIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { defaultCompanyContext } from '@/data/companyContext';

const CompanySetup: React.FC = () => {
  const [company, setCompany] = useState({
    id: '',
    name: defaultCompanyContext.companyName,
    address: defaultCompanyContext.companyAddress,
    email: defaultCompanyContext.companyEmail,
    phone: defaultCompanyContext.companyPhone,
    website: defaultCompanyContext.companyWebsite,
    industry: defaultCompanyContext.industry,
    size: defaultCompanyContext.companySize,
    registrationNumber: defaultCompanyContext.registrationNumber,
    gstNumber: defaultCompanyContext.gstNumber,
    tagline: defaultCompanyContext.tagline ? [defaultCompanyContext.tagline] : [],
    foundedYear: defaultCompanyContext.foundedYear,
    legalEntityType: defaultCompanyContext.legalEntityType,
    logo: defaultCompanyContext.logoUrl,
  });
  const [currentTag, setCurrentTag] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [signatory, setSignatory] = useState({
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  });

  const [headerSettings, setHeaderSettings] = useState({
    showLogo: defaultCompanyContext.headerSettings.showLogo,
    showCompanyName: defaultCompanyContext.headerSettings.showCompanyName,
    showReleaseDate: defaultCompanyContext.headerSettings.showReleaseDate,
    headerTagline: defaultCompanyContext.headerSettings.headerTagline,
    headerBgColor: defaultCompanyContext.headerSettings.headerBgColor,
  });

  const [footerSettings, setFooterSettings] = useState({
    showAddress: defaultCompanyContext.footerSettings.showAddress,
    showContactDetails: defaultCompanyContext.footerSettings.showContactDetails,
    customFooterText: defaultCompanyContext.footerSettings.customFooterText,
    footerBgColor: defaultCompanyContext.footerSettings.footerBgColor,
  });

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        const [companyRes, settingsRes] = await Promise.all([
          fetch(`${baseUrl}/account/company-info/`, { method: 'GET', headers }),
          fetch(`${baseUrl}/letters/settings/`, { method: 'GET', headers })
        ]);

        if (!companyRes.ok || !settingsRes.ok) {
          throw new Error('Failed to fetch data');
        }

        const [companyData, settingsData] = await Promise.all([
          companyRes.json(),
          settingsRes.json()
        ]);

        // Process Company Info
        if (companyData.code === 200 && companyData.companies) {
          const compData = companyData.companies;
          setCompany(prev => ({
            ...prev,
            name: compData.name || prev.name,
            address: compData.address || prev.address,
            email: compData.email || prev.email,
            phone: compData.phone || prev.phone,
            website: compData.website || prev.website,
            industry: compData.sector || prev.industry,
            size: compData.size || prev.size,
            registrationNumber: compData.registration_number || prev.registrationNumber,
            gstNumber: compData.gst_no || prev.gstNumber,
            tagline: (compData.tag && compData.tag.length > 0) ? compData.tag : prev.tagline,
            foundedYear: compData.founded_year || prev.foundedYear,
            legalEntityType: compData.legal_entity_type || prev.legalEntityType,
            logo: compData.logo ? `${compData.logo}` : prev.logo,
          }));
        }

        // Process Letter Settings
        if (settingsData) {
          setSignatory({
            name: settingsData.signatory_name || defaultCompanyContext.signatory.name,
            title: settingsData.signatory_title || defaultCompanyContext.signatory.title,
            email: settingsData.signatory_email || defaultCompanyContext.signatory.email,
            phone: settingsData.signatory_phone || defaultCompanyContext.signatory.phone,
          });

          setHeaderSettings({
            showLogo: settingsData.show_company_logo ?? defaultCompanyContext.headerSettings.showLogo,
            showCompanyName: settingsData.show_company_name ?? defaultCompanyContext.headerSettings.showCompanyName,
            showReleaseDate: settingsData.show_release_date ?? defaultCompanyContext.headerSettings.showReleaseDate,
            headerTagline: settingsData.header_tagline || defaultCompanyContext.headerSettings.headerTagline,
            headerBgColor: settingsData.header_background_color || defaultCompanyContext.headerSettings.headerBgColor,
          });

          setFooterSettings({
            showAddress: settingsData.show_address ?? defaultCompanyContext.footerSettings.showAddress,
            showContactDetails: settingsData.show_contact_details ?? defaultCompanyContext.footerSettings.showContactDetails,
            customFooterText: settingsData.custom_footer_text || defaultCompanyContext.footerSettings.customFooterText,
            footerBgColor: settingsData.footer_background_color || defaultCompanyContext.footerSettings.footerBgColor,
          });
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);



  const handleCompanyChange = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setCompany((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const tagValue = currentTag.trim();
      if (tagValue && !company.tagline.includes(tagValue)) {
        setCompany(prev => ({
          ...prev,
          tagline: [...prev.tagline, tagValue]
        }));
        setCurrentTag('');
      }
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setCompany(prev => ({
      ...prev,
      tagline: prev.tagline.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleTagInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTag(e.target.value);
  };

  const handleSignatoryChange = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignatory((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleHeaderToggle = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setHeaderSettings((prev) => ({ ...prev, [name]: e.target.checked }));
  };

  const handleHeaderChange = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setHeaderSettings((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleFooterToggle = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFooterSettings((prev) => ({ ...prev, [name]: e.target.checked }));
  };

  const handleFooterChange = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFooterSettings((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const token = localStorage.getItem('access_token');

      const formData = new FormData();
      formData.append('logo', file);

      const response = await fetch(`${baseUrl}/account/company-logo/`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload logo');
      }

      const data = await response.json();
      if (data.code === 200 && data.data) {
        setCompany(prev => ({
          ...prev,
          logo: `${baseUrl}${data.data.logo}`
        }));
      }
    } catch (err) {
      console.error('Error uploading logo:', err);
      setError(err instanceof Error ? err.message : 'Failed to upload logo');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoRemove = async () => {
    setCompany(prev => ({
      ...prev,
      logo: ''
    }));
    const formData = new FormData();
    formData.append('logo', '');
    const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const token = localStorage.getItem('access_token');
     const response = await fetch(`${baseUrl}/account/company-logo/`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: formData,
      });
  };  

  const handleSave = async () => {
    try {
      setLoading(true);
      setError(null);
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const token = localStorage.getItem('access_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // 1. Update Company Info
      const companyPayload = {
        companyId: company.id,
        company: company.name,
        website: company.website,
        email: company.email,
        phone: company.phone,
        address: company.address,
        sector: company.industry,
        gst_no: company.gstNumber,
        tag: company.tagline,
      };

      const companyUpdateRes = await fetch(`${baseUrl}/account/company-info/`, {
        method: 'POST',
        headers,
        body: JSON.stringify(companyPayload),
      });

      // 2. Update Letter Settings
      const settingsPayload = {
        signatory_name: signatory.name,
        signatory_title: signatory.title,
        signatory_email: signatory.email,
        signatory_phone: signatory.phone,
        show_company_logo: headerSettings.showLogo,
        show_company_name: headerSettings.showCompanyName,
        show_release_date: headerSettings.showReleaseDate,
        header_tagline: headerSettings.headerTagline,
        header_background_color: headerSettings.headerBgColor,
        show_address: footerSettings.showAddress,
        show_contact_details: footerSettings.showContactDetails,
        custom_footer_text: footerSettings.customFooterText,
        footer_background_color: footerSettings.footerBgColor,
      };

      const settingsUpdateRes = await fetch(`${baseUrl}/letters/settings/`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(settingsPayload),
      });

      if (!companyUpdateRes.ok || !settingsUpdateRes.ok) {
        throw new Error('Failed to update settings');
      }

      // alert('Company information and settings saved successfully!');
    } catch (err) {
      console.error('Error saving data:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while saving');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Company Setup
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Configure your company information for generated documents
      </Typography>

      {/* ATS Call-to-Action Banner */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          background: 'linear-gradient(135deg, #00897B 0%, #00695C 100%)',
          color: 'white',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <PersonAddIcon sx={{ fontSize: 32 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Ready to Hire Your Next Star?
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
          Use our ATS app to manage candidates and streamline your hiring process. Post jobs,
          track applications, and find the perfect fit for your team.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            sx={{
              bgcolor: 'white',
              color: '#00897B',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
            }}
            onClick={() => {
              const token = localStorage.getItem('access_token');
              const url = token 
                ? `https://app.edjobster.com/login?assesstoken=${token}`
                : 'https://app.edjobster.com';
              window.open(url, '_blank');
            }}
            endIcon={<OpenInNewIcon />}
          >
            Go to Hiring Portal
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderColor: 'white',
              color: 'white',
              '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
            }}
            onClick={() => window.open('https://www.edjobster.com', '_blank')}
          >
            Learn More
          </Button>
        </Box>
      </Paper>

      {/* Company Logo Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Company Logo
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleLogoUpload}
            style={{ display: 'none' }}
            accept="image/*"
          />
          <Avatar
            src={company.logo}
            sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}
          >
            {!company.logo && <BusinessIcon sx={{ fontSize: 40 }} />}
          </Avatar>
          <Box>
            <Button
              variant="outlined"
              sx={{ mr: 1 }}
              onClick={() => fileInputRef.current?.click()}
            >
              {company.logo ? 'Change Logo' : 'Upload Logo'}
            </Button>
            <Button variant="text" color="error" onClick={handleLogoRemove}>
              Remove
            </Button>
            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>
              Recommended: 200x200px, PNG or JPG
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Company Information Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Company Information
        </Typography>
        <Box
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}
        >
          <TextField
            label="Company Name"
            value={company.name}
            onChange={handleCompanyChange('name')}
            size="small"
            required
          />
          <TextField
            label="Industry"
            value={company.industry}
            onChange={handleCompanyChange('industry')}
            size="small"
          />
          <TextField
            label="Company Size"
            value={company.size}
            onChange={handleCompanyChange('size')}
            size="small"
          />
          <TextField
            label="Website"
            value={company.website}
            onChange={handleCompanyChange('website')}
            size="small"
          />
          <TextField
            label="Email"
            value={company.email}
            onChange={handleCompanyChange('email')}
            size="small"
          />
          <TextField
            label="Phone"
            value={company.phone}
            onChange={handleCompanyChange('phone')}
            size="small"
          />
          <TextField
            label="Registration Number (CIN)"
            value={company.registrationNumber}
            onChange={handleCompanyChange('registrationNumber')}
            size="small"
          />
          <TextField
            label="GST Number"
            value={company.gstNumber}
            onChange={handleCompanyChange('gstNumber')}
            size="small"
          />
          <TextField
            label="Founded Year"
            value={company.foundedYear}
            onChange={handleCompanyChange('foundedYear')}
            size="small"
          />
          <TextField
            label="Legal Entity Type"
            value={company.legalEntityType}
            onChange={handleCompanyChange('legalEntityType')}
            size="small"
            placeholder="e.g., Pvt. Ltd., LLP"
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <TextField
              label="Address"
              value={company.address}
              onChange={handleCompanyChange('address')}
              size="small"
              fullWidth
              multiline
              rows={2}
            />
          </Box>
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 500 }}>
              Company Tags / Keywords
            </Typography>
            <Box sx={{ 
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
              p: 1,
              minHeight: 56,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1,
              alignItems: 'center',
              '&:focus-within': {
                borderColor: 'primary.main',
                boxShadow: '0 0 0 2px rgba(0, 0, 0, 0.1)',
              }
            }}>
              {company.tagline.map((tag, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                    px: 1,
                    py: 0.5,
                    borderRadius: 1,
                    fontSize: '0.875rem',
                  }}
                >
                  {tag}
                  <IconButton
                    size="small"
                    onClick={() => handleRemoveTag(tag)}
                    sx={{
                      color: 'inherit',
                      p: 0.25,
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      }
                    }}
                  >
                    <CloseIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
              ))}
              <TextField
                value={currentTag}
                onChange={handleTagInputChange}
                onKeyDown={handleAddTag}
                placeholder="Type and press Enter to add tag"
                variant="standard"
                size="small"
                sx={{
                  flex: 1,
                  minWidth: 120,
                  '& .MuiInput-root': {
                    border: 'none',
                    '&:before, &:after': {
                      display: 'none',
                    },
                  },
                  '& .MuiInput-input': {
                    py: 1,
                  }
                }}
                inputProps={{
                  enterKeyHint: 'done',
                  style: { fontSize: '0.875rem' }
                }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              Press Enter to add tags. Click × to remove.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Default Signatory Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Default Signatory
        </Typography>
        <Box
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}
        >
          <TextField
            label="Signatory Name"
            value={signatory.name}
            onChange={handleSignatoryChange('name')}
            size="small"
            required
          />
          <TextField
            label="Signatory Title"
            value={signatory.title}
            onChange={handleSignatoryChange('title')}
            size="small"
            required
          />
          <TextField
            label="Signatory Email"
            value={signatory.email}
            onChange={handleSignatoryChange('email')}
            size="small"
            type="email"
          />
          <TextField
            label="Signatory Phone"
            value={signatory.phone}
            onChange={handleSignatoryChange('phone')}
            size="small"
          />
        </Box>
      </Paper>

      {/* Document Header Settings Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Document Header Settings
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={headerSettings.showLogo}
                  onChange={handleHeaderToggle('showLogo')}
                />
              }
              label="Show Company Logo"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={headerSettings.showCompanyName}
                  onChange={handleHeaderToggle('showCompanyName')}
                />
              }
              label="Show Company Name"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={headerSettings.showReleaseDate}
                  onChange={handleHeaderToggle('showReleaseDate')}
                />
              }
              label="Show Release Date"
            />
          </Box>
          <Box
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}
          >
            <TextField
              label="Header Tagline"
              value={headerSettings.headerTagline}
              onChange={handleHeaderChange('headerTagline')}
              size="small"
              placeholder="Custom text below company name"
            />
            <TextField
              label="Header Background Color"
              value={headerSettings.headerBgColor}
              onChange={handleHeaderChange('headerBgColor')}
              size="small"
              placeholder="#FFFFFF"
            />
          </Box>
        </Box>
      </Paper>

      {/* Document Footer Settings Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Document Footer Settings
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={footerSettings.showAddress}
                  onChange={handleFooterToggle('showAddress')}
                />
              }
              label="Show Address"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={footerSettings.showContactDetails}
                  onChange={handleFooterToggle('showContactDetails')}
                />
              }
              label="Show Contact Details"
            />
          </Box>
          <Box
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}
          >
            <TextField
              label="Custom Footer Text"
              value={footerSettings.customFooterText}
              onChange={handleFooterChange('customFooterText')}
              size="small"
              multiline
              rows={2}
              placeholder="Legal disclaimers, confidentiality notices, etc."
            />
            <TextField
              label="Footer Background Color"
              value={footerSettings.footerBgColor}
              onChange={handleFooterChange('footerBgColor')}
              size="small"
              placeholder="#F5F5F5"
            />
          </Box>
        </Box>
      </Paper>

      {/* Save Button */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save Company Information'}
        </Button>
      </Box>
    </Box>
  );
};

export default CompanySetup;
