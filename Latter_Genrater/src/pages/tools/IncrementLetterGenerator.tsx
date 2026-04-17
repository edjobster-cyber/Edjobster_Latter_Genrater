import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, FormControlLabel, Switch } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { incrementLetterTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  // Company
  company_name: defaultCompanyContext.companyName,
  company_address: '',
  company_email: '',
  company_phone: '',

  // Letter Date
  increment_letter_date: '',

  // Employee
  employee_full_name: '',
  employee_first_name: '',
  employee_address: '',
  role_title: '',
  department: '',

  // Increment Details
  increment_effective_date: '',
  revised_ctc: '',
  previous_ctc: '',

  // Salary Annexure
  include_annexure: false,
  salary_breakup_details: '',

  // Signatory
  signatory: {
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  },
};

const howToUse = [
  'Enter the company details including address, email, and phone.',
  'Fill in the employee details including name and designation.',
  'Set the increment effective date.',
  'Enter previous and revised CTC amounts.',
  'Optionally attach a salary annexure with breakup details.',
  'Review signatory information.',
  'Click "Generate Increment Letter" to create the document.',
];

const IncrementLetterGenerator: React.FC = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { id } = useParams();

  useEffect(() => {
    const fetchCompanyInfo = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const token = localStorage.getItem('access_token');
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`${baseUrl}/account/company-info/`, { method: 'GET', headers });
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
          const headers: Record<string, string> = { 'Content-Type': 'application/json' };
          if (token) headers['Authorization'] = `Bearer ${token}`;

          const res = await fetch(`${baseUrl}/letters/generated-letters/${id}/`, { method: 'GET', headers });
          if (res.ok) {
            const data = await res.json();
            if (data.input_data) {
              setFormData((prev) => ({ ...prev, ...data.input_data }));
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

  const handleToggleChange = (name: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [name]: event.target.checked }));
  };

  const handleSignatoryChange = (field: keyof typeof formData.signatory, value: string) => {
    setFormData((prev) => ({
      ...prev,
      signatory: { ...prev.signatory, [field]: value },
    }));
  };

  const handleClear = () => setFormData(initialFormData);

  const handleGenerate = useCallback(async () => {
    try {
      if (id) {
        return await generateDocument(`/letters/increment-letter/${id}/`, formData, 'increment_letter');
      } else {
        return await generateDocument('/letters/increment-letter/', formData, 'increment_letter');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Increment Letter Generator"
      description="Generate salary revision letters with updated compensation and effective dates."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Increment Letter"
    >
      {/* ── Company Information ── */}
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

      {/* ── Letter Date ── */}
      <FormSection title="Letter Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Increment Letter Date"
            name="increment_letter_date"
            value={formData.increment_letter_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
        </Box>
      </FormSection>

      {/* ── Employee Information ── */}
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
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Employee Address"
              name="employee_address"
              value={formData.employee_address}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
        </Box>
      </FormSection>

      {/* ── Increment Details ── */}
      <FormSection title="Increment Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Increment Effective Date"
            name="increment_effective_date"
            value={formData.increment_effective_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Previous CTC (INR per annum)"
            name="previous_ctc"
            value={formData.previous_ctc}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Revised CTC (INR per annum)"
            name="revised_ctc"
            value={formData.revised_ctc}
            onChange={handleFieldChange}
            required
          />
        </Box>
      </FormSection>

      {/* ── Salary Annexure ── */}
      <FormSection title="Salary Annexure">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.include_annexure}
                onChange={handleToggleChange('include_annexure')}
                color="primary"
              />
            }
            label="Attach Salary Annexure"
          />
          {formData.include_annexure && (
            <FormField
              label="Salary Breakup Details"
              name="salary_breakup_details"
              value={formData.salary_breakup_details}
              onChange={handleFieldChange}
              type="textarea"
              rows={3}
            />
          )}
        </Box>
      </FormSection>

      {/* ── Signatory ── */}
      <FormSection title="Signatory">
        <SignatorySection
          signatory={formData.signatory}
          onChange={handleSignatoryChange}
        />
      </FormSection>
    </ToolPageLayout>
  );
};

export default IncrementLetterGenerator;
