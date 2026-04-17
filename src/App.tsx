import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CreditsProvider } from "./hooks/useCredits";
import AppLayout from "./components/layout/AppLayout";
import ResourcesTools from "./pages/ResourcesTools";
import DocumentsVault from "./pages/DocumentsVault";
import ToolsSettings from "./pages/ToolsSettings";
import CompanySetup from "./pages/CompanySetup";
import OfferLetterGenerator from "./pages/tools/OfferLetterGenerator";
import AppointmentLetterGenerator from "./pages/tools/AppointmentLetterGenerator";
import ConfirmationLetterGenerator from "./pages/tools/ConfirmationLetterGenerator";
import IncrementLetterGenerator from "./pages/tools/IncrementLetterGenerator";
import ExperienceLetterGenerator from "./pages/tools/ExperienceLetterGenerator";
import RelievingLetterGenerator from "./pages/tools/RelievingLetterGenerator";
import LeavePolicyGenerator from "./pages/tools/LeavePolicyGenerator";
import WFHPolicyGenerator from "./pages/tools/WFHPolicyGenerator";
import FreelancerContractGenerator from "./pages/tools/FreelancerContractGenerator";
import NDABuilder from "./pages/tools/NDABuilder";
import OnboardingPlanGenerator from "./pages/tools/OnboardingPlanGenerator";
import EVPBuilder from "./pages/tools/EVPBuilder";
import BrandingPostBuilder from "./pages/tools/BrandingPostBuilder";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Index from "./pages/Index";
import SignIn from "./pages/SignIn";
import Tools from "./pages/Tools";
import ToolDetail from "./pages/ToolDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CreditsProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/tools" element={<Tools />} />
              <Route path="/tools/:slug" element={<ToolDetail />} />
              <Route path="/home" element={<ResourcesTools />} />
              <Route path="/vault" element={<DocumentsVault />} />
              <Route path="/settings" element={<ToolsSettings />} />
              <Route path="/company" element={<CompanySetup />} />
              <Route path="/tools/offer-letter" element={<OfferLetterGenerator />} />
              <Route path="/tools/offer-letter/:id" element={<OfferLetterGenerator />} />
              <Route path="/tools/appointment-letter" element={<AppointmentLetterGenerator />} />
              <Route path="/tools/appointment-letter/:id" element={<AppointmentLetterGenerator />} />
              <Route path="/tools/confirmation-letter" element={<ConfirmationLetterGenerator />} />
              <Route path="/tools/confirmation-letter/:id" element={<ConfirmationLetterGenerator />} />
              <Route path="/tools/increment-letter" element={<IncrementLetterGenerator />} />
              <Route path="/tools/increment-letter/:id" element={<IncrementLetterGenerator />} />
              <Route path="/tools/experience-letter" element={<ExperienceLetterGenerator />} />
              <Route path="/tools/experience-letter/:id" element={<ExperienceLetterGenerator />} />
              <Route path="/tools/relieving-letter" element={<RelievingLetterGenerator />} />
              <Route path="/tools/relieving-letter/:id" element={<RelievingLetterGenerator />} />
              <Route path="/tools/leave-policy" element={<LeavePolicyGenerator />} />
              <Route path="/tools/leave-policy/:id" element={<LeavePolicyGenerator />} />
              <Route path="/tools/wfh-policy" element={<WFHPolicyGenerator />} />
              <Route path="/tools/wfh-policy/:id" element={<WFHPolicyGenerator />} />
              <Route path="/tools/freelancer-contract" element={<FreelancerContractGenerator />} />
              <Route path="/tools/freelancer-contract/:id" element={<FreelancerContractGenerator />} />
              <Route path="/tools/nda" element={<NDABuilder />} />
              <Route path="/tools/nda/:id" element={<NDABuilder />} />
              <Route path="/tools/onboarding-plan" element={<OnboardingPlanGenerator />} />
              <Route path="/tools/onboarding-plan/:id" element={<OnboardingPlanGenerator />} />
              <Route path="/tools/evp-builder" element={<EVPBuilder />} />
              <Route path="/tools/evp-builder/:id" element={<EVPBuilder />} />
              <Route path="/tools/branding-post" element={<BrandingPostBuilder />} />
              <Route path="/tools/branding-post/:id" element={<BrandingPostBuilder />} />
              <Route path="/signin" element={<SignIn />} />
            </Route>
            {/* <Route path="/auth" element={<Auth />} /> */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CreditsProvider>
  </QueryClientProvider>
);

export default App;
