import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "../../assets/edjobster09.png";
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 text-foreground">
          <Zap className="h-6 w-6 text-primary" />
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg tracking-tight">AIDocsHR</span>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
              <span>by</span>
              <img src={logo} alt="Edjobster" className="h-5 w-auto" />
            </div>
          </div>
        </a>
        <div className="flex items-center gap-6">
          {/* <Button variant="outline" size="sm" asChild className="hidden sm:flex"> */}
          <Button size="default" asChild>
            <a href="https://app.edjobster.com" target="_blank" rel="noopener noreferrer">
              Go to Hiring Portal
            </a>
          </Button>
          <a href="/tools" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            Tools
          </a>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <a href="/signin">Sign in</a>
            </Button>
            <Button size="default" asChild>
              <a href="/signin">Sign up for free</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
