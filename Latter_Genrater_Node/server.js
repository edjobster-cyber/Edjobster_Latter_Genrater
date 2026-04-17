import 'dotenv/config';
import express from 'express';
import fs from "fs";
import http from "http";
import https from "https";
import path from 'path';

const app = express();
const PORT = 3007;
console.log(`Starting server on port ${PORT}...`);
console.log(`NODE_ENV: ${process.env.NODE_ENV || 'development'}`);

// Content Security Policy - allows Cloudflare Insights and required resources
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com https://checkout.razorpay.com; " +
    "script-src-elem 'self' https://static.cloudflareinsights.com https://checkout.razorpay.com; " +
    "style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data: https:; " +
    "font-src 'self'; " +
    "connect-src 'self' https://api.edjobster.com http://127.0.0.1:8000 https://api.razorpay.com https://lumberjack.razorpay.com https://checkout.razorpay.com; " +
    "frame-src 'self' https://checkout.razorpay.com https://api.razorpay.com;"
  );
  next();
});

// Base URLs
const BASE_URL = process.env.BASE_URL || 'https://ai.edjobster.com';
const DEFAULT_IMAGE = process.env.DEFAULT_IMAGE || `${BASE_URL}/images/AIDocsHR-1.png`;

// Tool details data for SEO
const toolDetails = {
  'offer-letter': {
    title: 'Offer Letter Generator | Free AI-Assisted Tool | Edjobster',
    description: "EdJobsters' Instant Offer letter generator, Zero Complexity. HR paperwork without the paperwork. Create offer letters and more— accurate, consistent, and ready to share. Generate instant offer letters with Edjobster HR tool.",
    keywords: 'offer letter generator, What is offer letter, How to write offer letter, Free offer letter maker, offer letter template, free offer letter template, offer letter format, offer letter sample, job offer letter template, offer letter for employees, offer letter for freshers, offer letter for new joiners, offer letter for startups, offer letter for small business',
    ogType: 'website',
    image: BASE_URL + '/images/offer-letter.png'
  },
  'appointment-letter': {
    title: 'Appointment Letter Generator | Free AI-Assisted Tool | Edjobster',
    description: 'Instant Appointment Letter Maker | Free AI-Assisted Generator. Create professional appointment letters in minutes with our free, AI-assisted generator. Fast, simple, and built for modern teams. Generate legally compliant appointment letters with all required clauses and terms.',
    keywords: 'appointment letter generator, What is appointment letter, create appointment letter online, free appointment letter builder, how to write an appointment letter, simple appointment letter format, appointment letter for HR managers, appointment letter for remote employees, appointment letter for hybrid teams, appointment letter for contract employees, appointment letter for part-time staff, appointment letter for interns, appointment letter guidelines, appointment letter maker, appointment letter template, free appointment letter template, appointment letter format, appointment letter sample, appointment letter for employees, appointment letter for new joiners, appointment letter for freshers, appointment letter for startups, appointment letter for small business',
    ogType: 'website',
    image: BASE_URL + '/images/Appointment-letter.png'
  },
  'confirmation-letter': {
    title: 'Confirmation Letter Generator | Free AI-Supported Builder | Edjobster',
    description: 'Confirmation Letter Generator Free AI-Supported Builder | Edjobster HR tool. Create ready-to-share letters for employees completing their probation period in minutes with quiet AI guidance. Make employee confirmations smooth, consistent, and stress-free. Built for HR teams who want accuracy without complexity.',
    keywords: 'what is a confirmation letter, how to write a confirmation letter, what to include in a confirmation letter, confirmation letter examples, confirmation letter for probation period, confirmation letter vs appointment letter, generate confirmation letter, how to write confirmation letter, free confirmation letter, instant confirmation letter generator, free AI confirmation letter generator, automated confirmation letter tool, confirmation letter builder online, confirmation letter creator',
    ogType: 'website',
    image: BASE_URL + '/images/Confirmation%20letter.png'
  },
  'increment-letter': {
    title: 'Salary Increment Letter Generator | Fast & Professional | Edjobster',
    description: 'Salary Increment Letter Generator Fast & Professional | AI enabled. Generate salary revision letters with updated compensation and effective dates. Give your team salary increment letters that feel clear, confident, and professionally crafted. Gen AI Increment Letter Builder Clean, Simple for smarter HR teams.',
    keywords: 'increment letter generator, salary increment letter generator, free increment letter maker, free increment letter template, increment letter format, increment letter sample, salary increment letter format, salary revision letter template, increment letter for employees, increment letter for staff, increment letter for freshers, how to write increment letter',
    ogType: 'website',
    image: BASE_URL + '/images/Increment%20letter.png'
  },
  'experience-letter': {
    title: 'Experience Letter Generator | One Click Professional | Edjobster',
    description: 'One Click Professional experience letter generator for modern HR. Create experience certificates for departing employees with tenure details. Perfect for teams who want consistency without spending hours formatting.',
    keywords: 'experience letter generator, experience letter maker, experience letter template, free experience letter template, experience letter format, experience letter sample, employee experience letter, work experience letter template, experience certificate format, experience letter for employees, experience letter for freshers, experience letter for resignation',
    ogType: 'website',
    image: BASE_URL + '/images/Experience%20Letter.png'
  },
  'relieving-letter': {
    title: 'Relieving Letter Generator | Next-Gen AI Tool | Edjobster',
    description: 'Next-Gen Relieving Letter Tool Fast, Clear, AI-Smart. Generate relieving letters confirming employment termination and clearances. AI enabled relieving letter builder for HR. Make every exit feel professional. Our AI-assisted builder keeps things crisp, calm, and beautifully worded.',
    keywords: 'relieving letter format, relieving letter sample, relieving letter template, relieving letter for employees, relieving letter after resignation, relieving letter request, relieving letter email, relieving letter PDF, relieving letter word format, how to write relieving letter, free relieving letter generator, what is relieving letter',
    ogType: 'website',
    image: BASE_URL + '/images/Relieving%20letter.png'
  },
  'leave-policy': {
    title: 'Leave Policy Generator | Free AI-Powered | Edjobster',
    description: 'Build Documents in minutes | Free policy generator | Made for growing teams and modern HR. Create HR letters, policies, and more. Offer letters to NDAs — everything built in one simple workspace. Free Leave Policy Generator | Build Policies in Minutes | Gen- AI-Powered. Create clear, customizable leave policies in minutes with our free, AI-powered generator.',
    keywords: 'Leave policy generator, leave policy maker, leave policy template, free leave policy template, leave policy for employees, company leave policy, leave policy format, leave policy sample, leave policy for startups, leave policy for small business, how to write leave policy, leave policy for HR, what is leave policy',
    ogType: 'website',
    image: BASE_URL + '/images/Leave%20policies%20.png'
  },
  'wfh-policy': {
    title: 'WFH & Hybrid Policy Generator | Instant AI-Assisted | Edjobster',
    description: 'WFH & Hybrid Policy Maker Instant AI-Assisted Generator. Build clear, customizable policies. Generate remote work and hybrid work policies with guidelines and expectations.',
    keywords: 'work from home policy, WFH policy, hybrid work policy, remote work policy, WFH policy template, hybrid work policy template, remote work guidelines, hybrid work guidelines, how to write best work from home policy, how to write WFH policy',
    ogType: 'website',
    image: BASE_URL + '/images/WFH%20&%20Hybrid%20Policies.png'
  },
  'freelancer-contract': {
    title: 'Freelancer Contract Generator | Instant AI-Assisted | Edjobster',
    description: 'Freelancer Contract Maker Instant & AI-Assisted Tool. Create freelancer contracts that feel sharp, fair, and professionally structured with project scope, payment terms, and deliverables. Perfect for teams and creators who want clarity without the legal headache.',
    keywords: 'freelancer contract, freelance contract template, freelance agreement, freelancer agreement, freelance contract generator, freelance contract maker, freelance contract sample, freelancer agreement template, how to create a freelance contract, what to include in a freelancer contract, best freelance contract templates, freelance contract for new clients, how to protect yourself as a freelancer, freelance contract terms explained, how to write freelance contract',
    ogType: 'website',
    image: BASE_URL + '/images/Freelance%20Contracts%20.png'
  },
  'nda': {
    title: 'NDA Builder | Instant, Professional & AI-Assisted | Edjobster',
    description: 'NDA Builder Instant, Professional & AI-Assisted. Generate NDAs with confidentiality terms, duration, and legal provisions. Create professional non-disclosure agreements in minutes.',
    keywords: 'NDA, non-disclosure agreement, NDA template, NDA sample, confidentiality agreement, non-disclosure agreement template, NDA format, NDA for employees, NDA for freelancers, How to write an NDA for employees, NDA builder, NDA generator, NDA maker online, AI NDA generator, confidentiality agreement builder, NDA creator tool, instant NDA generator, how to create an NDA, what to include in an NDA, NDA examples for business, NDA for protecting ideas, best NDA templates, NDA vs confidentiality agreement',
    ogType: 'website',
    image: BASE_URL + '/images/NDA%20generate.png'
  },
  'onboarding-plan': {
    title: '30-60-90 Onboarding Plan & Checklist | AI-Enabled | Edjobster',
    description: 'Onboarding Plan & Checklist Maker 30-60-90 AI-Enabled Tool. Create structured onboarding plans with milestones and task checklists. Build comprehensive onboarding plans that help new hires ramp up faster, stay engaged, and hit milestones early.',
    keywords: '30-60-90 day plan, 30-60-90 onboarding plan, 30-60-90 day plan template, onboarding plan template, new hire onboarding plan, 30-60-90 day checklist, onboarding checklist, employee onboarding plan, how to write 30-60-90, what is 30-60-90 plan',
    ogType: 'website',
    image: BASE_URL + '/images/30-60-90%20Onboarding%20Plans.png'
  },
  'evp-builder': {
    title: 'EVP Builder | Employee Value Proposition Generator | Edjobster',
    description: 'Employee Value Proposition Generator Fast, Strategic & AI-Assisted. Create an EVP that feels authentic, magnetic, and uniquely yours. Perfect for teams shaping culture, employer brand, and talent experience. EVP Builder Craft a Clear, Modern Employee Value Proposition.',
    keywords: 'employee value proposition, EVP builder, EVP generator, employee value proposition template, EVP examples, EVP framework, EVP strategy, employer value proposition, create EVP online, EVP for employer branding, How to write EVP, What is EVP',
    ogType: 'website',
    image: BASE_URL + '/images/EVP%20Builder.png'
  },
  'branding-post': {
    title: 'Employer Branding Post Builder | Boost Company Reach | Edjobster',
    description: 'Boost your companys reach with our employer branding post Builder. Create engaging social media content for employer branding and recruitment. Create Company Culture Highlight and more for social media. Generate and post from one place.',
    keywords: 'employer branding templates, employer branding post generator, employer branding content builder, employer branding toolkit, employer branding examples for social media, how to write employer branding post, how to create social media marketing plan, how to create a perfect branding plan for socials, how to write branding posts',
    ogType: 'website',
    image: BASE_URL + '/images/Employer%20branding%20post.png'
  }
};

