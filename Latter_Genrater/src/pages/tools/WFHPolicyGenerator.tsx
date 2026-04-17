import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';

const initialFormData = {
  company_name: '',
  effective_date: '',
  work_model: '',
  applicable_to: '',
  policy_owner: '',
  approving_authority: '',
  include_faqs: '',
  core_hours: '',
  availability_expectations: '',
  office_days_per_week: '',
  location_constraints: '',
  attendance_tracking: '',
  meeting_norms: '',
  productivity_method: '',
  device_provided: '',
  allowed_devices: '',
  security_rules: '',
  wifi_requirement: '',
  reimbursements: '',
  include_confidentiality: '',
  misuse_consequence: '',
};

const workModelOptions = [
  { value: 'Remote', label: '100% Remote' },
  { value: 'Hybrid Work', label: 'Hybrid Work' },
  { value: 'Office Only', label: 'Office Only' },
];

const howToUse = [
  'Set the company name and policy effective date.',
  'Define the work model (Remote/Hybrid) and its applicability.',
  'Specify core working hours and office day requirements.',
  'Define security rules, device policies, and meeting norms.',
  'Click "Generate WFH Policy" to create the document.',
];

const WFHPolicyGenerator: React.FC = () => {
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

  const handleClear = () => {
    setFormData(initialFormData);
  };

  const handleGenerate = useCallback(async () => {
    try {
      if (id) {
        return await generateDocument(`/letters/wfh-policy/${id}/`, formData, 'wfh_policy');
      } else {
        return await generateDocument('/letters/wfh-policy/', formData, 'wfh_policy');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="WFH / Hybrid Policy Generator"
      description="Generate remote work and hybrid work policies with guidelines and expectations."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="WFH Policy"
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
            label="Work Model"
            name="work_model"
            value={formData.work_model}
            onChange={handleFieldChange}
            type="select"
            options={workModelOptions}
          />
          <FormField
            label="Applicable To"
            name="applicable_to"
            value={formData.applicable_to}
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
            label="Include FAQs Section"
            name="include_faqs"
            value={formData.include_faqs}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="Working Norms & Attendance">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Core Working Hours"
            name="core_hours"
            value={formData.core_hours}
            onChange={handleFieldChange}
            placeholder="e.g., 10:00 AM - 4:00 PM"
          />
          <FormField
            label="Availability Expectations"
            name="availability_expectations"
            value={formData.availability_expectations}
            onChange={handleFieldChange}
          />
          <FormField
            label="Office Days Per Week"
            name="office_days_per_week"
            value={formData.office_days_per_week}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Location Constraints"
            name="location_constraints"
            value={formData.location_constraints}
            onChange={handleFieldChange}
          />
          <FormField
            label="Attendance Tracking Method"
            name="attendance_tracking"
            value={formData.attendance_tracking}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="Meetings & Productivity">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Meeting Norms"
            name="meeting_norms"
            value={formData.meeting_norms}
            onChange={handleFieldChange}
          />
          <FormField
            label="Productivity Reporting Method"
            name="productivity_method"
            value={formData.productivity_method}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="IT & Data Security">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Company Device Provided"
            name="device_provided"
            value={formData.device_provided}
            onChange={handleFieldChange}
          />
          <FormField
            label="Allowed Devices"
            name="allowed_devices"
            value={formData.allowed_devices}
            onChange={handleFieldChange}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Data Security Rules"
              name="security_rules"
              value={formData.security_rules}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
          <FormField
            label="WiFi Requirement"
            name="wifi_requirement"
            value={formData.wifi_requirement}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="Terms & Consequence">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Reimbursements"
            name="reimbursements"
            value={formData.reimbursements}
            onChange={handleFieldChange}
          />
          <FormField
            label="Include Confidentiality Reminder"
            name="include_confidentiality"
            value={formData.include_confidentiality}
            onChange={handleFieldChange}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Misuse Consequence"
              name="misuse_consequence"
              value={formData.misuse_consequence}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
        </Box>
      </FormSection>
    </ToolPageLayout>
  );
};

export default WFHPolicyGenerator;
