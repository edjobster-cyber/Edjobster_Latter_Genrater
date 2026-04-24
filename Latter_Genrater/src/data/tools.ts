import {
  FileText,
  FileBadge,
  FileCheck,
  TrendingUp,
  Award,
  FileOutput,
  CalendarDays,
  Home,
  Handshake,
  ShieldCheck,
  Target,
  Gem,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory = 'Letters' | 'Policies' | 'Contracts' | 'Employer Branding';

export interface Tool {
  id: string;
  title: string;
  description: string;
  category: ToolCategory;
  route: string;
  plan: string;
}

export const tools: Tool[] = [
  {
    id: 'offer-letter',
    title: 'Offer Letter Generator',
    description: 'Create professional offer letters with compensation details, role information, and company branding.',
    category: 'Letters',
    route: '/tools/offer-letter',
    plan: 'Silver',
  },
  {
    id: 'appointment-letter',
    title: 'Appointment Letter Generator',
    description: 'Generate legally compliant appointment letters with all required clauses and terms.',
    category: 'Letters',
    route: '/tools/appointment-letter',
    plan: 'Silver',
  },
  {
    id: 'confirmation-letter',
    title: 'Confirmation Letter Generator',
    description: 'Create confirmation letters for employees completing their probation period.',
    category: 'Letters',
    route: '/tools/confirmation-letter',
    plan: 'Silver',
  },
  {
    id: 'increment-letter',
    title: 'Increment Letter Generator',
    description: 'Generate salary revision letters with updated compensation and effective dates.',
    category: 'Letters',
    route: '/tools/increment-letter',
    plan: 'Silver',
  },
  {
    id: 'experience-letter',
    title: 'Experience Letter Generator',
    description: 'Create experience certificates for departing employees with tenure details.',
    category: 'Letters',
    route: '/tools/experience-letter',
    plan: 'Silver',
  },
  {
    id: 'relieving-letter',
    title: 'Relieving Letter Generator',
    description: 'Generate relieving letters confirming employment termination and clearances.',
    category: 'Letters',
    route: '/tools/relieving-letter',
    plan: 'Silver',
  },
  {
    id: 'leave-policy',
    title: 'Leave Policy Generator',
    description: 'Create comprehensive leave policies with accrual rules and approval workflows.',
    category: 'Policies',
    route: '/tools/leave-policy',
    plan: 'Silver',
  },
  {
    id: 'wfh-policy',
    title: 'WFH / Hybrid Policy Generator',
    description: 'Generate remote work and hybrid work policies with guidelines and expectations.',
    category: 'Policies',
    route: '/tools/wfh-policy',
    plan: 'Silver',
  },
  {
    id: 'freelancer-contract',
    title: 'Freelancer Contract Generator',
    description: 'Create freelancer agreements with project scope, payment terms, and deliverables.',
    category: 'Contracts',
    route: '/tools/freelancer-contract',
    plan: 'Silver',
  },
  {
    id: 'nda',
    title: 'Non-Disclosure Agreement (NDA) Builder',
    description: 'Generate NDAs with confidentiality terms, duration, and legal provisions.',
    category: 'Contracts',
    route: '/tools/nda',
    plan: 'Silver',
  },
  {
    id: 'onboarding-plan',
    title: '30-60-90 Onboarding Plan + Checklist',
    description: 'Create structured onboarding plans with milestones and task checklists.',
    category: 'Employer Branding',
    route: '/tools/onboarding-plan',
    plan: 'Silver',
  },
  {
    id: 'evp-builder',
    title: 'EVP Builder',
    description: 'Build your Employee Value Proposition with key messaging and differentiators.',
    category: 'Employer Branding',
    route: '/tools/evp-builder',
    plan: 'Silver',
  },
  {
    id: 'branding-post',
    title: 'Employer Branding Post Builder',
    description: 'Create engaging social media content for employer branding and recruitment.',
    category: 'Employer Branding',
    route: '/tools/branding-post',
    plan: 'Silver',
  },
];

export const getCategoryColor = (category: ToolCategory): string => {
  const colors: Record<ToolCategory, string> = {
    Letters: '#3B82F6',
    Policies: '#8B5CF6',
    Contracts: '#F59E0B',
    'Employer Branding': '#10B981',
  };
  return colors[category];
};

export const getToolById = (id: string): Tool | undefined => {
  return tools.find((tool) => tool.id === id);
};

export interface ToolDetailType {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  tagline: string;
  heroHeading: string;
  heroSubheading: string;
  ctaText: string;
  ctaSubtext: string;
  benefits: string[];
  steps: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
}

export const toolDetails: ToolDetailType[] = [
  {
    slug: "offer-letter-generator",
    icon: FileText,
    title: "Offer Letter Generator",
    tagline: "Make unforgettable first impressions",
    description: "Create polished, professional offer letters that reflect your employer brand and seal the deal with top candidates.",
    heroHeading: "Create professional offer letters in minutes",
    heroSubheading: "No formatting stress. No missed details. Just clean, ready-to-send offer letters that make candidates say yes.",
    ctaText: "Generate Offer Letter",
    ctaSubtext: "Impress candidates from day one — start now.",
    benefits: [
      "Professionally formatted, ready-to-send letters",
      "Reflect your employer brand in every word",
      "Cover salary, benefits, and terms accurately",
      "Make winning first impressions on top talent",
    ],
    steps: [
      { title: "Enter candidate & role details", description: "Add name, designation, salary, joining date, and benefits." },
      { title: "Customize tone & terms", description: "Choose formal or friendly. Add custom clauses if needed." },
      { title: "Preview your letter", description: "See the polished output before sending." },
      { title: "Download & share", description: "Export as PDF or copy to clipboard — done in under 2 minutes." },
    ],
    faqs: [
      { q: "Is the offer letter legally compliant?", a: "Yes, our templates follow standard employment law guidelines. We recommend a final legal review for region-specific compliance." },
      { q: "Can I customize the letter?", a: "Absolutely. Every section is editable — tone, clauses, branding, and formatting." },
      { q: "Is this suitable for startups and SMEs?", a: "100%. Whether you're hiring your 1st or 100th employee, it works." },
      { q: "Can I download and edit later?", a: "Yes, export as PDF or editable document and revisit anytime." },
      { q: "How quickly can I create one?", a: "Under 2 minutes. Fill in details, preview, and you're done." },
    ],
  },
  {
    slug: "appointment-letter-generator",
    icon: FileBadge,
    title: "Appointment Letter Generator",
    tagline: "Structured hiring, done right",
    description: "Generate clear, compliant appointment letters that set expectations and formalize every new hire seamlessly.",
    heroHeading: "Formalize every hire with clarity and confidence",
    heroSubheading: "Stop cobbling together appointment letters from old templates. Generate structured, compliant letters in minutes.",
    ctaText: "Create Appointment Letter",
    ctaSubtext: "Bring clarity to every new hire — start now.",
    benefits: [
      "Ensure structured, compliant onboarding",
      "Set clear expectations from day one",
      "Cover roles, responsibilities, and terms",
      "Professional formatting every time",
    ],
    steps: [
      { title: "Add employee details", description: "Enter name, role, department, reporting structure, and start date." },
      { title: "Define terms & conditions", description: "Add probation period, notice period, compensation, and policies." },
      { title: "Preview & refine", description: "Review the formatted letter and make any adjustments." },
      { title: "Download & send", description: "Export as PDF and share with your new hire." },
    ],
    faqs: [
      { q: "How is this different from an offer letter?", a: "An appointment letter is the formal document issued after acceptance, detailing terms of employment." },
      { q: "Can I customize terms and clauses?", a: "Yes, every field — probation, notice, policies — is fully editable." },
      { q: "Is this suitable for startups and SMEs?", a: "Absolutely. Great for companies building structured hiring processes." },
      { q: "Is the letter legally compliant?", a: "Templates follow standard employment guidelines. We recommend legal review for specifics." },
      { q: "Can I download and edit later?", a: "Yes, save as PDF or editable format for future use." },
    ],
  },
  {
    slug: "confirmation-letter-generator",
    icon: FileCheck,
    title: "Confirmation Letter Generator",
    tagline: "Celebrate milestones, formally",
    description: "Generate confirmation letters that mark the transition from probation to permanent — clear, warm, and professional.",
    heroHeading: "Mark the milestone they've earned",
    heroSubheading: "A well-crafted confirmation letter shows employees they're valued. Generate one in minutes — no templates to wrestle with.",
    ctaText: "Generate Confirmation Letter",
    ctaSubtext: "Recognize commitment with the right words.",
    benefits: [
      "Celebrate the end of probation professionally",
      "Reinforce employee confidence and belonging",
      "Cover revised terms, if any, clearly",
      "Consistent quality across every confirmation",
    ],
    steps: [
      { title: "Enter employee details", description: "Name, role, probation start and end dates." },
      { title: "Add confirmation terms", description: "Include any revised salary, benefits, or role changes." },
      { title: "Preview the letter", description: "See the final output — warm, professional, and clear." },
      { title: "Download & share", description: "Export as PDF and hand it over." },
    ],
    faqs: [
      { q: "When should I send a confirmation letter?", a: "At the end of a successful probation period, formalizing permanent employment." },
      { q: "Can I add revised terms?", a: "Yes, you can include updated salary, designation, or benefits." },
      { q: "Is this suitable for startups and SMEs?", a: "Definitely. It adds professionalism to your HR process at any scale." },
      { q: "Can I download and edit later?", a: "Yes, download as PDF or editable format." },
    ],
  },
  {
    slug: "increment-letter-generator",
    icon: TrendingUp,
    title: "Increment Letter Generator",
    tagline: "Recognize growth, build loyalty",
    description: "Create increment letters that communicate raises with transparency, recognition, and motivation.",
    heroHeading: "Deliver good news the right way",
    heroSubheading: "An increment letter isn't just about numbers — it's about recognition. Generate letters that motivate and retain talent.",
    ctaText: "Create Increment Letter",
    ctaSubtext: "Show your team their growth matters.",
    benefits: [
      "Communicate raises clearly and professionally",
      "Reinforce recognition and employee motivation",
      "Maintain transparency in compensation changes",
      "Build trust and long-term loyalty",
    ],
    steps: [
      { title: "Enter employee & salary details", description: "Current CTC, revised CTC, effective date, and designation." },
      { title: "Add a personal touch", description: "Include performance highlights or a note of appreciation." },
      { title: "Preview the letter", description: "See the polished output before sharing." },
      { title: "Download & deliver", description: "Export and share — a moment they'll remember." },
    ],
    faqs: [
      { q: "Can I customize the tone?", a: "Yes — make it formal, warm, or celebratory to match your culture." },
      { q: "Does it handle percentage and flat increments?", a: "Yes, input either format and the letter adjusts accordingly." },
      { q: "Is this suitable for startups and SMEs?", a: "Perfect for any company that values transparent communication." },
      { q: "Can I download and edit later?", a: "Absolutely. Export as PDF or editable document." },
    ],
  },
  {
    slug: "experience-letter-generator",
    icon: Award,
    title: "Experience Letter Generator",
    tagline: "Professional exits, lasting impressions",
    description: "Generate experience letters that honor contributions and ensure smooth, professional employee exits.",
    heroHeading: "Send them off with the respect they deserve",
    heroSubheading: "A great experience letter reflects your company values. Generate professional, accurate letters in minutes.",
    ctaText: "Generate Experience Letter",
    ctaSubtext: "Close every chapter professionally.",
    benefits: [
      "Honor employee contributions formally",
      "Ensure accuracy in dates, roles, and responsibilities",
      "Maintain your employer brand during exits",
      "Save hours of manual drafting",
    ],
    steps: [
      { title: "Enter employment details", description: "Name, role, department, dates of joining and last working day." },
      { title: "Highlight contributions", description: "Add key achievements or responsibilities to personalize." },
      { title: "Preview & polish", description: "Review the letter for tone and accuracy." },
      { title: "Download & share", description: "Export as PDF — ready for the employee." },
    ],
    faqs: [
      { q: "Is this legally sufficient as proof of employment?", a: "Yes, experience letters are widely accepted as proof of employment history." },
      { q: "Can I customize it for different roles?", a: "Yes, tailor the content for any department or seniority level." },
      { q: "Is this suitable for startups and SMEs?", a: "Absolutely. Professional exits matter at every company size." },
      { q: "Can I download and edit later?", a: "Yes, save and edit anytime." },
    ],
  },
  {
    slug: "relieving-letter-generator",
    icon: FileOutput,
    title: "Relieving Letter Generator",
    tagline: "Smooth exits, clean closures",
    description: "Create relieving letters that formalize separations with clarity, professionalism, and goodwill.",
    heroHeading: "Close every exit with grace and clarity",
    heroSubheading: "A proper relieving letter protects both parties. Generate one in minutes — clear, professional, and complete.",
    ctaText: "Generate Relieving Letter",
    ctaSubtext: "Make every exit respectful and clear.",
    benefits: [
      "Formalize employee separations properly",
      "Protect both employer and employee interests",
      "Maintain goodwill and professional relationships",
      "Consistent format across all departures",
    ],
    steps: [
      { title: "Enter separation details", description: "Employee name, last working day, reason for separation." },
      { title: "Add clearance notes", description: "Include handover status, dues cleared, and any remarks." },
      { title: "Preview the letter", description: "Check every detail before finalizing." },
      { title: "Download & issue", description: "Export and formally hand it over." },
    ],
    faqs: [
      { q: "Is a relieving letter mandatory?", a: "In many regions, it's standard practice and often required for future employment." },
      { q: "Can I customize the format?", a: "Yes, adjust the content, tone, and clauses to fit your process." },
      { q: "Is this suitable for startups and SMEs?", a: "Yes, clean exits build your reputation as a fair employer." },
      { q: "Can I download and edit later?", a: "Yes, export in PDF or editable format." },
    ],
  },
  {
    slug: "leave-policy-generator",
    icon: CalendarDays,
    title: "Leave Policy Generator",
    tagline: "Fair leave policies, zero confusion",
    description: "Draft clear, fair leave policies aligned with local labor laws — so your team knows exactly where they stand.",
    heroHeading: "Build leave policies your team actually understands",
    heroSubheading: "No more ambiguity. Generate clear, compliant leave policies that scale with your team — in minutes.",
    ctaText: "Generate Leave Policy",
    ctaSubtext: "Clarity for your team, compliance for you.",
    benefits: [
      "Align with local labor law requirements",
      "Cover all leave types — sick, casual, earned, parental",
      "Reduce employee confusion and HR queries",
      "Scale from 10 to 10,000 employees",
    ],
    steps: [
      { title: "Select your region", description: "Choose country or state for labor law compliance." },
      { title: "Define leave types & quotas", description: "Configure sick, casual, earned, parental, and custom leaves." },
      { title: "Set rules & carry-forward", description: "Define accrual, lapsing, encashment, and approval flows." },
      { title: "Generate & implement", description: "Get a ready-to-use policy document." },
    ],
    faqs: [
      { q: "Is this compliant with local labor laws?", a: "Templates are designed around common regulations. Final compliance review is recommended." },
      { q: "Can I customize leave types?", a: "Yes, add, remove, or modify any leave category." },
      { q: "Is this suitable for startups and SMEs?", a: "Absolutely. Build professional leave policies from day one." },
      { q: "Can I download and edit later?", a: "Yes, export and update as your company evolves." },
    ],
  },
  {
    slug: "wfh-hybrid-policy-generator",
    icon: Home,
    title: "WFH / Hybrid Policy Generator",
    tagline: "Modern work, clear boundaries",
    description: "Create remote and hybrid work policies that balance flexibility, accountability, and fairness for every team.",
    heroHeading: "Set the rules for modern work — clearly",
    heroSubheading: "Remote and hybrid work need structure. Generate policies that keep teams productive, accountable, and happy.",
    ctaText: "Generate WFH Policy",
    ctaSubtext: "Define flexibility without losing clarity.",
    benefits: [
      "Balance flexibility with accountability",
      "Set clear expectations for remote teams",
      "Cover equipment, availability, and communication norms",
      "Scale across departments and locations",
    ],
    steps: [
      { title: "Choose work model", description: "Fully remote, hybrid, or flexible — pick your structure." },
      { title: "Define guidelines", description: "Set expectations for availability, equipment, and communication." },
      { title: "Add department-specific rules", description: "Customize for teams with different needs." },
      { title: "Generate & share", description: "Get a professional policy document ready to distribute." },
    ],
    faqs: [
      { q: "Can I create different policies for different teams?", a: "Yes, customize rules per department or role." },
      { q: "Does it cover equipment and expenses?", a: "Yes, include sections on home office setup, internet, and reimbursements." },
      { q: "Is this suitable for startups and SMEs?", a: "Perfect for growing teams building remote-first culture." },
      { q: "Can I download and edit later?", a: "Yes, export and update as your policies evolve." },
    ],
  },
  {
    slug: "freelancer-contract-generator",
    icon: Handshake,
    title: "Freelancer Contract Generator",
    tagline: "Protect projects, respect freelancers",
    description: "Generate clear freelancer agreements that cover scope, payment, IP, and timelines — protecting both sides.",
    heroHeading: "Freelancer contracts that protect everyone",
    heroSubheading: "Stop using informal agreements. Generate professional contracts that cover scope, payment, IP, and deadlines.",
    ctaText: "Create Freelancer Contract",
    ctaSubtext: "Professional contracts in under 3 minutes.",
    benefits: [
      "Cover scope, deliverables, and deadlines clearly",
      "Include payment terms and IP ownership clauses",
      "Protect both your company and the freelancer",
      "Reduce disputes with clear expectations upfront",
    ],
    steps: [
      { title: "Enter project details", description: "Scope of work, deliverables, timeline, and milestones." },
      { title: "Set payment terms", description: "Define rates, payment schedule, and invoicing rules." },
      { title: "Add IP & confidentiality clauses", description: "Cover intellectual property and non-disclosure terms." },
      { title: "Preview & finalize", description: "Review the contract and export for signing." },
    ],
    faqs: [
      { q: "Is this legally binding?", a: "It provides a strong foundation. We recommend legal review for high-value engagements." },
      { q: "Can I customize clauses?", a: "Yes, every section is editable to fit your specific arrangement." },
      { q: "Is this suitable for startups and SMEs?", a: "Ideal for companies working with freelancers and contractors." },
      { q: "Can I download and edit later?", a: "Yes, export as PDF or editable document." },
    ],
  },
  {
    slug: "nda-builder",
    icon: ShieldCheck,
    title: "Non-Disclosure Agreement (NDA) Builder",
    tagline: "Protect what matters most",
    description: "Build NDAs that safeguard your confidential information, trade secrets, and business relationships.",
    heroHeading: "Protect your ideas before sharing them",
    heroSubheading: "Whether it's a new hire, vendor, or partner — generate professional NDAs that keep your information safe.",
    ctaText: "Build Your NDA",
    ctaSubtext: "Trust starts with the right agreement.",
    benefits: [
      "Safeguard confidential business information",
      "Cover employees, vendors, and partners",
      "Define clear consequences for breaches",
      "Professional, legally informed templates",
    ],
    steps: [
      { title: "Select NDA type", description: "Unilateral, bilateral, or multilateral — pick what fits." },
      { title: "Define confidential information", description: "Specify what's covered — trade secrets, data, strategies." },
      { title: "Set terms & duration", description: "Define the period and obligations after termination." },
      { title: "Generate & sign", description: "Export a professional NDA ready for signatures." },
    ],
    faqs: [
      { q: "Is this NDA legally enforceable?", a: "Our templates follow standard legal structures. For high-stakes situations, legal review is recommended." },
      { q: "Can I use it for vendors and partners?", a: "Yes, NDAs can be generated for any relationship type." },
      { q: "Is this suitable for startups and SMEs?", a: "Essential for any company sharing confidential information." },
      { q: "Can I download and edit later?", a: "Yes, fully exportable and editable." },
    ],
  },
  {
    slug: "onboarding-plan-30-60-90",
    icon: Target,
    title: "30-60-90 Onboarding Plan + Checklist",
    tagline: "Structured growth from day one",
    description: "Build comprehensive onboarding plans that help new hires ramp up faster, stay engaged, and hit milestones early.",
    heroHeading: "Turn new hires into high performers — faster",
    heroSubheading: "A structured onboarding plan is the difference between a confused new hire and a confident contributor. Build yours in minutes.",
    ctaText: "Create Onboarding Plan",
    ctaSubtext: "Set every new hire up for success.",
    benefits: [
      "Reduce time-to-productivity for new hires",
      "Set clear 30, 60, and 90-day milestones",
      "Include checklists for managers and employees",
      "Improve retention through structured support",
    ],
    steps: [
      { title: "Define the role", description: "Enter job title, department, and key responsibilities." },
      { title: "Set milestones", description: "Define what success looks like at 30, 60, and 90 days." },
      { title: "Add checklist items", description: "Include tasks, training, introductions, and goals." },
      { title: "Generate & assign", description: "Export the plan and share with the new hire and their manager." },
    ],
    faqs: [
      { q: "Can I customize milestones for different roles?", a: "Yes, every milestone and checklist item is fully editable." },
      { q: "Does it include manager checklists too?", a: "Yes, plans include responsibilities for both the hire and their manager." },
      { q: "Is this suitable for startups and SMEs?", a: "Perfect for companies building or improving their onboarding process." },
      { q: "Can I download and edit later?", a: "Yes, export and iterate as your onboarding evolves." },
    ],
  },
  {
    slug: "evp-builders",
    icon: Gem,
    title: "EVP Builder",
    tagline: "Define why talent should choose you",
    description: "Craft a compelling Employee Value Proposition that attracts top talent and defines your unique identity as an employer.",
    heroHeading: "Define what makes your company irresistible to talent",
    heroSubheading: "Your EVP is your promise to employees. Build one that's authentic, compelling, and impossible to ignore.",
    ctaText: "Build Your EVP",
    ctaSubtext: "Attract the right people with the right message.",
    benefits: [
      "Articulate your unique employer identity",
      "Attract talent that aligns with your values",
      "Differentiate from competitors in hiring",
      "Build a foundation for employer branding",
    ],
    steps: [
      { title: "Define your culture", description: "Answer questions about values, perks, growth, and work-life balance." },
      { title: "Identify your differentiators", description: "What makes you unique — benefits, mission, team, flexibility?" },
      { title: "Generate your EVP", description: "Get a structured EVP statement and supporting messaging." },
      { title: "Refine & deploy", description: "Edit the output and use it across careers pages and job posts." },
    ],
    faqs: [
      { q: "What is an EVP?", a: "An Employee Value Proposition is the unique set of benefits and values you offer employees in return for their skills and experience." },
      { q: "Do I need an EVP if I'm a small company?", a: "Absolutely. An EVP helps you attract the right talent, regardless of company size." },
      { q: "Can I customize the output?", a: "Yes, everything is editable to match your authentic voice." },
      { q: "How do I use my EVP?", a: "Use it on your careers page, job descriptions, social media, and recruitment materials." },
    ],
  },
  {
    slug: "employer-branding-post-builder",
    icon: Megaphone,
    title: "Employer Branding Post Builder",
    tagline: "Tell your story, attract your people",
    description: "Create scroll-stopping employer branding posts for LinkedIn and social media that showcase your culture and attract talent.",
    heroHeading: "Turn your culture into content that attracts talent",
    heroSubheading: "Great companies have great stories. Build employer branding posts that make candidates want to work with you.",
    ctaText: "Create Branding Post",
    ctaSubtext: "Your next great hire starts with a great post.",
    benefits: [
      "Showcase your company culture authentically",
      "Create LinkedIn-ready posts in seconds",
      "Attract passive candidates with storytelling",
      "Build a consistent employer brand presence",
    ],
    steps: [
      { title: "Choose a theme", description: "Team spotlight, culture highlight, milestone, or open role." },
      { title: "Add your story", description: "Share the moment, achievement, or message you want to highlight." },
      { title: "Select tone & platform", description: "LinkedIn, Twitter, or internal — choose format and voice." },
      { title: "Generate & post", description: "Get a polished post ready to copy and share." },
    ],
    faqs: [
      { q: "What kind of posts can I create?", a: "Team spotlights, culture stories, hiring announcements, milestones, and more." },
      { q: "Is this only for LinkedIn?", a: "No, generate posts for any platform — LinkedIn, Twitter, Instagram, or internal channels." },
      { q: "Can I customize the tone?", a: "Yes, choose professional, casual, celebratory, or your brand voice." },
      { q: "Is this suitable for startups and SMEs?", a: "Especially. Employer branding is how small teams compete with big names for talent." },
    ],
  },
];

export const getToolBySlug = (slug: string) => toolDetails.find((t) => t.slug === slug);

export const getRelatedTools = (currentSlug: string, count = 3) =>
  toolDetails.filter((t) => t.slug !== currentSlug).slice(0, count);

