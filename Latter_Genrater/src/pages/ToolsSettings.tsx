import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  Checkbox,
  ListItemText,
} from '@mui/material';
import { Api as ApiIcon, Add as AddIcon } from '@mui/icons-material';
import { defaultCompanyContext } from '@/data/companyContext';
import { getCategoryColor, ToolCategory, tools } from '@/data/tools';
import { useCredits } from '@/hooks/useCredits';
import BuyCreditsDialog from '@/components/credits/BuyCreditsDialog';

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const formatBillingCycle = (start: string, end: string): string => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
  return `${startDate.toLocaleDateString('en-US', options)} - ${endDate.toLocaleDateString('en-US', options)}`;
};

const ToolsSettings: React.FC = () => {
  const { credits, usageRecords, remaining } = useCredits();
  const [buyCreditsOpen, setBuyCreditsOpen] = useState(false);
  const [apiRequestSent, setApiRequestSent] = useState(false);
  const [apiIntegrationOpen, setApiIntegrationOpen] = useState(false);
  const [apiIntegrationForm, setApiIntegrationForm] = useState({
    platform: '',
    aiTools: [] as string[],
    note: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [company, setCompany] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
    website: '',
    industry: '',
    size: '',
    registrationNumber: '',
    gstNumber: '',
    tagline: '',
    foundedYear: '',
    legalEntityType: '',
    logo: '',
  });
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
  const [settings, setSettings] = useState({
    useCompanyContext: true,
    autoSaveDrafts: true,
    defaultSignatoryName: defaultCompanyContext.signatory.name,
    defaultSignatoryTitle: defaultCompanyContext.signatory.title,
    defaultSignatoryEmail: defaultCompanyContext.signatory.email,
    defaultSignatoryPhone: defaultCompanyContext.signatory.phone,
    brandColor: '#00897B',
    letterheadEnabled: false,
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
              tagline: (compData.tag && compData.tag.length > 0) ? compData.tag[0] : prev.tagline,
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

            setSettings({
              useCompanyContext: settingsData.useCompanyContext,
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

  const handleSignatoryChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignatory((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleToggle = (name: string) => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.checked;
    setSettings((prev) => ({ ...prev, [name]: newValue }));
    
    // If useCompanyContext is changed, update it via API
    if (name === 'useCompanyContext') {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');
        const headers = {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        };

        const response = await fetch(`${baseUrl}/letters/settings/`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({
            useCompanyContext: newValue
          })
        });

        if (!response.ok) {
          console.error('Failed to update useCompanyContext setting');
          // Revert the change if API call fails
          setSettings((prev) => ({ ...prev, [name]: !newValue }));
        }
      } catch (error) {
        console.error('Error updating useCompanyContext:', error);
        // Revert the change if API call fails
        setSettings((prev) => ({ ...prev, [name]: !newValue }));
      }
    }
  };

  const handleApiIntegrationSubmit = async () => {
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

      const response = await fetch(`${baseUrl}/letters/api-integration-request/`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          platform: apiIntegrationForm.platform,
          ai_tools: apiIntegrationForm.aiTools,
          note: apiIntegrationForm.note,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit API integration request');
      }

      setApiIntegrationOpen(false);
      setApiRequestSent(true);
      setApiIntegrationForm({ platform: '', aiTools: [], note: '' });
    } catch (err) {
      console.error('Error submitting API integration request:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleAiToolsChange = (event: any) => {
    const {
      target: { value },
    } = event;
    setApiIntegrationForm((prev) => ({
      ...prev,
      aiTools: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  const usagePercentage = credits ? (credits.used_credits / credits.total_credits) * 100 : 0;

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Tools AI Settings
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Configure default settings for all AI tools
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          General Settings
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormControlLabel
            control={<Switch checked={settings.useCompanyContext} onChange={handleToggle('useCompanyContext')} />}
            label="Use Company Context by default"
          />
          {/* <FormControlLabel
            control={<Switch checked={settings.autoSaveDrafts} onChange={handleToggle('autoSaveDrafts')} />}
            label="Auto-save drafts"
          /> */}
        </Box>
      </Paper>

      {/* AI Credits Usage Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI Credits Usage
          </Typography>
          <Button variant="outlined" size="small" color="primary" onClick={() => setBuyCreditsOpen(true)}>
            Buy AI Credits
          </Button>
        </Box>

        {/* Usage Summary */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              Credits Used: {credits?.used_credits || 0} / {credits?.total_credits || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {usagePercentage.toFixed(0)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={usagePercentage}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: '#E2E8F0',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                backgroundColor: usagePercentage > 80 ? '#EF4444' : '#00897B',
              },
            }}
          />
          {/* <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            Billing Cycle: {formatBillingCycle(credits.billingCycleStart, credits.billingCycleEnd)}
          </Typography> */}
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Usage Table */}
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Document</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'right' }}>Credits</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {usageRecords?.map((record) => (
                <TableRow
                  key={record.id}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(0, 0, 0, 0.02)',
                    },
                  }}
                >
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {record.letter_name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.letter_type}
                      size="small"
                      sx={{
                        backgroundColor: `${getCategoryColor(record.letter_type as ToolCategory)}15`,
                        color: getCategoryColor(record.letter_type as ToolCategory),
                        fontWeight: 500,
                        fontSize: '0.75rem',
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(record.updated)}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {record.credits} credits
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Default Signatory
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <TextField
            label="Name"
            value={signatory.name}
            onChange={handleSignatoryChange('name')}
            size="small"
          />
          <TextField
            label="Title"
            value={signatory.title}
            onChange={handleSignatoryChange('title')}
            size="small"
          />
          <TextField
            label="Email"
            value={signatory.email}
            onChange={handleSignatoryChange('email')}
            size="small"
          />
          <TextField
            label="Phone"
            value={signatory.phone}
            onChange={handleSignatoryChange('phone')}
            size="small"
          />
        </Box>
      </Paper> */}

      {/* <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Branding
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Brand Color"
            value={settings.brandColor}
            onChange={handleChange('brandColor')}
            size="small"
            sx={{ maxWidth: 200 }}
          />
          <FormControlLabel
            control={<Switch checked={settings.letterheadEnabled} onChange={handleToggle('letterheadEnabled')} />}
            label="Include company letterhead in documents"
          />
        </Box>
        <Divider sx={{ my: 3 }} />
        <Button variant="contained" color="primary">
          Save Settings
        </Button>
      </Paper> */}

      {/* API Integration Section */}
      <Paper sx={{ p: 3, mt: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <ApiIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            API Integration
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Integrate AIDocsHR AI tools directly into your platform via API.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<ApiIcon />}
            onClick={() => setApiIntegrationOpen(true)}
          >
            Request API
          </Button>
          {/* <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => setApiIntegrationOpen(true)}
          >
            Add API Integration
          </Button> */}
        </Box>
      </Paper>

      <Snackbar
        open={apiRequestSent}
        autoHideDuration={4000}
        onClose={() => setApiRequestSent(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setApiRequestSent(false)} severity="success" sx={{ width: '100%' }}>
          Your API access request has been submitted. We'll get back to you shortly!
        </Alert>
      </Snackbar>

      {/* Buy Credits Dialog */}
      <BuyCreditsDialog
        open={buyCreditsOpen}
        onClose={() => setBuyCreditsOpen(false)}
      />

      {/* API Integration Dialog */}
      <Dialog
        open={apiIntegrationOpen}
        onClose={() => setApiIntegrationOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add API Integration</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="API Integration Platform"
              placeholder="e.g., Slack, Teams, Salesforce"
              value={apiIntegrationForm.platform}
              onChange={(e) =>
                setApiIntegrationForm((prev) => ({ ...prev, platform: e.target.value }))
              }
              fullWidth
              required
            />
            <FormControl fullWidth required>
              <InputLabel id="ai-tools-label">AI Tools</InputLabel>
              <Select
                labelId="ai-tools-label"
                multiple
                value={apiIntegrationForm.aiTools}
                onChange={handleAiToolsChange}
                input={<OutlinedInput label="AI Tools" />}
                renderValue={(selected) =>
                  selected
                    .map((id) => tools.find((t) => t.id === id)?.title || id)
                    .join(', ')
                }
                MenuProps={{
                  PaperProps: {
                    sx: {
                      maxHeight: 280,
                    },
                  },
                }}
              >
                {tools.map((tool) => (
                  <MenuItem key={tool.id} value={tool.id} sx={{ py: 0.5 }}>
                    <Checkbox
                      checked={apiIntegrationForm.aiTools.indexOf(tool.id) > -1}
                      sx={{ mr: 1, p: 0.5 }}
                    />
                    <ListItemText
                      primary={tool.title}
                      secondary={`${tool.category} • ${tool.plan}`}
                      primaryTypographyProps={{ variant: 'body2' }}
                      secondaryTypographyProps={{ variant: 'caption' }}
                    />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Note"
              placeholder="Add any additional notes or requirements..."
              value={apiIntegrationForm.note}
              onChange={(e) =>
                setApiIntegrationForm((prev) => ({ ...prev, note: e.target.value }))
              }
              fullWidth
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApiIntegrationOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleApiIntegrationSubmit}
            variant="contained"
            color="primary"
            disabled={!apiIntegrationForm.platform || apiIntegrationForm.aiTools.length === 0 || loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ToolsSettings;