// Tool slugs for detail pages
const toolSlugs = {
  'offer-letter-generator': toolDetails['offer-letter'],
  'appointment-letter-generator': toolDetails['appointment-letter'],
  'confirmation-letter-generator': toolDetails['confirmation-letter'],
  'increment-letter-generator': toolDetails['increment-letter'],
  'experience-letter-generator': toolDetails['experience-letter'],
  'relieving-letter-generator': toolDetails['relieving-letter'],
  'leave-policy-generator': toolDetails['leave-policy'],
  'wfh-hybrid-policy-generator': toolDetails['wfh-policy'],
  'freelancer-contract-generator': toolDetails['freelancer-contract'],
  'nda-builder': toolDetails['nda'],
  'onboarding-plan-30-60-90': toolDetails['onboarding-plan'],
  'evp-builder': toolDetails['evp-builder'],
  'employer-branding-post-builder': toolDetails['branding-post']
};

// Helper function to generate social sharing data
function getSocialSharingData(req, title, description, keywords, customImage = null) {
  const protocol = req.protocol || 'https';
  const host = req.get('host') || 'ai.edjobster.com';
  const fullUrl = `${protocol}://${host}${req.originalUrl}`;
  const imageUrl = customImage || DEFAULT_IMAGE;

  return {
    title: title,
    description: description,
    keywords: keywords,
    url: fullUrl,
    image: imageUrl,
    timestamp: new Date().toISOString()
  };
}

