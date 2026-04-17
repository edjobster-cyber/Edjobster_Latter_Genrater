import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';

const initialFormData = {
  employee_full_name: '',
  role_title: '',
  department: '',
  manager_name_title: '',
  start_date: '',
  work_model: '',
  work_location: '',
  seniority_level: '',
  why_role_exists: '',
  top_outcomes_90_days: '',
  key_responsibilities: '',
  key_stakeholders: '',
  tools_access_needed: '',
  training_topics: '',
  first_week_meetings: '',
};

const workModelOptions = [
  { value: 'Onsite', label: 'Onsite' },
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
];

const seniorityOptions = [
  { value: 'Intern', label: 'Intern' },
  { value: 'Entry Level', label: 'Entry Level' },
  { value: 'Mid Level', label: 'Mid Level' },
  { value: 'Senior Level', label: 'Senior Level' },
  { value: 'Leadership', label: 'Leadership' },
];

const howToUse = [
  'Enter the new hire details and role context.',
  'Define why the role exists and expected outcomes.',
  'Specify key stakeholders, tools, and training topics.',
  'List necessary meetings for the first week.',
  'Click "Generate Onboarding Plan" to create the document.',
];

const OnboardingPlanGenerator: React.FC = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { id } = useParams();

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
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => setFormData(initialFormData);

  const handleGenerate = useCallback(async () => {
    try {
      if (id) {
        return await generateDocument(`/letters/onboarding/${id}/`, formData, 'onboarding_plan');
      } else {
        return await generateDocument('/letters/onboarding/', formData, 'onboarding_plan');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Onboarding Plan & Checklist"
      description="Create structured onboarding plans with role context and task checklists."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Onboarding Plan"
    >
      <FormSection title="Employee Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Employee Full Name"
            name="employee_full_name"
            value={formData.employee_full_name}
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
          />
          <FormField
            label="Reporting Manager (Name & Title)"
            name="manager_name_title"
            value={formData.manager_name_title}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Start Date"
            name="start_date"
            value={formData.start_date}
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
            label="Work Location / Base"
            name="work_location"
            value={formData.work_location}
            onChange={handleFieldChange}
          />
          <FormField
            label="Seniority Level"
            name="seniority_level"
            value={formData.seniority_level}
            onChange={handleFieldChange}
            type="select"
            options={seniorityOptions}
          />
        </Box>
      </FormSection>

      <FormSection title="Role Context & Outcomes">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <FormField
            label="Why This Role Exists"
            name="why_role_exists"
            value={formData.why_role_exists}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
          />
          <FormField
            label="Top Outcomes Expected in 90 Days"
            name="top_outcomes_90_days"
            value={formData.top_outcomes_90_days}
            onChange={handleFieldChange}
            type="textarea"
            rows={3}
          />
          <FormField
            label="Key Responsibilities"
            name="key_responsibilities"
            value={formData.key_responsibilities}
            onChange={handleFieldChange}
            type="textarea"
            rows={3}
          />
        </Box>
      </FormSection>

      <FormSection title="Logistics & Training">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <FormField
            label="Key Stakeholders to Meet"
            name="key_stakeholders"
            value={formData.key_stakeholders}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
          />
          <FormField
            label="Tools & Systems Access Needed"
            name="tools_access_needed"
            value={formData.tools_access_needed}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
          />
          <FormField
            label="Training Topics"
            name="training_topics"
            value={formData.training_topics}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
          />
          <FormField
            label="First Week Meetings Needed"
            name="first_week_meetings"
            value={formData.first_week_meetings}
            onChange={handleFieldChange}
            type="textarea"
            rows={2}
          />
        </Box>
      </FormSection>
    </ToolPageLayout>
  );
};

export default OnboardingPlanGenerator;
