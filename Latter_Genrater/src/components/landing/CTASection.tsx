import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-muted/50 rounded-2xl p-12 sm:p-16 text-center"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <h2
            className="text-foreground mb-4"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: "1.2" }}
          >
            Ready to reclaim your day?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-[50ch] mx-auto">
            Join thousands of HR professionals who spend less time on paperwork
            and more time on people.
          </p>
          <Button size="lg" asChild>
            <a href="/signin">
              Sign up for free
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </Button>
          <p className="text-muted-foreground text-xs mt-4">
            No credit card required · Free forever plan available
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