// Redirect www to non-www
app.use((req, res, next) => {
  if (req.headers.host && req.headers.host.startsWith('www.')) {
    const newHost = req.headers.host.slice(4);
    return res.redirect(301, `${req.protocol}://${newHost}${req.originalUrl}`);
  }
  next();
});

function renderPage(req, meta = {}) {
  let html = fs.readFileSync(indexPath, "utf8");
  const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;

  const metaData = {
    title: meta.title || "Edjobster Document Generator - HR Toolkit",
    description: meta.description || "Create HR documents in minutes — offer letters, contracts, policies, onboarding plans, and more.",
    keywords: meta.keywords || "HR documents, offer letter generator, HR templates, Edjobster",
    image: meta.image || DEFAULT_IMAGE,
    url: meta.url || fullUrl,
    ogType: meta.ogType || "website",
    twitterCard: meta.twitterCard || "summary_large_image",
    timestamp: meta.timestamp || new Date().toISOString(),
    siteName: meta.siteName || "Edjobster",
    twitterSite: meta.twitterSite || "@edjobster",
    twitterCreator: meta.twitterCreator || "@edjobster",
  };

  return html
    .replaceAll("__META_TITLE__", metaData.title)
    .replaceAll("__META_DESCRIPTION__", metaData.description)
    .replaceAll("__META_KEYWORDS__", metaData.keywords)
    .replaceAll("__META_IMAGE__", metaData.image)
    .replaceAll("__META_URL__", metaData.url)
    .replaceAll("__META_OG_TYPE__", metaData.ogType)
    .replaceAll("__META_TWITTER_CARD__", metaData.twitterCard)
    .replaceAll("__META_TIMESTAMP__", metaData.timestamp)
    .replaceAll("__META_SITE_NAME__", metaData.siteName)
    .replaceAll("__META_TWITTER_SITE__", metaData.twitterSite)
    .replaceAll("__META_TWITTER_CREATOR__", metaData.twitterCreator);
}

