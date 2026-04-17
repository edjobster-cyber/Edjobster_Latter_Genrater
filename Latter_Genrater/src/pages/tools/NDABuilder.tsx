import { generateDocument } from '@/lib/api';
import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, FormControlLabel, Switch } from '@mui/material';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import SignatorySection from '@/components/forms/SignatorySection';
import { ndaTemplate } from '@/data/templates';
import { defaultCompanyContext } from '@/data/companyContext';

const initialFormData = {
  // Company (Disclosing Party)
  company_name: defaultCompanyContext.companyName,
  company_address: defaultCompanyContext.companyAddress || '',
  company_representative: defaultCompanyContext.signatory.name + ', ' + defaultCompanyContext.signatory.title,

  // Counterparty (Receiving Party)
  counterparty_name: '',
  counterparty_type: 'Individual',
  counterparty_address: '',

  // Agreement Details
  effective_date: '',
  nda_type: 'Mutual',
  purpose_of_disclosure: '',
  confidentiality_term_months: '24',
  survival_months: '36',

  // Permitted Use & Security
  permitted_use: 'Evaluation of potential business relationship',
  permitted_recipients: 'Employees and advisors on a need-to-know basis',
  security_measures: 'Reasonable industry standard security measures',
  return_on_request: 'Within 7 business days of request',
  exclude_public_info: 'Yes',
  include_injunctive_relief: true,

  // Legal
  governing_law_state: 'Delhi',
  jurisdiction_city: 'Delhi',
  dispute_resolution: 'Amicable Discussion > Arbitration',
  arbitration_city: 'Delhi',

  // Signatory (for Disclosing Party)
  signatory: {
    name: defaultCompanyContext.signatory.name,
    title: defaultCompanyContext.signatory.title,
    email: defaultCompanyContext.signatory.email,
    phone: defaultCompanyContext.signatory.phone,
  },
};

const counterpartyTypeOptions = [
  { value: 'Individual', label: 'Individual' },
  { value: 'Company', label: 'Company' },
  { value: 'Latter/Firm', label: 'Firm' },
];

const ndaTypeOptions = [
  { value: 'One-way (Disclosing)', label: 'One-way (We disclose)' },
  { value: 'One-way (Receiving)', label: 'One-way (They disclose)' },
  { value: 'Mutual', label: 'Mutual (Both disclose)' },
];

const howToUse = [
  'Enter company and representative details.',
  'Fill in counterparty information and select entity type.',
  'Specify the purpose and type of the NDA.',
  'Set confidentiality terms and survival periods.',
  'Define permitted uses and security requirements.',
  'Click "Generate NDA" to create the document.',
];

const NDABuilder: React.FC = () => {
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
        return await generateDocument(`/letters/nda/${id}/`, formData, 'nda');
      } else {
        return await generateDocument('/letters/nda/', formData, 'nda');
      }
    } catch (error: any) {
      console.error('Error in handleGenerate:', error.message);
      throw error;
    }
  }, [formData, id]);

  return (
    <ToolPageLayout
      title="Non-Disclosure Agreement (NDA) Builder"
      description="Generate NDAs with confidentiality terms, duration, and legal provisions."
      howToUse={howToUse}
      formData={formData}
      onGenerate={handleGenerate}
      onClear={handleClear}
    >
      <FormSection title="Company (Disclosing Party)">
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

      <FormSection title="Counterparty (Receiving Party)">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Counterparty Full Name"
            name="counterparty_name"
            value={formData.counterparty_name}
            onChange={handleFieldChange}
            required
          />
          <FormField
            label="Counterparty Type"
            name="counterparty_type"
            value={formData.counterparty_type}
            onChange={handleFieldChange}
            type="select"
            options={counterpartyTypeOptions}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Counterparty Address"
              name="counterparty_address"
              value={formData.counterparty_address}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
              required
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Agreement Scope">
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
            label="NDA Type"
            name="nda_type"
            value={formData.nda_type}
            onChange={handleFieldChange}
            type="select"
            options={ndaTypeOptions}
          />
          <Box sx={{ gridColumn: { sm: 'span 2' } }}>
            <FormField
              label="Purpose of Disclosure"
              name="purpose_of_disclosure"
              value={formData.purpose_of_disclosure}
              onChange={handleFieldChange}
              type="textarea"
              rows={2}
              required
            />
          </Box>
          <FormField
            label="Confidentiality Term (months)"
            name="confidentiality_term_months"
            value={formData.confidentiality_term_months}
            onChange={handleFieldChange}
            type="number"
          />
          <FormField
            label="Survival After Termination (months)"
            name="survival_months"
            value={formData.survival_months}
            onChange={handleFieldChange}
            type="number"
          />
        </Box>
      </FormSection>

      <FormSection title="Information Control & Use">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <FormField
            label="Permitted Use of Information"
            name="permitted_use"
            value={formData.permitted_use}
            onChange={handleFieldChange}
          />
          <FormField
            label="Permitted Recipients"
            name="permitted_recipients"
            value={formData.permitted_recipients}
            onChange={handleFieldChange}
          />
          <FormField
            label="Security Measures Required"
            name="security_measures"
            value={formData.security_measures}
            onChange={handleFieldChange}
          />
          <FormField
            label="Return / Destroy on Request"
            name="return_on_request"
            value={formData.return_on_request}
            onChange={handleFieldChange}
          />
          <FormField
            label="Exclude Public Domain Info"
            name="exclude_public_info"
            value={formData.exclude_public_info}
            onChange={handleFieldChange}
          />
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.include_injunctive_relief}
                  onChange={handleToggleChange('include_injunctive_relief')}
                  color="primary"
                />
              }
              label="Include Injunctive Relief Clause"
            />
          </Box>
        </Box>
      </FormSection>

      <FormSection title="Legal & Jurisdiction">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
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

      <FormSection title="Signatory">
        <SignatorySection
          signatory={formData.signatory}
          onChange={handleSignatoryChange}
        />
      </FormSection>
    </ToolPageLayout>
  );
};

export default NDABuilder;
