import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  LinearProgress,
  TextField,
  InputAdornment,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Search as SearchIcon,
  Folder as FolderIcon,
  MoreVert as MoreVertIcon,
  Description as DescriptionIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Delete as DeleteIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { mockDocuments as initialMockDocuments, mockVaultStats, mockCategories, Document } from '@/data/mockDocuments';
import ViewDocumentDialog from '@/components/vault/ViewDocumentDialog';
import DownloadDocumentDialog from '@/components/vault/DownloadDocumentDialog';
import ShareDocumentDialog from '@/components/vault/ShareDocumentDialog';
import DeleteDocumentDialog from '@/components/vault/DeleteDocumentDialog';
import { updateDocumentContent } from '@/lib/api';

const letterTypeMap: Record<string, string> = {
  'offer': 'Offer Letter',
  'appointment': 'Appointment Letter',
  'confirmation': 'Confirmation Letter',
  'increment': 'Increment Letter',
  'experience': 'Experience Letter',
  'relieving': 'Relieving Letter',
  'leave_policy': 'Leave Policy',
  'wfh_policy': 'WFH Policy',
  'freelancer_contract': 'Freelancer Contract',
  'nda': 'NDA',
  'evp': 'EVP',
  'branding_post': 'Branding Post',
  'onboarding_plan': 'Onboarding Plan',
};

const documentTypeToRoute: Record<string, string> = {
  'Offer Letter': '/tools/offer-letter',
  'Appointment Letter': '/tools/appointment-letter',
  'Confirmation Letter': '/tools/confirmation-letter',
  'Increment Letter': '/tools/increment-letter',
  'Experience Letter': '/tools/experience-letter',
  'Relieving Letter': '/tools/relieving-letter',
  'Leave Policy': '/tools/leave-policy',
  'WFH Policy': '/tools/wfh-policy',
  'Freelancer Contract': '/tools/freelancer-contract',
  'NDA': '/tools/nda',
  'EVP': '/tools/evp-builder',
  'Branding Post': '/tools/branding-post',
  'Onboarding Plan': '/tools/onboarding-plan',
};