// const frontendDistPath = path.join(process.cwd(), "../Latter_Genrater/dist");
// const indexPath = path.join(frontendDistPath, "index.html");
const frontendDistPath = path.join(process.cwd(), "dist");
const indexPath = path.join(frontendDistPath, "index.html");
// ==================== STATIC FILES (MUST BE FIRST) ====================

// Serve images folder
app.use('/images', express.static(path.join(process.cwd(), 'images'), {
  maxAge: '7d',
  etag: true,
  lastModified: true
}));

// Serve static files from dist directory BEFORE route handlers
// BUT exclude HTML files so they go through route handlers for SEO processing
app.use(express.static(frontendDistPath, {
  maxAge: '1d',
  etag: true,
  lastModified: true,
  index: false, // Don't serve index.html automatically
  setHeaders: (res, path) => {
    // Don't cache HTML files
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// ==================== MAIN PAGES ====================

// Homepage - Index
app.get("/", (req, res) => {
  const meta = {
    title: "Edjobster Document Generator | Built for Every Team | Startup Friendly HR Toolkit",
    description: "Build HR documents in minutes — offer letters, contracts, policies, onboarding plans, and more. Smart generators for letters, policies, agreements, and employer-branding assets. Your toolkit for fast HR documentation.",
    keywords: "Create HR documents online, Automated HR documentation, HR templates for startups, HR tools for agencies, HR software for enterprises, Build HR letters instantly, Generate HR policies online, Digital HR toolkit, HR workflow automation, HR compliance documents, HR software, HR automation tool, HR documentation platform, HR workflow tool, People operations tools, HR document generator, HR letter generator",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.send(renderPage(req, meta));
});

// Tools Listing Page
app.get("/tools", (req, res) => {
  const meta = {
    title: "All HR Tools | Letter Generators, Policy Makers & More | Edjobster",
    description: "Explore all Edjobster HR tools in one place. Offer letter generators, policy makers, contract builders, NDA creators, onboarding plans, and employer branding tools. Built for startups, agencies, and enterprises.",
    keywords: "HR tools, letter generators, policy generators, contract builders, employer branding tools, HR document generators, offer letter maker, appointment letter tool, confirmation letter creator, increment letter builder, experience letter generator, relieving letter maker, leave policy creator, WFH policy generator, freelancer contract builder, NDA builder, onboarding plan maker, EVP builder, branding post creator",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.send(renderPage(req, meta));
});

// Home / Resources Tools Page
app.get("/home", (req, res) => {
  const meta = {
    title: "HR Resources & Tools | Free Document Generators | Edjobster",
    description: "Access free HR resources and document generators. Create professional HR documents, letters, policies, and contracts in minutes with AI-assisted tools designed for modern HR teams.",
    keywords: "HR resources, free HR tools, document generators, HR templates free, HR letter templates, policy templates, contract templates, HR forms, HR documents free, HR toolkit free, startup HR resources, small business HR tools",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.send(renderPage(req, meta));
});

// Documents Vault Page
app.get("/vault", (req, res) => {
  const meta = {
    title: "Documents Vault | Saved HR Documents & Templates | Edjobster",
    description: "Access your saved HR documents, templates, and generated files in one secure location. Manage your document library with Edjobster's Documents Vault.",
    keywords: "HR document vault, saved documents, document library, HR templates storage, document management, HR file organizer, saved letters, document archive",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.send(renderPage(req, meta));
});

// Tools Settings Page
app.get("/settings", (req, res) => {
  const meta = {
    title: "Tools Settings | Configure HR Document Generators | Edjobster",
    description: "Configure default settings for all HR document generators. Set up company context, signatory details, branding preferences, and API integrations.",
    keywords: "HR tool settings, document generator settings, company context setup, signatory configuration, HR branding settings, API integration settings, tool preferences",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.send(renderPage(req, meta));
});

// Company Setup Page
app.get("/company", (req, res) => {
  const meta = {
    title: "Company Setup | Configure Your Organization | Edjobster",
    description: "Set up your company profile for HR document generation. Add company details, logo, address, and contact information for seamless document creation.",
    keywords: "company setup, organization profile, company configuration, HR company settings, business profile setup, company details form, organization settings",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.send(renderPage(req, meta));
});

// Sign In Page
app.get("/signin", (req, res) => {
  const meta = {
    title: "Sign In | Access Your HR Document Toolkit | Edjobster",
    description: "Sign in to your Edjobster account to access HR document generators, saved templates, and your document vault. Create professional HR documents faster.",
    keywords: "Edjobster login, HR tool login, document generator login, sign in HR tools, access HR toolkit",
    image: BASE_URL + '/images/Sign%20in%20page.png',
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.send(renderPage(req, meta));
});

// Sign Up Page
app.get("/signup", (req, res) => {
  const meta = {
    title: "Sign Up | Create Your Edjobster Account | Edjobster",
    description: "Create your Edjobster account to start generating professional HR documents. Access offer letters, policies, contracts, and more with our AI-assisted tools.",
    keywords: "Edjobster signup, HR tool signup, create account, register Edjobster, HR document generator signup",
    image: BASE_URL + '/images/Sign%20up%20page.png',
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  };
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.send(renderPage(req, meta));
});

// ==================== TOOL GENERATOR PAGES ====================

// Offer Letter Generator
app.get("/tools/offer-letter", (req, res) => {
  res.send(renderPage(req, toolDetails['offer-letter']));
});

app.get("/tools/offer-letter/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['offer-letter']));
});

// Appointment Letter Generator
app.get("/tools/appointment-letter", (req, res) => {
  res.send(renderPage(req, toolDetails['appointment-letter']));
});

app.get("/tools/appointment-letter/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['appointment-letter']));
});

// Confirmation Letter Generator
app.get("/tools/confirmation-letter", (req, res) => {
  res.send(renderPage(req, toolDetails['confirmation-letter']));
});

app.get("/tools/confirmation-letter/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['confirmation-letter']));
});

// Increment Letter Generator
app.get("/tools/increment-letter", (req, res) => {
  res.send(renderPage(req, toolDetails['increment-letter']));
});

app.get("/tools/increment-letter/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['increment-letter']));
});

// Experience Letter Generator
app.get("/tools/experience-letter", (req, res) => {
  res.send(renderPage(req, toolDetails['experience-letter']));
});

app.get("/tools/experience-letter/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['experience-letter']));
});

// Relieving Letter Generator
app.get("/tools/relieving-letter", (req, res) => {
  res.send(renderPage(req, toolDetails['relieving-letter']));
});

app.get("/tools/relieving-letter/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['relieving-letter']));
});

// Leave Policy Generator
app.get("/tools/leave-policy", (req, res) => {
  res.send(renderPage(req, toolDetails['leave-policy']));
});

app.get("/tools/leave-policy/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['leave-policy']));
});

// WFH/Hybrid Policy Generator
app.get("/tools/wfh-policy", (req, res) => {
  res.send(renderPage(req, toolDetails['wfh-policy']));
});

app.get("/tools/wfh-policy/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['wfh-policy']));
});

// Freelancer Contract Generator
app.get("/tools/freelancer-contract", (req, res) => {
  res.send(renderPage(req, toolDetails['freelancer-contract']));
});

app.get("/tools/freelancer-contract/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['freelancer-contract']));
});

// NDA Builder
app.get("/tools/nda", (req, res) => {
  res.send(renderPage(req, toolDetails['nda']));
});

app.get("/tools/nda/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['nda']));
});

// Onboarding Plan Generator
app.get("/tools/onboarding-plan", (req, res) => {
  res.send(renderPage(req, toolDetails['onboarding-plan']));
});

app.get("/tools/onboarding-plan/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['onboarding-plan']));
});

