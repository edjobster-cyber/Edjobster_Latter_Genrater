import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { confirmationLetterTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const workModelOptions = [
  { value: 'Onsite', label: 'Onsite' },
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
];

const initialFormData = {
  // Company
  company_name: defaultCompanyContext.companyName,
  company_address: '',
  company_email: '',
  company_phone: '',

  // Letter Info
  confirmation_date: '',

  // Employee
  employee_full_name: '',
  employee_first_name: '',
  employee_address: '',
  role_title: '',
  department: '',
  reporting_manager: '',
  work_location: '',
  work_model: 'Onsite',

  // Confirmation Details
  appointment_letter_date: '',
  confirmation_effective_date: '',

  // Terms
  notice_period: '',
  current_ctc: '',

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
  'Fill in employee details such as name, address, and designation.',
  'Set the original appointment letter date and confirmation effective date.',
  'Enter notice period and current CTC.',
  'Review signatory information.',
  'Click "Generate Confirmation Letter" to create the document.',
];

const ConfirmationLetterGenerator: React.FC = () => {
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
        return await generateDocument(`/letters/confirmation-letter/${id}/`, formData, 'confirmation_letter');
      } else {
        return await generateDocument('/letters/confirmation-letter/', formData, 'confirmation_letter');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Confirmation Letter Generator"
      description="Create confirmation letters for employees completing their probation period."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Confirmation Letter"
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

      {/* ── Letter Info ── */}
      <FormSection title="Letter Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Confirmation Letter Date"
            name="confirmation_date"
            value={formData.confirmation_date}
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
          <FormField
            label="Reporting Manager"
            name="reporting_manager"
            value={formData.reporting_manager}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Work Location"
            name="work_location"
            value={formData.work_location}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Work Model"
            name="work_model"
            value={formData.work_model}
            onChange={handleFieldChange}
            type="select"
            options={workModelOptions}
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

      {/* ── Confirmation Details ── */}
      <FormSection title="Confirmation Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Original Appointment Letter Date"
            name="appointment_letter_date"
            value={formData.appointment_letter_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Confirmation Effective Date"
            name="confirmation_effective_date"
            value={formData.confirmation_effective_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
        </Box>
      </FormSection>

      {/* ── Terms ── */}
      <FormSection title="Terms">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Notice Period (days)"
            name="notice_period"
            value={formData.notice_period}
            onChange={handleFieldChange}
            type="number"
            required
          />
          <FormField
            label="Current CTC (INR per annum)"
            name="current_ctc"
            value={formData.current_ctc}
            onChange={handleFieldChange}
            required
          />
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

export default ConfirmationLetterGenerator;
