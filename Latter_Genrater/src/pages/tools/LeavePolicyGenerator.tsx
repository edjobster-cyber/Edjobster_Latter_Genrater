import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, FormControlLabel, Switch } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { leavePolicyTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  // General Policy Info
  company_name: defaultCompanyContext.companyName,
  effective_date: '',
  applicable_to: '',
  department_name: '',
  location_state: '',
  policy_owner: '',
  approving_authority: '',
  tone: '',
  include_faqs: true,

  // Leave Definitions & Logistics
  leave_year_definition: '',
  leave_request_channel: '',
  approval_workflow: '',
  notice_required_days: '',
  leave_during_notice_rule: '',

  // Leave Rules
  leave_encashment_allowed: '',
  leave_carry_forward_allowed: '',
  max_carry_forward_days: '',
  casual_leave_days: '',
  sick_leave_days: '',
  earned_leave_days: '',

  // Special Leave Types
  maternity_applicable: '',
  paternity_leave_days: '',
  bereavement_leave_days: '',
  comp_off_rule: '',
  probation_leave_eligibility: '',

  // Policy Details
  sandwich_rule: '',
  half_day_allowed: '',
  medical_cert_days: '',
  blackout_dates: '',
  unapproved_absence_consequence: '',

  // Signatory
  signatory: {
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  },
};

const toneOptions = [
  { value: 'Professional', label: 'Professional' },
  { value: 'Friendly', label: 'Friendly' },
  { value: 'Strict', label: 'Strict' },
];

const howToUse = [
  'Set the company name and policy effective date.',
  'Define the scope and ownership of the policy.',
  'Specify leave year definitions and application channels.',
  'Configure notice periods and rules for carry forward/encashment.',
  'Enter entitlements for various leave types (Casual, Sick, Earned, etc.).',
  'Define specific rules like the sandwich rule and blackout dates.',
  'Click "Generate Leave Policy" to create the document.',
];

const LeavePolicyGenerator: React.FC = () => {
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
        return await generateDocument(`/letters/leave-policy/${id}/`, formData, 'leave_policy');
      } else {
        return await generateDocument('/letters/leave-policy/', formData, 'leave_policy');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Leave Policy Generator"
      description="Create comprehensive leave policies with accrual rules and approval workflows."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Leave Policy"
    >
      <FormSection title="Policy Information">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Company Name"
            name="company_name"
            value={formData.company_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Policy Effective Date"
            name="effective_date"
            value={formData.effective_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Applicable To"
            name="applicable_to"
            value={formData.applicable_to}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Department Name"
            name="department_name"
            value={formData.department_name}
            onChange={handleFieldChange}
            placeholder="e.g., All Departments"
          />
          <FormField
            label="Location / State"
            name="location_state"
            value={formData.location_state}
            onChange={handleFieldChange}
          />
          <FormField
            label="Policy Owner"
            name="policy_owner"
            value={formData.policy_owner}
            onChange={handleFieldChange}
          />
          <FormField
            label="Approving Authority"
            name="approving_authority"
            value={formData.approving_authority}
            onChange={handleFieldChange}
          />
          <FormField
            label="Tone"
            name="tone"
            value={formData.tone}
            onChange={handleFieldChange}
            type="select"
            options={toneOptions}
          />
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.include_faqs}
                  onChange={handleToggleChange('include_faqs')}
                  color="primary"
                />
              }
              label="Include FAQs Section"
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Leave Logistics">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Leave Year Definition"
            name="leave_year_definition"
            value={formData.leave_year_definition}
            onChange={handleFieldChange}
          />
          <FormField
            label="Leave Request Channel"
            name="leave_request_channel"
            value={formData.leave_request_channel}
            onChange={handleFieldChange}
          />
          <FormField
            label="Approval Workflow"
            name="approval_workflow"
            value={formData.approval_workflow}
            onChange={handleFieldChange}
          />
          <FormField
            label="Notice Required for Planned Leave (days)"
            name="notice_required_days"
            value={formData.notice_required_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Leave During Notice Period Rule"
            name="leave_during_notice_rule"
            value={formData.leave_during_notice_rule}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="Leave Rules & Accruals">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Leave Encashment Allowed"
            name="leave_encashment_allowed"
            value={formData.leave_encashment_allowed}
            onChange={handleFieldChange}
          />
          <FormField
            label="Leave Carry Forward Allowed"
            name="leave_carry_forward_allowed"
            value={formData.leave_carry_forward_allowed}
            onChange={handleFieldChange}
          />
          <FormField
            label="Max Carry Forward Days"
            name="max_carry_forward_days"
            value={formData.max_carry_forward_days}
            onChange={handleFieldChange}
            type="number"
          />
        </Box>
      </FormSection>

      <FormSection title="Leave Entitlements (Days Per Year)">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Casual Leave Days"
            name="casual_leave_days"
            value={formData.casual_leave_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Sick Leave Days"
            name="sick_leave_days"
            value={formData.sick_leave_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Earned / Privilege Leave Days"
            name="earned_leave_days"
            value={formData.earned_leave_days}
            onChange={handleFieldChange}
            type="number"
          />
        </Box>
      </FormSection>

      <FormSection title="Special Leave & Policies">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Maternity Leave Applicable"
            name="maternity_applicable"
            value={formData.maternity_applicable}
            onChange={handleFieldChange}
          />
          <FormField
            label="Paternity Leave Days"
            name="paternity_leave_days"
            value={formData.paternity_leave_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Bereavement Leave Days"
            name="bereavement_leave_days"
            value={formData.bereavement_leave_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Comp-Off Rule"
            name="comp_off_rule"
            value={formData.comp_off_rule}
            onChange={handleFieldChange}
          />
          <FormField
            label="Probation Leave Eligibility"
            name="probation_leave_eligibility"
            value={formData.probation_leave_eligibility}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="Additional Policy Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Sandwich Rule"
            name="sandwich_rule"
            value={formData.sandwich_rule}
            onChange={handleFieldChange}
          />
          <FormField
            label="Half Day Leave Allowed"
            name="half_day_allowed"
            value={formData.half_day_allowed}
            onChange={handleFieldChange}
          />
          <FormField
            label="Medical Cert Required After (days)"
            name="medical_cert_days"
            value={formData.medical_cert_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Peak Period Blackout Dates"
            name="blackout_dates"
            value={formData.blackout_dates}
            onChange={handleFieldChange}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Unapproved Absence Consequence"
              name="unapproved_absence_consequence"
              value={formData.unapproved_absence_consequence}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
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

export default LeavePolicyGenerator;
