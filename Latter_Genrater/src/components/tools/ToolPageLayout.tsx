import React, { useState, useCallback, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Switch,
  FormControlLabel,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Snackbar,
  Alert,
  CircularProgress,
  Tooltip,
  Chip,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  ExpandMore as ExpandMoreIcon,
  Refresh as RefreshIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import DocumentPreview from './DocumentPreview';
import LowCreditsWarning from '@/components/credits/LowCreditsWarning';
import NoCreditsModal from '@/components/credits/NoCreditsModal';
import { useCredits } from '@/hooks/useCredits';
import { ToolCategory } from '@/data/tools';

interface ToolPageLayoutProps {
  title: string;
  description: string;
  howToUse: string[];
  children: React.ReactNode;
  formData: Record<string, any>;
  onGenerate: () => string | Promise<string>;
  onClear: () => void;
  onFormDataUpdate?: (data: Record<string, any>) => void;
  documentType?: string;
  category?: ToolCategory;
}

const ToolPageLayout: React.FC<ToolPageLayoutProps> = ({
  title,
  description,
  howToUse,
  children,
  formData,
  onGenerate,
  onClear,
  onFormDataUpdate,
  documentType,
  category = 'Letters',
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const { hasEnoughCredits, consumeCredits, isEmpty, refetchCredits } = useCredits();
  const [useCompanyContext, setUseCompanyContext] = useState(true);
  const [isLoadingSettings, setIsLoadingSettings] = useState(false);
  const [generatedDocument, setGeneratedDocument] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showNoCreditsModal, setShowNoCreditsModal] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({ open: false, message: '', severity: 'success' });

  const docType = documentType || title.replace(' Generator', '').replace(' Builder', '');
  // const creditCost = getDocumentCreditCost(docType);

  // Handle document editing from state (for backward compatibility) and ID parameter
  useEffect(() => {
    const editDocument = (location.state as any)?.editDocument;
    
    // If we have an ID parameter, fetch the document data
    if (id && !editDocument) {
      const fetchDocumentForEdit = async () => {
        try {
          const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
          const token = localStorage.getItem('access_token');
          
          const response = await fetch(`${baseUrl}/letters/generated-letters/${id}/`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(token && { 'Authorization': `Bearer ${token}` }),
            },
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const documentData = await response.json();
          
          setGeneratedDocument(documentData.content || '');
          setLastSaved(new Date());
          
          // Update form data with input_data if available
          if (documentData.input_data && onFormDataUpdate) {
            onFormDataUpdate(documentData.input_data);
          }
        } catch (error) {
          console.error('Error fetching document for edit:', error);
          setSnackbar({
            open: true,
            message: 'Failed to load document for editing.',
            severity: 'error',
          });
        }
      };

      fetchDocumentForEdit();
    }
    // Handle existing state-based editing (backward compatibility)
    else if (editDocument?.content) {
      setGeneratedDocument(editDocument.content);
      setLastSaved(new Date());
      
      // Update form data with input_data if available
      if (editDocument?.inputData && onFormDataUpdate) {
        onFormDataUpdate(editDocument.inputData);
      }
      
      // Clear the state so it doesn't persist on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state, id, onFormDataUpdate]);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setIsLoadingSettings(true);
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');
        const headers = {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        };

        const settingsRes = await fetch(`${baseUrl}/letters/settings/`, { method: 'GET', headers });

        if (settingsRes.ok) {
          const settingsData = await settingsRes.json();
          if (settingsData.useCompanyContext !== undefined) {
            setUseCompanyContext(settingsData.useCompanyContext);
          }
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setIsLoadingSettings(false);
      }
    };

    fetchSettings();
  }, []);

  const handleGenerate = useCallback(async () => {
    // Check if user has enough credits
    if (isEmpty) {
      setShowNoCreditsModal(true);
      return;
    }

    setIsGenerating(true);

    try {
      const document = await onGenerate();
      setGeneratedDocument(document);
      setLastSaved(new Date());

      // Refresh credits after successful generation
      await refetchCredits();

      setSnackbar({
        open: true,
        message: `Document generated successfully!`,
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: `Error generating document: ${error.message}`,
        severity: 'error',
      });
    } finally {
      setIsGenerating(false);
    }
  }, [onGenerate, isEmpty, refetchCredits]);

  const handleClearDraft = () => {
    onClear();
    setGeneratedDocument('');
    setLastSaved(null);
    setSnackbar({
      open: true,
      message: 'Draft cleared.',
      severity: 'info',
    });
  };

  const handleReloadDraft = () => {
    setSnackbar({
      open: true,
      message: 'Draft reloaded.',
      severity: 'info',
    });
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Low Credits Warning */}
      {/* <LowCreditsWarning /> */}

      {/* No Credits Modal */}
      <NoCreditsModal
        open={showNoCreditsModal}
        onClose={() => setShowNoCreditsModal(false)}
      />

      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{ mb: 2, color: 'text.secondary' }}
        >
          Back to Tools
        </Button>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
          gap: 3,
        }}
      >
        {/* Left Panel - Form */}
        <Box>
          <Paper sx={{ p: 3, mb: 3 }}>
            {/* How to Use Accordion */}
            <Accordion
              defaultExpanded={false}
              sx={{
                mb: 3,
                boxShadow: 'none',
                border: '1px solid',
                borderColor: 'divider',
                '&:before': { display: 'none' },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle1" fontWeight={600}>
                  How to use this tool
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box component="ol" sx={{ pl: 2, m: 0 }}>
                  {howToUse.map((step, index) => (
                    <Typography
                      component="li"
                      key={index}
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      {step}
                    </Typography>
                  ))}
                </Box>
              </AccordionDetails>
            </Accordion>

            {/* Draft Controls */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 3,
                p: 2,
                bgcolor: 'grey.50',
                borderRadius: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {lastSaved ? (
                  <Chip
                    icon={<SaveIcon sx={{ fontSize: 16 }} />}
                    label={`Last saved: ${lastSaved.toLocaleTimeString()}`}
                    size="small"
                    variant="outlined"
                  />
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    No draft saved
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Reload draft">
                  <IconButton size="small" onClick={handleReloadDraft}>
                    <RefreshIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Clear draft">
                  <IconButton size="small" onClick={handleClearDraft}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* Company Context Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={useCompanyContext}
                  onChange={(e) => setUseCompanyContext(e.target.checked)}
                  color="primary"
                />
              }
              label="Use Company Context"
              sx={{ mb: 3 }}
            />

            {/* Form Wrapper for Validation */}
            <Box component="form" onSubmit={(e) => { e.preventDefault(); handleGenerate(); }}>
              {/* Form Fields */}
              <Box sx={{ mb: 3 }}>{children}</Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={isGenerating}
                  fullWidth
                  sx={{ py: 1.5 }}
                >
                  {isGenerating ? (
                    <>
                      <CircularProgress size={20} sx={{ mr: 1 }} color="inherit" />
                      Generating...
                    </>
                  ) : (
                    `Generate ${title.replace(' Generator', '').replace(' Builder', '')}`
                  )}
                </Button>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Right Panel - Preview */}
        <Box>
          <DocumentPreview
            content={generatedDocument}
            isLoading={isGenerating}
            title={title}
            useCompanyContext={useCompanyContext}
          />
        </Box>
      </Box>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ToolPageLayout;