// EVP Builder
app.get("/tools/evp-builder", (req, res) => {
  res.send(renderPage(req, toolDetails['evp-builder']));
});

app.get("/tools/evp-builder/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['evp-builder']));
});

// Branding Post Builder
app.get("/tools/branding-post", (req, res) => {
  res.send(renderPage(req, toolDetails['branding-post']));
});

app.get("/tools/branding-post/:id", (req, res) => {
  res.send(renderPage(req, toolDetails['branding-post']));
});

// ==================== TOOL DETAIL PAGES (SLUGS) ====================

app.get("/tools/:slug", (req, res) => {
  const slug = req.params.slug;
  const toolData = toolSlugs[slug];
  
  if (toolData) {
    res.send(renderPage(req, toolData));
  } else {
    // Fallback for unknown slugs
    res.send(renderPage(req, {
      title: "HR Tool | Edjobster Document Generator",
      description: "Create professional HR documents with Edjobster's AI-assisted tools.",
      keywords: "HR tools, document generator, Edjobster",
      image: DEFAULT_IMAGE,
      ogType: "website",
      twitterCard: "summary_large_image",
      siteName: "Edjobster",
      twitterSite: "@edjobster",
      twitterCreator: "@edjobster"
    }));
  }
});

// ==================== NOT FOUND PAGE ====================