const DocumentsVault: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedContent, setEditedContent] = useState('');
  const [documents, setDocuments] = useState<Document[]>(initialMockDocuments);
  // Dialog states
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
  const [isSaving, setIsSaving] = useState(false);
  const filteredDocs = documents.filter(doc => doc.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const categories = useMemo(() => {
    const countMap: Record<string, number> = {};
    documents.forEach(doc => {
      const cat = doc.category || 'Uncategorized';
      countMap[cat] = (countMap[cat] || 0) + 1;
    });
    return Object.entries(countMap).map(([name, count]) => ({ name, count }));
  }, [documents]);

  useEffect(() => {
    const fetchGeneratedLetters = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');

        const response = await fetch(`${baseUrl}/letters/generated-letters/`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        const mappedDocuments: Document[] = data.map((item: any) => {
          const letterType = item.letter_type
            ? (letterTypeMap[item.letter_type] || item.letter_type.charAt(0).toUpperCase() + item.letter_type.slice(1) + ' Letter')
            : 'Document';
          const category = item.letter_category
            ? item.letter_category.charAt(0).toUpperCase() + item.letter_category.slice(1)
            : 'Uncategorized';
          const title = `${letterType} - ${item.candidate_name || 'Unknown'}`;
          const createdAt = item.created_at
            ? new Date(item.created_at).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })
            : '';
          const contentSize = item.content ? new Blob([item.content]).size : 0;
          const size = contentSize >= 1024
            ? `${(contentSize / 1024).toFixed(1)} KB`
            : `${contentSize} B`;

          return {
            id: String(item.id),
            title,
            type: letterType,
            category,
            createdAt,
            size,
            content: item.content || '',
          };
        });

        setDocuments(mappedDocuments);
      } catch (error) {
        console.log('Error fetching generated letters:', error);
        setDocuments(initialMockDocuments);
      } finally {
        // setLoading(false);
      }
    };
    fetchGeneratedLetters();
  }, [])

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, doc: Document) => {
    setAnchorEl(event.currentTarget);
    setSelectedDocument(doc);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewClick = () => {
    handleMenuClose();
    if (selectedDocument) {
      setViewDialogOpen(true);
    }
    setViewDialogOpen(true);
  };

  const handleEditClick = async () => {
    handleMenuClose();
    if (selectedDocument) {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');

        const response = await fetch(`${baseUrl}/letters/generated-letters/${selectedDocument.id}/`, {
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
        
        setEditedTitle(selectedDocument.title);
        setEditedContent(documentData.content || selectedDocument.content);
        setEditDialogOpen(true);
        
        const route = documentTypeToRoute[selectedDocument.type];
        if (route) {
          navigate(`${route}/${selectedDocument.id}`, { 
            state: { 
              editDocument: { 
                ...selectedDocument, 
                content: documentData.content || selectedDocument.content,
                inputData: documentData.input_data
              } 
            } 
          });
        } else {
          setSnackbar({ open: true, message: 'No editor available for this document type.', severity: 'error' });
        }
      } catch (error) {
        console.error('Error fetching document for edit:', error);
        setSnackbar({ open: true, message: 'Failed to fetch document for editing. Please try again.', severity: 'error' });
      }
    }
  };

  const handleEditFromView = async () => {
    setViewDialogOpen(false);
    if (selectedDocument) {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');

        const response = await fetch(`${baseUrl}/letters/generated-letters/${selectedDocument.id}/`, {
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
        
        setEditedTitle(selectedDocument.title);
        setEditedContent(documentData.content || selectedDocument.content);
        setEditDialogOpen(true);
        
        const route = documentTypeToRoute[selectedDocument.type];
        if (route) {
          navigate(`${route}/${selectedDocument.id}`, { 
            state: { 
              editDocument: { 
                ...selectedDocument, 
                content: documentData.content || selectedDocument.content,
                inputData: documentData.input_data
              } 
            } 
          });
        }
      } catch (error) {
        console.error('Error fetching document for edit:', error);
        setSnackbar({ open: true, message: 'Failed to fetch document for editing. Please try again.', severity: 'error' });
      }
    }
  };

  const handleSaveChanges = async () => {
    if (!selectedDocument) return;
    
    setIsSaving(true);
    try {
      await updateDocumentContent(selectedDocument.id, editedTitle, editedContent);
      
      // Update local state after successful API call
      setDocuments(docs =>
        docs.map(doc =>
          doc.id === selectedDocument.id
            ? { ...doc, title: editedTitle, content: editedContent }
            : doc
        )
      );
      setSelectedDocument({ ...selectedDocument, title: editedTitle, content: editedContent });
      setSnackbar({ open: true, message: 'Document updated successfully', severity: 'success' });
      setEditDialogOpen(false);
    } catch (error: any) {
      console.error('Error saving document:', error);
      setSnackbar({ open: true, message: error.message || 'Failed to save document. Please try again.', severity: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadClick = () => {
    handleMenuClose();
    setDownloadDialogOpen(true);
  };

  const handleCancelEdit = () => {
    setEditDialogOpen(false);
  };

  const handleShareClick = () => {
    handleMenuClose();
    setShareDialogOpen(true);
  };

  const handleCloseView = () => {
    setViewDialogOpen(false);
  };

  const handleDeleteClick = () => {
    handleMenuClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedDocument) return;
    
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const token = localStorage.getItem('access_token');

      const response = await fetch(`${baseUrl}/letters/generated-letters/${selectedDocument.id}/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Remove document from local state after successful API call
      setDocuments(docs => docs.filter(doc => doc.id !== selectedDocument.id));
      setSnackbar({ open: true, message: `"${selectedDocument.title}" deleted successfully.`, severity: 'success' });
      setSelectedDocument(null);
    } catch (error) {
      console.error('Error deleting document:', error);
      setSnackbar({ open: true, message: 'Failed to delete document. Please try again.', severity: 'error' });
    }
    setDeleteDialogOpen(false);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Documents Vault</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Manage and organize your generated HR documents</Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Vault Status</Typography>
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2">Documents</Typography>
              <Typography variant="body2" color="text.secondary">{documents.length}/{mockVaultStats.documentsLimit}</Typography>
            </Box>
            <LinearProgress variant="determinate" value={(documents.length / mockVaultStats.documentsLimit) * 100} sx={{ height: 8, borderRadius: 1 }} />
          </Box>
          {/* <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2">Downloads this month</Typography>
              <Typography variant="body2" color="text.secondary">{mockVaultStats.downloadsUsed}/{mockVaultStats.downloadsLimit}</Typography>
            </Box>
            <LinearProgress variant="determinate" value={(mockVaultStats.downloadsUsed / mockVaultStats.downloadsLimit) * 100} sx={{ height: 8, borderRadius: 1 }} />
          </Box> */}
        </Paper>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Vault Limits</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2">Storage: {mockVaultStats.storageUsedMB} MB / {mockVaultStats.storageLimitMB} MB</Typography>
            <Typography variant="body2">Document retention: {mockVaultStats.retentionDays} days</Typography>
            <Chip label="Silver Plan" size="small" sx={{ width: 'fit-content', mt: 1 }} />
          </Box>
        </Paper>
      </Box>

      <TextField fullWidth placeholder="Search documents..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} sx={{ mb: 3 }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />

      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Categories</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 2, mb: 4 }}>
        {categories.map((cat) => (
          <Paper key={cat.name} sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer', '&:hover': { bgcolor: 'grey.50' } }}>
            <FolderIcon color="primary" />
            <Box><Typography variant="body2" fontWeight={600}>{cat.name}</Typography><Typography variant="caption" color="text.secondary">{cat.count} documents</Typography></Box>
          </Paper>
        ))}
      </Box>

      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>All Documents</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>Document</TableCell><TableCell>Type</TableCell><TableCell>Category</TableCell><TableCell>Created</TableCell><TableCell>Size</TableCell><TableCell></TableCell></TableRow></TableHead>
          <TableBody>
            {filteredDocs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">No documents found.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredDocs.map((doc) => (
                <TableRow key={doc.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <DescriptionIcon color="action" fontSize="small" />
                      <Typography onClick={handleViewClick} color='primary' sx={{ cursor: 'pointer' }}>{doc.title}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{doc.type}</TableCell>
                  <TableCell><Chip label={doc.category} size="small" /></TableCell>
                  <TableCell>{doc.createdAt}</TableCell>
                  <TableCell>{doc.size}</TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={(e) => handleMenuClick(e, doc)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Actions Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleViewClick}>
          <ListItemIcon><VisibilityIcon fontSize="small" /></ListItemIcon>
          <ListItemText>View</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleEditClick}>
          <ListItemIcon><EditIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDownloadClick}>
          <ListItemIcon><DownloadIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Download</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleShareClick}>
          <ListItemIcon><ShareIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Share</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleDeleteClick} sx={{ color: 'error.main' }}>
          <ListItemIcon><DeleteIcon fontSize="small" color="error" /></ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Dialogs */}
      <ViewDocumentDialog
        open={viewDialogOpen}
        document={selectedDocument}
        onClose={() => setViewDialogOpen(false)}
        onEdit={handleEditFromView}
      />
      <DownloadDocumentDialog
        open={downloadDialogOpen}
        document={selectedDocument}
        onClose={() => setDownloadDialogOpen(false)}
      />
      <ShareDocumentDialog
        open={shareDialogOpen}
        document={selectedDocument}
        onClose={() => setShareDialogOpen(false)}
      />
      <DeleteDocumentDialog
        open={deleteDialogOpen}
        document={selectedDocument}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
      />

      {/* Edit Document Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={handleCancelEdit}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { maxHeight: '80vh' } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={600}>Edit Document</Typography>
          <IconButton onClick={handleCancelEdit} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ py: 3 }}>
          <TextField
            fullWidth
            label="Title"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            sx={{ mb: 3 }}
          />
          <TextField
            fullWidth
            label="Content"
            multiline
            rows={12}
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="outlined" onClick={handleCancelEdit}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleSaveChanges}
            disabled={isSaving}
            loading={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default DocumentsVault;
