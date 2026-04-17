import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import { evpBuilderTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  // Company Profile
  company_name: defaultCompanyContext.companyName,
  industry: '',
  company_stage: '',
  location: '',
  work_model: '',
  top_3_reasons_to_join: '',
  growth_learning_promises: '',
  culture_words: '',
  leadership_style: '',
  non_negotiables: '',
  target_role_family: '',
};

const companyStageOptions = [
  { value: 'Early Stage', label: 'Early Stage / Startup' },
  { value: 'Growth Stage', label: 'Growth Stage / Series A-C' },
  { value: 'Mature', label: 'Mature / Established' },
  { value: 'Enterprise', label: 'Enterprise / MNC' },
];

const workModelOptions = [
  { value: 'Onsite', label: 'Onsite' },
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
];

const howToUse = [
  'Define your company profile and industry.',
  'Specify the top reasons why talent should join your company.',
  'Describe your growth promises and culture in keywords.',
  'Outline non-negotiables and target role families.',
  'Click "Generate EVP" to create the document.',
];

const EVPBuilder: React.FC = () => {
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
        return await generateDocument(`/letters/evp-builder/${id}/`, formData, 'evp_builder');
      } else {
        return await generateDocument('/letters/evp-builder/', formData, 'evp_builder');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="EVP Builder"
      description="Build your Employee Value Proposition with key messaging and differentiators."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
    >
      <FormSection title="Company Profile">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Company Name"
            name="company_name"
            value={formData.company_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Industry"
            name="industry"
            value={formData.industry}
            onChange={handleFieldChange}
            placeholder="e.g., Tech, Fintech, EdTech"
            required
          />
          <FormField
            label="Company Stage"
            name="company_stage"
            value={formData.company_stage}
            onChange={handleFieldChange}
            type="select"
            options={companyStageOptions}
          />
          <FormField
            label="Headquarters Location"
            name="location"
            value={formData.location}
            onChange={handleFieldChange}
          />
          <FormField
            label="Work Model"
            name="work_model"
            value={formData.work_model}
            onChange={handleFieldChange}
            type="select"
            options={workModelOptions}
          />
        </Box>
      </FormSection>

      <FormSection title="EVP Core Elements">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <FormField
            label="Top 3 Reasons to Join"
            name="top_3_reasons_to_join"
            value={formData.top_3_reasons_to_join}
            onChange={handleFieldChange}
            type="textarea"
            rows={3}
            placeholder="What makes your company unique?"
            required
          />
          <FormField
            label="Growth & Learning Promises"
            name="growth_learning_promises"
            value={formData.growth_learning_promises}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
          />
          <FormField
            label="Culture Keywords"
            name="culture_words"
            value={formData.culture_words}
            onChange={handleFieldChange}
            placeholder="e.g., Fast-paced, Collaborative, Ownership-driven"
          />
          <FormField
            label="Leadership Style"
            name="leadership_style"
            value={formData.leadership_style}
            onChange={handleFieldChange}
            placeholder="e.g., Servant Leadership, Visionary, Flat-hierarchy"
          />
          <FormField
            label="Non-Negotiables"
            name="non_negotiables"
            value={formData.non_negotiables}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
            placeholder="e.g., Respect, Integrity, High Performance"
          />
          <FormField
            label="Target Role Family"
            name="target_role_family"
            value={formData.target_role_family}
            onChange={handleFieldChange}
            placeholder="e.g., Engineering, Sales, Product Management"
          />
        </Box>
      </FormSection>
    </ToolPageLayout>
  );
};

export default EVPBuilder;
