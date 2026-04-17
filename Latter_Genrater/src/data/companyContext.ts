export interface CompanyContext {
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;
  companyWebsite: string;
  industry: string;
  companySize: string;
  logoUrl: string;
  signatory: {
    name: string;
    title: string;
    email: string;
    phone: string;
  };
  // Additional company details
  registrationNumber: string;
  gstNumber: string;
  tagline: string;
  foundedYear: string;
  legalEntityType: string;
  // Header settings
  headerSettings: {
    showLogo: boolean;
    showCompanyName: boolean;
    showReleaseDate: boolean;
    headerTagline: string;
    headerBgColor: string;
  };
  // Footer settings
  footerSettings: {
    showAddress: boolean;
    showContactDetails: boolean;
    customFooterText: string;
    footerBgColor: string;
  };
}

export const defaultCompanyContext: CompanyContext = {
  companyName: '',
  companyAddress: '',
  companyEmail: '',
  companyPhone: '',
  companyWebsite: '',
  industry: '',
  companySize: '',
  logoUrl: '',
  signatory: {
    name: '',
    title: '',
    email: '',
    phone: '',
  },
  // Additional company details defaults
  registrationNumber: '',
  gstNumber: '',
  tagline: '',
  foundedYear: '',
  legalEntityType: '',
  // Header settings defaults
  headerSettings: {
    showLogo: true,
    showCompanyName: true,
    showReleaseDate: true,
    headerTagline: '',
    headerBgColor: '#FFFFFF',
  },
  // Footer settings defaults
  footerSettings: {
    showAddress: true,
    showContactDetails: true,
    customFooterText: '',
    footerBgColor: '#F5F5F5',
  },
};
