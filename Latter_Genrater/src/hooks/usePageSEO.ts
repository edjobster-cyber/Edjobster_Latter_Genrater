import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOMeta {
  title: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
}

// SEO data for all routes
const seoData: Record<string, SEOMeta> = {
  '/': {
    title: 'Edjobster Document Generator | Built for Every Team | Startup Friendly HR Toolkit',
    description: 'Build HR documents in minutes — offer letters, contracts, policies, onboarding plans, and more. Smart generators for letters, policies, agreements, and employer-branding assets.',
    keywords: 'Create HR documents online, Automated HR documentation, HR templates for startups, HR tools for agencies, HR software for enterprises, Build HR letters instantly, Generate HR policies online, Digital HR toolkit, HR workflow automation, HR compliance documents, HR software, HR automation tool, HR documentation platform, HR workflow tool, People operations tools, HR document generator, HR letter generator',
    ogType: 'website',
  },
  '/tools': {
    title: 'All HR Tools | Letter Generators, Policy Makers & More | Edjobster',
    description: 'Explore all Edjobster HR tools in one place. Offer letter generators, policy makers, contract builders, NDA creators, onboarding plans, and employer branding tools.',
    keywords: 'HR tools, letter generators, policy generators, contract builders, employer branding tools, HR document generators',
    ogType: 'website',
  },
  '/home': {
    title: 'HR Resources & Tools | Free Document Generators | Edjobster',
    description: 'Access free HR resources and document generators. Create professional HR documents, letters, policies, and contracts in minutes.',
    keywords: 'HR resources, free HR tools, document generators, HR templates free, HR letter templates, policy templates',
    ogType: 'website',
  },
  '/vault': {
    title: 'Documents Vault | Saved HR Documents & Templates | Edjobster',
    description: 'Access your saved HR documents, templates, and generated files in one secure location.',
    keywords: 'HR document vault, saved documents, document library, HR templates storage',
    ogType: 'website',
  },
  '/settings': {
    title: 'Tools Settings | Configure HR Document Generators | Edjobster',
    description: 'Configure default settings for all HR document generators. Set up company context, signatory details, branding preferences, and API integrations.',
    keywords: 'HR tool settings, document generator settings, company context setup, signatory configuration',
    ogType: 'website',
  },
  '/company': {
    title: 'Company Setup | Configure Your Organization | Edjobster',
    description: 'Set up your company profile for HR document generation. Add company details, logo, address, and contact information.',
    keywords: 'company setup, organization profile, company configuration, HR company settings',
    ogType: 'website',
  },
  '/signin': {
    title: 'Sign In | Access Your HR Document Toolkit | Edjobster',
    description: 'Sign in to your Edjobster account to access HR document generators, saved templates, and your document vault.',
    keywords: 'Edjobster login, HR tool login, document generator login',
    ogType: 'website',
  },
  '/tools/offer-letter': {
    title: 'Offer Letter Generator | Free AI-Assisted Tool | Edjobster',
    description: "EdJobsters' Instant Offer letter generator, Zero Complexity. HR paperwork without the paperwork. Create offer letters and more— accurate, consistent, and ready to share.",
    keywords: 'offer letter generator, What is offer letter, How to write offer letter, Free offer letter maker, offer letter template, free offer letter template, offer letter format, offer letter sample, job offer letter template',
    ogType: 'website',
  },
  '/tools/appointment-letter': {
    title: 'Appointment Letter Generator | Free AI-Assisted Tool | Edjobster',
    description: 'Instant Appointment Letter Maker | Free AI-Assisted Generator. Create professional appointment letters in minutes.',
    keywords: 'appointment letter generator, What is appointment letter, create appointment letter online, free appointment letter builder, how to write an appointment letter',
    ogType: 'website',
  },
  '/tools/confirmation-letter': {
    title: 'Confirmation Letter Generator | Free AI-Supported Builder | Edjobster',
    description: 'Create ready-to-share letters for employees completing their probation period in minutes with quiet AI guidance.',
    keywords: 'what is a confirmation letter, how to write a confirmation letter, confirmation letter examples, confirmation letter for probation period',
    ogType: 'website',
  },
  '/tools/increment-letter': {
    title: 'Salary Increment Letter Generator | Fast & Professional | Edjobster',
    description: 'Generate salary revision letters with updated compensation and effective dates. Give your team salary increment letters that feel clear, confident, and professionally crafted.',
    keywords: 'increment letter generator, salary increment letter generator, free increment letter maker, increment letter format, increment letter sample',
    ogType: 'website',
  },
  '/tools/experience-letter': {
    title: 'Experience Letter Generator | One Click Professional | Edjobster',
    description: 'Create experience certificates for departing employees with tenure details. Perfect for teams who want consistency.',
    keywords: 'experience letter generator, experience letter maker, experience letter template, free experience letter template, experience letter format',
    ogType: 'website',
  },
  '/tools/relieving-letter': {
    title: 'Relieving Letter Generator | Next-Gen AI Tool | Edjobster',
    description: 'Generate relieving letters confirming employment termination and clearances. AI enabled relieving letter builder for HR.',
    keywords: 'relieving letter format, relieving letter sample, relieving letter template, relieving letter for employees, relieving letter after resignation',
    ogType: 'website',
  },
  '/tools/leave-policy': {
    title: 'Leave Policy Generator | Free AI-Powered | Edjobster',
    description: 'Create clear, customizable leave policies in minutes with our free, AI-powered generator.',
    keywords: 'Leave policy generator, leave policy maker, leave policy template, free leave policy template, leave policy for employees',
    ogType: 'website',
  },
  '/tools/wfh-policy': {
    title: 'WFH & Hybrid Policy Generator | Instant AI-Assisted | Edjobster',
    description: 'Generate remote work and hybrid work policies with guidelines and expectations.',
    keywords: 'work from home policy, WFH policy, hybrid work policy, remote work policy, WFH policy template',
    ogType: 'website',
  },
  '/tools/freelancer-contract': {
    title: 'Freelancer Contract Generator | Instant AI-Assisted | Edjobster',
    description: 'Create freelancer contracts with project scope, payment terms, and deliverables.',
    keywords: 'freelancer contract, freelance contract template, freelance agreement, freelancer agreement',
    ogType: 'website',
  },
  '/tools/nda': {
    title: 'NDA Builder | Instant, Professional & AI-Assisted | Edjobster',
    description: 'Generate NDAs with confidentiality terms, duration, and legal provisions.',
    keywords: 'NDA, non-disclosure agreement, NDA template, NDA sample, confidentiality agreement',
    ogType: 'website',
  },
  '/tools/onboarding-plan': {
    title: '30-60-90 Onboarding Plan & Checklist | AI-Enabled | Edjobster',
    description: 'Create structured onboarding plans with milestones and task checklists.',
    keywords: '30-60-90 day plan, 30-60-90 onboarding plan, 30-60-90 day plan template, onboarding plan template',
    ogType: 'website',
  },
  '/tools/evp-builder': {
    title: 'EVP Builder | Employee Value Proposition Generator | Edjobster',
    description: 'Create an EVP that feels authentic, magnetic, and uniquely yours.',
    keywords: 'employee value proposition, EVP builder, EVP generator, employee value proposition template',
    ogType: 'website',
  },
  '/tools/branding-post': {
    title: 'Employer Branding Post Builder | Boost Company Reach | Edjobster',
    description: 'Create engaging social media content for employer branding and recruitment.',
    keywords: 'employer branding templates, employer branding post generator, employer branding content builder',
    ogType: 'website',
  },
};

