import { Zap } from "lucide-react";
import logo from "../../assets/edjobster09.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Zap className="h-4 w-4" />
          <span className="text-lg font-medium">AIDocsHR</span>
          <span className="text-xs font-medium">Powered by</span>
          <a href="https://app.edjobster.com" target="_blank" rel="noopener noreferrer">
            <img src={logo} alt="Edjobster" className="h-7 w-auto cursor-pointer hover:opacity-80 transition-opacity" />
          </a>
        </div>
        
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} AIDocsHR. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
