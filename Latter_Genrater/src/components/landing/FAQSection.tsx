import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How does AIDocsHR use AI to generate documents?",
    a: "AIDocsHR uses large language models trained on best-practice HR templates. You provide basic inputs—role, department, terms—and the AI produces a polished, compliant document ready for review.",
  },
  {
    q: "Is my company data secure?",
    a: "Absolutely. All data is encrypted in transit and at rest. We never use your data to train models. AIDocsHR is SOC 2 compliant and you retain full ownership of everything you create.",
  },
  {
    q: "Can I customize the templates?",
    a: "Yes. Every generated document is fully editable. You can also save custom templates that reflect your company's voice, policies, and branding for future use.",
  },
  {
    q: "What does the free plan include?",
    a: "The free plan gives you access to all tools with a generous monthly usage limit. No credit card required. Upgrade anytime for higher volume and team collaboration features.",
  },
  {
    q: "Does AIDocsHR handle compliance for my region?",
    a: "AIDocsHR supports compliance guidelines for major jurisdictions including the US, UK, EU, Canada, and Australia. You can specify your region and the AI will adapt its output accordingly.",
  },
];

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-foreground font-medium pr-4">{q}</span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-muted-foreground text-sm leading-relaxed max-w-[65ch]">
          {a}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2
            className="text-foreground mb-10"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: "1.2" }}
          >
            Frequently asked questions
          </h2>
          <div>
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
