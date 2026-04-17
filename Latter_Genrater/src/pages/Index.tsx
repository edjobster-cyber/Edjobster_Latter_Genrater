import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ToolsSection from "@/components/landing/ToolsSection";
import FAQSection from "@/components/landing/FAQSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  const token = localStorage.getItem('access_token') || localStorage.getItem('access');
  const isLoggedIn = !!token;
  return (
    <div className="landing-page min-h-screen bg-background">
      {!isLoggedIn && <Navbar />}
      <HeroSection />
      <ToolsSection />
      <FAQSection />
      <CTASection />
      {!isLoggedIn && <Footer />}
    </div>
  );
};

export default Index;
