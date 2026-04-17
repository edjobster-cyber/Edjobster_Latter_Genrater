import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, FormControlLabel, Switch } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { appointmentLetterTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  // Company Information
  company_name: defaultCompanyContext.companyName,
  company_registered_address: defaultCompanyContext.companyAddress,
  company_email: defaultCompanyContext.companyEmail,
  company_phone: defaultCompanyContext.companyPhone,
  cin: '',
  gstin: '',

  // Appointment Details
  appointment_date: '',
  reference_number: '',
  jurisdiction_city: '',
  acceptance_date: '',

  // Employee Information
  employee_full_name: '',
  employee_first_name: '',
  employee_address: '',

  // Role Details
  role_title: '',
  department: '',
  reporting_manager: '',
  employment_type: '',
  work_model: '',
  work_location: '',
  start_date: '',

  // Probation & Working Hours
  probation_months: '',
  max_probation_extension_months: '',
  work_days: '',
  work_hours: '',
  work_timing: '',
  weekly_off: [],

  // Compensation
  ctc_amount: '',
  include_annexure: true,
  salary_breakup_details: '',

  // Notice & Non-Solicitation
  notice_period_probation: '',
  notice_period_confirmed: '',
  non_solicitation_months: '',

  // Legal
  governing_law_jurisdiction: '',
  background_check_consent: true,
  arbitration_clause: false,
  arbitration_city: '',

  // Signatory
  signatory: {
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  },
};

const howToUse = [
  'Enter company details including registered address, email, CIN, and GSTIN.',
  'Fill in employee personal details including full name and address.',
  'Fill in the appointment date, acceptance date, and reference number.',
  'Specify role details, employment type, reporting structure, and work location.',
  'Configure probation period and notice period terms.',
  'Toggle legal clauses like background check consent and arbitration.',
  'Review and update signatory information if needed.',
  'Click "Generate Appointment Letter" to create the document.',
];

const workModelOptions = [
  { value: 'Onsite', label: 'Onsite' },
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
];

const employmentTypeOptions = [
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Contract', label: 'Contract' },
  { value: 'Internship', label: 'Internship' },
];

const weeklyOffOptions = [
  { value: 'Monday', label: 'Monday' },
  { value: 'Tuesday', label: 'Tuesday' },
  { value: 'Wednesday', label: 'Wednesday' },
  { value: 'Thursday', label: 'Thursday' },
  { value: 'Friday', label: 'Friday' },
  { value: 'Saturday', label: 'Saturday' },
  { value: 'Sunday', label: 'Sunday' },
];

const AppointmentLetterGenerator: React.FC = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { id } = useParams();

  // Fetch company name from API on mount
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

  const handleFieldChange = (name: string, value: string | string[]) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleToggleChange = (name: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [name]: event.target.checked,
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
        return await generateDocument(`/letters/appointment-letter/${id}/`, formData, 'appointment_letter');
      } else {
        return await generateDocument('/letters/appointment-letter/', formData, 'appointment_letter');
      } 
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Appointment Letter Generator"
      description="Generate legally compliant appointment letters with all required clauses and terms."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Appointment Letter"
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
          <FormField
            label="CIN (Corporate Identification Number)"
            name="cin"
            value={formData.cin}
            onChange={handleFieldChange}
          />
          <FormField
            label="GSTIN"
            name="gstin"
            value={formData.gstin}
            onChange={handleFieldChange}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Company Registered Address"
              name="company_registered_address"
              value={formData.company_registered_address}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
              required
            />
          </Box>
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

      {/* ── Appointment Details ── */}
      <FormSection title="Appointment Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Appointment Letter Date"
            name="appointment_date"
            value={formData.appointment_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Acceptance Date"
            name="acceptance_date"
            value={formData.acceptance_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Reference Number"
            name="reference_number"
            value={formData.reference_number}
            onChange={handleFieldChange}
          />
          <FormField
            label="Jurisdiction City"
            name="jurisdiction_city"
            value={formData.jurisdiction_city}
            onChange={handleFieldChange}
            required
          />
        </Box>
      </FormSection>

      {/* ── Role & Work Details ── */}
      <FormSection title="Role & Work Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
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
            label="Reporting Manager (Name & Title)"
            name="reporting_manager"
            value={formData.reporting_manager}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Employment Type"
            name="employment_type"
            value={formData.employment_type}
            onChange={handleFieldChange}
            type="select"
            options={employmentTypeOptions}
          />
          <FormField
            label="Work Model"
            name="work_model"
            value={formData.work_model}
            onChange={handleFieldChange}
            type="select"
            options={workModelOptions}
          />
          <FormField
            label="Work Location"
            name="work_location"
            value={formData.work_location}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Date of Joining"
            name="start_date"
            value={formData.start_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
        </Box>
      </FormSection>

      {/* ── Working Hours ── */}
      <FormSection title="Working Hours">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Work Days"
            name="work_days"
            value={formData.work_days}
            onChange={handleFieldChange}
          />
          <FormField
            label="Work Hours"
            name="work_hours"
            value={formData.work_hours}
            onChange={handleFieldChange}
          />
          <FormField
            label="Work Timing"
            name="work_timing"
            value={formData.work_timing}
            onChange={handleFieldChange}
          />
          <FormField
            label="Weekly Off"
            name="weekly_off"
            value={formData.weekly_off}
            onChange={handleFieldChange}
            type="multiselect"
            options={weeklyOffOptions}
          />
        </Box>
      </FormSection>

      {/* ── Probation & Terms ── */}
      <FormSection title="Probation & Notice Period">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Probation Duration (months)"
            name="probation_months"
            value={formData.probation_months}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Max Probation Extension (months)"
            name="max_probation_extension_months"
            value={formData.max_probation_extension_months}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Notice Period During Probation (days)"
            name="notice_period_probation"
            value={formData.notice_period_probation}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Notice Period Post Confirmation (days)"
            name="notice_period_confirmed"
            value={formData.notice_period_confirmed}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Non-Solicitation Period (months)"
            name="non_solicitation_months"
            value={formData.non_solicitation_months}
            onChange={handleFieldChange}
            type="number"
          />
        </Box>
      </FormSection>

      {/* ── Compensation ── */}
      <FormSection title="Compensation">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Annual CTC (INR)"
            name="ctc_amount"
            value={formData.ctc_amount}
            onChange={handleFieldChange}
            required
          />
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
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
          </Box>
          {formData.include_annexure && (
            <Box sx={{ gridColumn: { sm: 'span 2' } }}>
              <FormField
                label="Salary Breakup Details"
                name="salary_breakup_details"
                value={formData.salary_breakup_details}
                onChange={handleFieldChange}
                type="textarea"
                rows={3}
              />
            </Box>
          )}
        </Box>
      </FormSection>

      {/* ── Legal Clauses ── */}
      <FormSection title="Legal Clauses">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.background_check_consent}
                onChange={handleToggleChange('background_check_consent')}
                color="primary"
              />
            }
            label="Include Background Check Consent Clause"
          />
          <FormControlLabel
            control={
              <Switch
                checked={formData.arbitration_clause}
                onChange={handleToggleChange('arbitration_clause')}
                color="primary"
              />
            }
            label="Include Arbitration Clause"
          />
          {formData.arbitration_clause && (
            <Box sx={{ pl: 2, maxWidth: 400 }}>
              <FormField
                label="Arbitration City"
                name="arbitration_city"
                value={formData.arbitration_city}
                onChange={handleFieldChange}
              />
            </Box>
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

export default AppointmentLetterGenerator;
