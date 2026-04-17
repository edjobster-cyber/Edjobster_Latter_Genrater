import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const rollingWords = [
  "Offer Letters",
  "Appointment Letters",
  "Leave Policies",
  "Onboarding Checklists",
  "Employee Value Propositions",
  "Relieving Letters",
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rollingWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-[75svh] flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-24 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
            AI Docs HR Tools
          </p>
          <h1
            className="text-foreground leading-[1.15] mb-2"
            style={{ fontSize: "clamp(2.5rem, 5vw + 1rem, 4.5rem)" }}
          >
            Stop drafting
          </h1>
          <div
            className="relative overflow-hidden mb-6"
            style={{ height: "clamp(3.5rem, 6vw + 1.5rem, 5.5rem)" }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentIndex}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute left-0 top-0 text-primary font-bold w-full"
                style={{ fontSize: "clamp(2rem, 4vw + 0.8rem, 4.5rem)", lineHeight: 1.15 }}
              >
                {rollingWords[currentIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p
            className="text-primary font-bold mb-6"
            style={{ fontSize: "clamp(2rem, 4vw + 0.5rem, 3.5rem)" }}
          >
            Just generate it.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-[65ch] mb-10">
            AIDocsHR uses AI to handle your repetitive tasks—offer letters,
            policy updates, employee forms—in seconds. Reclaim your day for
            the work that matters.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <a href="/signin">
                Sign up for free
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#tools">See all tools</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
