import { generateDocument } from '@/lib/api';
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { offerLetterTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  candidate_full_name: '',
  candidate_first_name: '',
  candidate_address: '',
  offer_date: '',
  acceptance_deadline: '',
  company_name: defaultCompanyContext.companyName,
  role_title: '',
  department: '',
  reporting_manager: '',
  work_location: '',
  work_model: 'Onsite',
  employment_type: 'Full-time',
  start_date: '',
  probation_months: '3',
  ctc_amount: '',
  work_days: '5',
  work_hours: '8',
  work_timing: '9:00 AM - 6:00 PM',
  weekly_off: ['Saturday', 'Sunday'],
  signatory: {
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  },
};

const howToUse = [
  'Fill in the candidate details including full name and address.',
  'Enter the role information such as job title, department, and reporting manager.',
  'Specify compensation details including CTC and start date.',
  'Add working hours and weekly off preferences.',
  'Review signatory details or update if needed.',
  'Click "Generate Offer Letter" to create the document.',
  'Copy or download the generated letter.',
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

const OfferLetterGenerator: React.FC = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { id } = useParams();
  const location = useLocation();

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
      // If we have an ID, update the existing document
      if (id) {
        return await generateDocument(`/letters/offer-letter/${id}/`, formData, 'offer_letter');
      } else {
        // Generate new document
        return await generateDocument('/letters/offer-letter/', formData, 'offer_letter');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Offer Letter Generator"
      description="Create professional offer letters with compensation details, role information, and company branding."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Offer Letter"
    >
      <FormSection title="Candidate Information">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Candidate Full Name"
            name="candidate_full_name"
            value={formData.candidate_full_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Candidate First Name"
            name="candidate_first_name"
            value={formData.candidate_first_name}
            onChange={handleFieldChange}
            required
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Candidate Address"
              name="candidate_address"
              value={formData.candidate_address}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Offer Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Offer Date"
            name="offer_date"
            value={formData.offer_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Acceptance Deadline"
            name="acceptance_deadline"
            value={formData.acceptance_deadline}
            onChange={handleFieldChange}
            type="date"
            required
          />
        </Box>
      </FormSection>

      <FormSection title="Role Information">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Company Name"
            name="company_name"
            value={formData.company_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Role Title"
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
          <FormField
            label="Employment Type"
            name="employment_type"
            value={formData.employment_type}
            onChange={handleFieldChange}
            type="select"
            options={employmentTypeOptions}
          />
        </Box>
      </FormSection>

      <FormSection title="Compensation & Schedule">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Start Date"
            name="start_date"
            value={formData.start_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Probation Period (months)"
            name="probation_months"
            value={formData.probation_months}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Annual CTC"
            name="ctc_amount"
            value={formData.ctc_amount}
            onChange={handleFieldChange}
            required
            helperText="e.g., ₹12,00,000 or $100,000"
          />
          <FormField
            label="Work Days per Week"
            name="work_days"
            value={formData.work_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Work Hours per Day"
            name="work_hours"
            value={formData.work_hours}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Work Timing"
            name="work_timing"
            value={formData.work_timing}
            onChange={handleFieldChange}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Weekly Off"
              name="weekly_off"
              value={formData.weekly_off}
              onChange={handleFieldChange}
              type="multiselect"
              options={weeklyOffOptions}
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

export default OfferLetterGenerator;
