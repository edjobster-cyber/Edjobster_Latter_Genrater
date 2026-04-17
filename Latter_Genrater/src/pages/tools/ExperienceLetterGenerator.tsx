import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { experienceLetterTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  // Company Information
  company_name: defaultCompanyContext.companyName,
  company_address: defaultCompanyContext.companyAddress || '',
  company_email: '',
  company_phone: '',

  // Letter Details
  experience_letter_date: '',

  // Employee Information
  employee_full_name: '',
  employee_first_name: '',
  role_title: '',
  department: '',
  date_of_joining: '',
  last_working_date: '',
  reporting_manager: '',
  key_responsibilities: '',
  pronoun: 'He/Him',
  conduct_description: 'satisfactory',

  // Signatory
  signatory: {
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  },
};

const pronounOptions = [
  { value: 'He/Him', label: 'He/Him' },
  { value: 'She/Her', label: 'She/Her' },
  { value: 'They/Them', label: 'They/Them' },
];

const howToUse = [
  'Enter company details including address, email, and phone.',
  'Fill in employee details such as name, designation, and department.',
  'Specify the employment dates (Joining and Last Working Date).',
  'Add reporting manager and key responsibilities.',
  'Select preferred pronouns and provide a conduct description.',
  'Review signatory information and click "Generate Experience Letter".',
];

const ExperienceLetterGenerator: React.FC = () => {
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
              company_address: data.companies.address || prev.company_address,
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
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignatoryChange = (field: keyof typeof formData.signatory, value: string) => {
    setFormData((prev) => ({
      ...prev,
      signatory: {
        ...prev.signatory,
        [field]: value,
      },
    }));
  };

  const handleClear = () => {
    setFormData(initialFormData);
  };

  const handleGenerate = useCallback(async () => {
    try {
      if (id) {
        return await generateDocument(`/letters/experience-letter/${id}/`, formData, 'experience_letter');
      } else {
        return await generateDocument('/letters/experience-letter/', formData, 'experience_letter');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Experience Letter Generator"
      description="Create experience certificates for departing employees with tenure details."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Experience Letter"
    >
      <FormSection title="Company Information">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Company Name"
            name="company_name"
            value={formData.company_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Company Email"
            name="company_email"
            value={formData.company_email}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Company Phone"
            name="company_phone"
            value={formData.company_phone}
            onChange={handleFieldChange}
            required
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Company Address"
              name="company_address"
              value={formData.company_address}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
              required
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Letter Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Experience Letter Date"
            name="experience_letter_date"
            value={formData.experience_letter_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
        </Box>
      </FormSection>

      <FormSection title="Employee Information">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Employee Full Name"
            name="employee_full_name"
            value={formData.employee_full_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Employee First Name"
            name="employee_first_name"
            value={formData.employee_first_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Role Title / Designation"
            name="role_title"
            value={formData.role_title}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Department"
            name="department"
            value={formData.department}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Reporting Manager"
            name="reporting_manager"
            value={formData.reporting_manager}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Pronouns"
            name="pronoun"
            value={formData.pronoun}
            onChange={handleFieldChange}
            type="select"
            options={pronounOptions}
          />
        </Box>
      </FormSection>

      <FormSection title="Employment Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Date of Joining"
            name="date_of_joining"
            value={formData.date_of_joining}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Last Working Date"
            name="last_working_date"
            value={formData.last_working_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
        </Box>
      </FormSection>

      <FormSection title="Work Descriptions">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr' }, gap: 2 }}>
          <FormField
            label="Key Responsibilities"
            name="key_responsibilities"
            value={formData.key_responsibilities}
            onChange={handleFieldChange}
            type="textarea"
            rows={3}
            required
          />
          <FormField
            label="Conduct Description"
            name="conduct_description"
            value={formData.conduct_description}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
            helperText="e.g., satisfactory, exemplary, etc."
          />
        </Box>
      </FormSection>

      <FormSection title="Signatory">
        <SignatorySection
          signatory={formData.signatory}
          onChange={handleSignatoryChange}
        />
      </FormSection>
    </ToolPageLayout>
  );
};

export default ExperienceLetterGenerator;
