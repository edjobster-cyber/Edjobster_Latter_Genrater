import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  Divider,
  Paper,
  LinearProgress,
} from '@mui/material';
import {
  Close as CloseIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import ReactMarkdown from 'react-markdown';
import { Document } from '@/data/mockDocuments';
import { defaultCompanyContext } from '@/data/companyContext';

interface ViewDocumentDialogProps {
  open: boolean;
  document: Document | null;
  onClose: () => void;
  onEdit: () => void;
}

const formatDate = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const ViewDocumentDialog: React.FC<ViewDocumentDialogProps> = ({ open, document, onClose, onEdit }) => {
  const [companyData, setCompanyData] = useState({
    companyName: defaultCompanyContext.companyName,
    companyAddress: defaultCompanyContext.companyAddress,
    companyEmail: defaultCompanyContext.companyEmail,
    companyPhone: defaultCompanyContext.companyPhone,
    companyWebsite: defaultCompanyContext.companyWebsite,
    logoUrl: defaultCompanyContext.logoUrl,
  });

  const [letterSettings, setLetterSettings] = useState({
    showLogo: defaultCompanyContext.headerSettings.showLogo,
    showCompanyName: defaultCompanyContext.headerSettings.showCompanyName,
    showReleaseDate: defaultCompanyContext.headerSettings.showReleaseDate,
    headerTagline: defaultCompanyContext.headerSettings.headerTagline,
    headerBgColor: defaultCompanyContext.headerSettings.headerBgColor,
    showAddress: defaultCompanyContext.footerSettings.showAddress,
    showContactDetails: defaultCompanyContext.footerSettings.showContactDetails,
    customFooterText: defaultCompanyContext.footerSettings.customFooterText,
    footerBgColor: defaultCompanyContext.footerSettings.footerBgColor,
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      if (!open) return;
      
      setIsLoading(true);
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');
        const headers = {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        };

        const [companyRes, settingsRes] = await Promise.all([
          fetch(`${baseUrl}/account/company-info/`, { method: 'GET', headers }),
          fetch(`${baseUrl}/letters/settings/`, { method: 'GET', headers })
        ]);

        if (companyRes.ok) {
          const cData = await companyRes.json();
          if (cData.code === 200 && cData.companies) {
            const comp = cData.companies;
            setCompanyData(prev => ({
              ...prev,
              companyName: comp.name || prev.companyName,
              companyAddress: comp.address || prev.companyAddress,
              companyEmail: comp.email || prev.companyEmail,
              companyPhone: comp.phone || prev.companyPhone,
              companyWebsite: comp.website || prev.companyWebsite,
              logoUrl: comp.logo ? `${comp.logo}` : prev.logoUrl,
            }));
          }
        }

        if (settingsRes.ok) {
          const sData = await settingsRes.json();
          setLetterSettings(prev => ({
            ...prev,
            showLogo: sData.show_company_logo ?? prev.showLogo,
            showCompanyName: sData.show_company_name ?? prev.showCompanyName,
            showReleaseDate: sData.show_release_date ?? prev.showReleaseDate,
            headerTagline: sData.header_tagline || prev.headerTagline,
            headerBgColor: sData.header_background_color || prev.headerBgColor,
            showAddress: sData.show_address ?? prev.showAddress,
            showContactDetails: sData.show_contact_details ?? prev.showContactDetails,
            customFooterText: sData.custom_footer_text || prev.customFooterText,
            footerBgColor: sData.footer_background_color || prev.footerBgColor,
          }));
        }
      } catch (error) {
        console.error('Error fetching document settings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSettings();
  }, [open]);

  if (!document) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 1 }}>
        <Box>
          <Typography variant="h6" component="div" fontWeight={600}>{document.title}</Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 1, flexWrap: 'wrap' }}>
            <Typography variant="body2" color="text.secondary">Type: {document.type}</Typography>
            <Typography variant="body2" color="text.secondary">Category: {document.category}</Typography>
            <Typography variant="body2" color="text.secondary">Created: {document.createdAt}</Typography>
            <Typography variant="body2" color="text.secondary">Size: {document.size}</Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>
      <Divider />
      <DialogContent sx={{ py: 3 }}>
        {isLoading && <LinearProgress sx={{ mb: 2 }} />}
        <Paper 
          elevation={0} 
          sx={{ 
            bgcolor: 'background.paper', 
            border: '1px solid', 
            borderColor: 'divider',
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Letterhead */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              p: 3,
              pb: 2,
              bgcolor: letterSettings.headerBgColor,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {letterSettings.showLogo && companyData.logoUrl && (
                <img
                  src={companyData.logoUrl}
                  alt={`${companyData.companyName || 'Company'} Logo`}
                  style={{ height: 50, width: 'auto' }}
                />
              )}
              <Box>
                {letterSettings.showCompanyName && (
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      color: 'primary.main',
                      fontSize: '1rem',
                    }}
                  >
                    {companyData.companyName}
                  </Typography>
                )}
                {letterSettings.headerTagline && (
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    {letterSettings.headerTagline}
                  </Typography>
                )}
              </Box>
            </Box>
            {letterSettings.showReleaseDate && (
              <Box sx={{ textAlign: 'right' }}>
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', display: 'block' }}
                >
                  Release Date:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 500, color: 'text.primary' }}
                >
                  {formatDate(new Date(document.createdAt))}
                </Typography>
              </Box>
            )}
          </Box>

          <Divider />

          {/* Document Body */}
          <Box
            sx={{
              flexGrow: 1,
              p: 4,
              '& h1, & h2, & h3, & h4, & h5, & h6': {
                mt: 2,
                mb: 1,
                fontWeight: 600,
              },
              '& h1': { fontSize: '1.25rem' },
              '& h2': { fontSize: '1.1rem' },
              '& h3': { fontSize: '1rem' },
              '& p': {
                mb: 1.5,
                lineHeight: 1.7,
                fontSize: '0.875rem',
              },
              '& ul, & ol': {
                pl: 3,
                mb: 1.5,
              },
              '& li': {
                mb: 0.5,
                fontSize: '0.875rem',
              },
              '& strong': {
                fontWeight: 600,
              },
              '& em': {
                fontStyle: 'italic',
              },
              '& hr': {
                my: 3,
                border: 'none',
                borderTop: '1px solid',
                borderColor: 'divider',
              },
              '& table': {
                width: '100%',
                borderCollapse: 'collapse',
                my: 2,
                fontSize: '0.875rem',
              },
              '& th, & td': {
                border: '1px solid',
                borderColor: 'divider',
                p: 1,
                textAlign: 'left',
              },
              '& th': {
                bgcolor: 'grey.100',
                fontWeight: 600,
              },
            }}
          >
            <ReactMarkdown>{document.content}</ReactMarkdown>
          </Box>

          <Divider />

          {/* Footer */}
          <Box
            sx={{
              p: 2,
              textAlign: 'center',
              bgcolor: letterSettings.footerBgColor,
            }}
          >
            {letterSettings.showAddress && companyData.companyAddress && (
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  display: 'block',
                  fontSize: '0.7rem',
                }}
              >
                {companyData.companyAddress}
              </Typography>
            )}
            {letterSettings.showContactDetails && (
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  display: 'block',
                  fontSize: '0.7rem',
                  mt: 0.5,
                }}
              >
                {[companyData.companyWebsite, companyData.companyEmail, companyData.companyPhone].filter(Boolean).join(' | ')}
              </Typography>
            )}
            {letterSettings.customFooterText && (
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  display: 'block',
                  fontSize: '0.65rem',
                  mt: 0.5,
                  fontStyle: 'italic'
                }}
              >
                {letterSettings.customFooterText}
              </Typography>
            )}
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(0, 0, 0, 0.35)',
                display: 'block',
                fontSize: '0.65rem',
                mt: letterSettings.customFooterText || letterSettings.showContactDetails || letterSettings.showAddress ? 1 : 0,
                fontStyle: 'italic',
              }}
            >
              Created with Edjobster
            </Typography>
          </Box>
        </Paper>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button variant="outlined" startIcon={<EditIcon />} onClick={onEdit}>Edit</Button>
        <Button variant="contained" onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ViewDocumentDialog;
