import React, { useEffect, useState } from 'react';
import { Box, TextField, Typography, Paper, CircularProgress } from '@mui/material';

interface SignatoryData {
  name: string;
  title: string;
  email: string;
  phone: string;
}

interface SignatorySectionProps {
  signatory: SignatoryData;
  onChange: (field: keyof SignatoryData, value: string) => void;
}

const SignatorySection: React.FC<SignatorySectionProps> = ({ signatory, onChange }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSignatorySettings = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');

        const response = await fetch(`${baseUrl}/letters/settings/`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
          },
        });

        if (response.ok) {
          const data = await response.json();
          // Pre-fill the parent state using onChange if the fetched data exists
          if (data.signatory_name) onChange('name', data.signatory_name);
          if (data.signatory_title) onChange('title', data.signatory_title);
          if (data.signatory_email) onChange('email', data.signatory_email);
          if (data.signatory_phone) onChange('phone', data.signatory_phone);
        }
      } catch (error) {
        console.error('Error fetching signatory settings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSignatorySettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (field: keyof SignatoryData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    onChange(field, e.target.value);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2, position: 'relative' }}>
      {loading && (
        <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
          <CircularProgress size={20} />
        </Box>
      )}
      <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
        Signatory Details
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: 2,
        }}
      >
        <TextField
          fullWidth
          size="small"
          label="Signatory Name"
          value={signatory.name}
          onChange={handleChange('name')}
          required
        />
        <TextField
          fullWidth
          size="small"
          label="Signatory Title"
          value={signatory.title}
          onChange={handleChange('title')}
          required
        />
        <TextField
          fullWidth
          size="small"
          label="Signatory Email"
          type="email"
          value={signatory.email}
          onChange={handleChange('email')}
          required
        />
        <TextField
          fullWidth
          size="small"
          label="Signatory Phone"
          value={signatory.phone}
          onChange={handleChange('phone')}
          required
        />
      </Box>
    </Paper>
  );
};

export default SignatorySection;
