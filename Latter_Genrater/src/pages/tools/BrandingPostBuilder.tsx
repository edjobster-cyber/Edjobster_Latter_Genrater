import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';

const initialFormData = {
  company_name: '',
  platform: '',
  post_type: '',
  tone: '',
  post_length: '',
  post_theme: '',
  role: '',
  key_message: '',
  proof_points: '',
  call_to_action: '',
};

const platformOptions = [
  { value: 'LinkedIn', label: 'LinkedIn' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Twitter/X', label: 'Twitter/X' },
  { value: 'Multi-platform', label: 'Multi-platform' },
];

const postTypeOptions = [
  { value: 'Hiring Announcement', label: 'Hiring Announcement' },
  { value: 'Company Culture', label: 'Company Culture' },
  { value: 'Employee Spotlight', label: 'Employee Spotlight' },
  { value: 'Achievement/Award', label: 'Achievement/Award' },
];

const toneOptions = [
  { value: 'Professional', label: 'Professional' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Inspiring', label: 'Inspiring' },
  { value: 'Bold', label: 'Bold' },
];

const lengthOptions = [
  { value: 'Short', label: 'Short (2-3 sentences)' },
  { value: 'Medium', label: 'Medium (1-2 paragraphs)' },
  { value: 'Long', label: 'Long (Detailed story)' },
];

const howToUse = [
  'Select the platform and post type.',
  'Define the tone, length, and theme of the post.',
  'Specify the role (if applicable) and the key message.',
  'Add proof points to back up your message.',
  'Click "Generate Branding Post" to create the content.',
];

const BrandingPostBuilder: React.FC = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { id } = useParams();

  useEffect(() => {
    const fetchCompanyInfo = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        const res = await fetch(`${baseUrl}/account/company-info/`, {
          method: 'GET',
          headers,
        });

        if (res.ok) {
          const data = await res.json();
          if (data.code === 200 && data.companies) {
            setFormData((prev) => ({
              ...prev,
              company_name: data.companies.name || prev.company_name,
            }));
          }
        }
      } catch (err) {
        console.error('Error fetching company info:', err);
      }
    };

    fetchCompanyInfo();
  }, []);

  // Page reload warning
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  // Fetch existing document data when editing
  useEffect(() => {
    if (id) {
      const fetchDocumentData = async () => {
        try {
          const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
          const token = localStorage.getItem('access_token');
          const headers: Record<string, string> = {
            'Content-Type': 'application/json',
          };
          if (token) {
            headers['Authorization'] = `Bearer ${token}`;
          }

          const res = await fetch(`${baseUrl}/letters/generated-letters/${id}/`, {
            method: 'GET',
            headers,
          });

          if (res.ok) {
            const data = await res.json();
            if (data.input_data) {
              setFormData((prev) => ({
                ...prev,
                ...data.input_data,
              }));
            }
          }
        } catch (err) {
          console.error('Error fetching document data:', err);
        }
      };

      fetchDocumentData();
    }
  }, [id]);

  const handleFieldChange = (name: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => setFormData(initialFormData);

  const handleGenerate = useCallback(async () => {
    try {
      if (id) {
        return await generateDocument(`/letters/branding-post/${id}/`, formData, 'branding_post');
      } else {
        return await generateDocument('/letters/branding-post/', formData, 'branding_post');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Employer Branding Post Builder"
      description="Create engaging social media content for employer branding and recruitment."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
    >
      <FormSection title="Post Configuration">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Company Name"
            name="company_name"
            value={formData.company_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Platform"
            name="platform"
            value={formData.platform}
            onChange={handleFieldChange}
            type="select"
            options={platformOptions}
          />
          <FormField
            label="Post Type"
            name="post_type"
            value={formData.post_type}
            onChange={handleFieldChange}
            type="select"
            options={postTypeOptions}
          />
          <FormField
            label="Tone"
            name="tone"
            value={formData.tone}
            onChange={handleFieldChange}
            type="select"
            options={toneOptions}
          />
          <FormField
            label="Post Length"
            name="post_length"
            value={formData.post_length}
            onChange={handleFieldChange}
            type="select"
            options={lengthOptions}
          />
          <FormField
            label="Post Theme"
            name="post_theme"
            value={formData.post_theme}
            onChange={handleFieldChange}
            placeholder="e.g., Innovation, Balance, Impact"
          />
        </Box>
      </FormSection>

      <FormSection title="Role & Content Strategy">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <FormField
            label="Role (if applicable)"
            name="role"
            value={formData.role}
            onChange={handleFieldChange}
            placeholder="e.g., Senior Fullstack Engineer"
          />
          <FormField
            label="Key Message"
            name="key_message"
            value={formData.key_message}
            onChange={handleFieldChange}
            type="textarea"
            rows={3}
            placeholder="What is the one thing people should remember?"
            required
          />
          <FormField
            label="Proof Points"
            name="proof_points"
            value={formData.proof_points}
            onChange={handleFieldChange}
            type="textarea"
            rows={3}
            placeholder="Evidence or specific examples (bullets or points)"
          />
          <FormField
            label="Call to Action"
            name="call_to_action"
            value={formData.call_to_action}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>
    </ToolPageLayout>
  );
};

export default BrandingPostBuilder;