// Get base URL
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return 'https://docs.edjobster.com';
};

// Update meta tags
const updateMetaTags = (meta: SEOMeta, pathname: string) => {
  if (typeof document === 'undefined') return;

  // Update title
  document.title = meta.title;

  // Update meta tags
  const metaSelectors: Record<string, string> = {
    'meta[name="title"]': meta.title,
    'meta[name="description"]': meta.description || '',
    'meta[name="keywords"]': meta.keywords || '',
    'meta[property="og:title"]': meta.title,
    'meta[property="og:description"]': meta.description || '',
    'meta[property="og:url"]': `${getBaseUrl()}${pathname}`,
    'meta[property="og:type"]': meta.ogType || 'website',
    'meta[name="twitter:title"]': meta.title,
    'meta[name="twitter:description"]': meta.description || '',
    'meta[name="twitter:url"]': `${getBaseUrl()}${pathname}`,
  };

  Object.entries(metaSelectors).forEach(([selector, content]) => {
    const element = document.querySelector(selector);
    if (element && content) {
      element.setAttribute('content', content);
    }
  });

  // Update canonical URL
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', `${getBaseUrl()}${pathname}`);
  }
};

// Hook to update SEO on route change
export const usePageSEO = (customMeta?: Partial<SEOMeta>) => {
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    // Find exact match or closest parent route
    const meta = seoData[pathname] || 
                 seoData[Object.keys(seoData).find(key => pathname.startsWith(key) && key !== '/') || '/'] ||
                 { title: 'Edjobster Document Generator', description: 'Create HR documents in minutes' };

    // Merge with custom meta if provided
    const finalMeta = { ...meta, ...customMeta };

    updateMetaTags(finalMeta, pathname);
  }, [pathname, customMeta]);
};

// Component for pages that need dynamic SEO (like tool detail pages)
export const DynamicSEO: React.FC<SEOMeta> = ({ title, description, keywords, ogType }) => {
  const location = useLocation();
  
  useEffect(() => {
    updateMetaTags({ title, description, keywords, ogType }, location.pathname);
  }, [title, description, keywords, ogType, location.pathname]);

  return null;
};

export default usePageSEO;