app.get("*", (req, res) => {
  res.status(404).send(renderPage(req, {
    title: "Page Not Found | Edjobster Document Generator",
    description: "The page you're looking for doesn't exist. Explore our HR document generators and tools.",
    keywords: "404, page not found, Edjobster, HR tools",
    image: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    siteName: "Edjobster",
    twitterSite: "@edjobster",
    twitterCreator: "@edjobster"
  }));
});

// Health check endpoint (must be before catch-all)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// ==================== SERVER ====================

var options = {};
var server = "";

if (process.env.NODE_ENV == "local") {
  console.log("Local Environment");
  options = {};
  server = http.createServer(options, app);
} else {
  console.log("Production Environment");
  const certPath = process.env.CERT_FILE;
  const keyPath = process.env.KEY_FILE;
  const hasCert = certPath && fs.existsSync(certPath);
  const hasKey = keyPath && fs.existsSync(keyPath);

  if (hasCert && hasKey) {
    try {
      options = {
        cert: fs.readFileSync(certPath),
        key: fs.readFileSync(keyPath),
      };
      server = https.createServer(options, app);
      console.log("HTTPS enabled with provided certificates.");
    } catch (err) {
      console.warn("Failed to load SSL certificates. Falling back to HTTP:", err.message);
      server = http.createServer({}, app);
    }
  } else {
    console.warn("SSL certificates not found or paths not set. Using HTTP. Set CERT_FILE and KEY_FILE to enable HTTPS.");
    server = http.createServer({}, app);
  }
}

server.listen(PORT, () => {
  console.log(`Express app running on port ${PORT}.`);
  console.log(`Serving frontend from: ${frontendDistPath}`);
});