import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';

const initialFormData = {
  company_name: '',
  company_address: '',
  company_representative: '',
  freelancer_name: '',
  freelancer_address: '',
  freelancer_pan: '',
  freelancer_gst: '',
  effective_date: '',
  service_type: '',
  scope_of_work: '',
  deliverables: '',
  start_date: '',
  end_date: '',
  working_mode: '',
  reporting_contact: '',
  fee_type: '',
  fee_amount: '',
  payment_frequency: '',
  payment_due_days: '',
  reimbursement_terms: '',
  tds_applicable: '',
  confidentiality_required: '',
  ip_ownership: '',
  non_solicitation_period: '',
  termination_notice_days: '',
  termination_for_cause: '',
  governing_law_state: '',
  jurisdiction_city: '',
  dispute_resolution: '',
  arbitration_city: '',
};

const workingModeOptions = [
  { value: 'Remote', label: 'Remote' },
  { value: 'Onsite', label: 'Onsite' },
  { value: 'Hybrid', label: 'Hybrid' },
];

const feeTypeOptions = [
  { value: 'Fixed Fee', label: 'Fixed Fee' },
  { value: 'Hourly Rate', label: 'Hourly Rate' },
  { value: 'Monthly Retainer', label: 'Monthly Retainer' },
  { value: 'Milestone Based', label: 'Milestone Based' },
];

const howToUse = [
  'Enter company and representative details.',
  'Fill in freelancer info including PAN and GST.',
  'Specify the scope of work, deliverables, and timeline.',
  'Configure payment terms and fees.',
  'Define legal clauses like IP ownership and dispute resolution.',
  'Click "Generate Freelancer Contract" to create the document.',
];

const FreelancerContractGenerator: React.FC = () => {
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
        return await generateDocument(`/letters/freelancer-contract/${id}/`, formData, 'freelancer_contract');
      } else {
        return await generateDocument('/letters/freelancer-contract/', formData, 'freelancer_contract');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Freelancer Contract Generator"
      description="Create freelancer agreements with project scope, payment terms, and deliverables."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
      onFormDataUpdate={setFormData}
      documentType="Freelancer Contract"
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
            label="Company Representative (Name & Title)"
            name="company_representative"
            value={formData.company_representative}
            onChange={handleFieldChange}
            required
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Company Registered Address"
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

      <FormSection title="Freelancer Information">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Freelancer Full Name"
            name="freelancer_name"
            value={formData.freelancer_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Freelancer PAN"
            name="freelancer_pan"
            value={formData.freelancer_pan}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Freelancer GST (if applicable)"
            name="freelancer_gst"
            value={formData.freelancer_gst}
            onChange={handleFieldChange}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Freelancer Address"
              name="freelancer_address"
              value={formData.freelancer_address}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Engagement Details">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Effective Date"
            name="effective_date"
            value={formData.effective_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Service Type"
            name="service_type"
            value={formData.service_type}
            onChange={handleFieldChange}
            placeholder="e.g., Software Development, Content Writing"
            required
          />
          <FormField
            label="Timeline Start Date"
            name="start_date"
            value={formData.start_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Timeline End Date"
            name="end_date"
            value={formData.end_date}
            onChange={handleFieldChange}
            type="date"
            required
          />
          <FormField
            label="Working Mode"
            name="working_mode"
            value={formData.working_mode}
            onChange={handleFieldChange}
            type="select"
            options={workingModeOptions}
          />
          <FormField
            label="Reporting Contact (Name & Title)"
            name="reporting_contact"
            value={formData.reporting_contact}
            onChange={handleFieldChange}
            required
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Scope of Work"
              name="scope_of_work"
              value={formData.scope_of_work}
              onChange={handleFieldChange}
              type="textarea"
              rows={3}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Deliverables"
              name="deliverables"
              value={formData.deliverables}
              onChange={handleFieldChange}
              type="textarea"
              rows={3}
              required
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Fees & Payment Terms">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Fee Type"
            name="fee_type"
            value={formData.fee_type}
            onChange={handleFieldChange}
            type="select"
            options={feeTypeOptions}
          />
          <FormField
            label="Fee Amount"
            name="fee_amount"
            value={formData.fee_amount}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Payment Frequency"
            name="payment_frequency"
            value={formData.payment_frequency}
            onChange={handleFieldChange}
          />
          <FormField
            label="Payment Due (days after invoice)"
            name="payment_due_days"
            value={formData.payment_due_days}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Reimbursement Terms"
            name="reimbursement_terms"
            value={formData.reimbursement_terms}
            onChange={handleFieldChange}
          />
          <FormField
            label="TDS Applicable"
            name="tds_applicable"
            value={formData.tds_applicable}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>

      <FormSection title="Legal & Clauses">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Confidentiality Required"
            name="confidentiality_required"
            value={formData.confidentiality_required}
            onChange={handleFieldChange}
          />
          <FormField
            label="IP Ownership"
            name="ip_ownership"
            value={formData.ip_ownership}
            onChange={handleFieldChange}
          />
          <FormField
            label="Non-Solicitation Period"
            name="non_solicitation_period"
            value={formData.non_solicitation_period}
            onChange={handleFieldChange}
          />
          <FormField
            label="Termination Notice (days)"
            name="termination_notice_days"
            value={formData.termination_notice_days}
            onChange={handleFieldChange}
            type="number"
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Termination for Cause Clause"
              name="termination_for_cause"
              value={formData.termination_for_cause}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
            />
          </Box>
          <FormField
            label="Governing Law (State)"
            name="governing_law_state"
            value={formData.governing_law_state}
            onChange={handleFieldChange}
          />
          <FormField
            label="Jurisdiction City"
            name="jurisdiction_city"
            value={formData.jurisdiction_city}
            onChange={handleFieldChange}
          />
          <FormField
            label="Dispute Resolution"
            name="dispute_resolution"
            value={formData.dispute_resolution}
            onChange={handleFieldChange}
          />
          <FormField
            label="Arbitration City"
            name="arbitration_city"
            value={formData.arbitration_city}
            onChange={handleFieldChange}
          />
        </Box>
      </FormSection>
    </ToolPageLayout>
  );
};

export default FreelancerContractGenerator;
