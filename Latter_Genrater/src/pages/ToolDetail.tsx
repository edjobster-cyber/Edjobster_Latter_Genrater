import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getToolBySlug, getRelatedTools, tools as appTools } from "@/data/tools";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import SEO, { BASE_URL } from "@/components/SEO";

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
          className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${open ? "max-h-96 pb-5" : "max-h-0"}`}
      >
        <p className="text-muted-foreground text-sm leading-relaxed max-w-[65ch]">{a}</p>
      </div>
    </div>
  );
};

const ToolDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const tool = getToolBySlug(slug || "");

  if (!tool) return <Navigate to="/tools" replace />;

  const related = getRelatedTools(tool.slug, 4);

  const canonicalUrl = `${BASE_URL}/tools/${tool.slug}`;

  const token = localStorage.getItem('access_token') || localStorage.getItem('access');
  const isLoggedIn = !!token;
  const appTool = appTools.find((t) => t.title === tool.title);
  const targetUrl = isLoggedIn && appTool ? appTool.route : "/signin";

  return (
    <div className="landing-page min-h-screen bg-background">
      <SEO
        title={`${tool.title} — Free AI Generator | AIDocsHR`}
        description={tool.heroSubheading}
        canonical={canonicalUrl}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: tool.title,
          url: canonicalUrl,
          description: tool.description,
          applicationCategory: "BusinessApplication",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          provider: {
            "@type": "Organization",
            name: "AIDocsHR",
            url: BASE_URL,
          },
        }}
      />
      {!isLoggedIn && <Navbar />}

      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <a
              href="/tools"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              ← Back to all tools
            </a>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <tool.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary tracking-wide uppercase">
                {tool.title}
              </span>
            </div>
            <h1
              className="text-foreground leading-[1.1] mb-5"
              style={{ fontSize: "clamp(2rem, 4vw + 0.5rem, 3rem)" }}
            >
              {tool.heroHeading}
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-[60ch] mb-8">
              {tool.heroSubheading}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a href={targetUrl}>
                  {tool.ctaText}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#how-it-works">See how it works</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2
              className="text-foreground mb-3"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: "1.2" }}
            >
              How it works
            </h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-[50ch]">
              Done in under 2 minutes. No learning curve. Anyone can do it.
            </p>
          </motion.div>

          <div className="grid gap-8 sm:gap-6">
            {tool.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.1 }}
                className="flex gap-5 items-start"
              >
                <div className="shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                  {i + 1}
                </div>
                <div className="pt-1">
                  <h3 className="text-foreground font-semibold mb-1">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-[50ch]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Demo placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-14 rounded-2xl border border-border bg-card overflow-hidden"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div className="aspect-video flex flex-col items-center justify-center gap-4 bg-muted/50">
              <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-medium mb-1">See it in action</p>
                <p className="text-muted-foreground text-sm">
                  Sign up to try {tool.title} with your own data
                </p>
              </div>
              <Button size="sm" asChild>
                <a href={targetUrl}>
                  Get started <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2
              className="text-foreground mb-10"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: "1.2" }}
            >
              Why HR teams love this
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {tool.benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-muted/40"
              >
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-foreground text-sm font-medium">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore More Tools */}
      <section className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <h2
              className="text-foreground mb-2"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: "1.2" }}
            >
              Build your entire HR workflow seamlessly
            </h2>
            <p className="text-muted-foreground">
              You might also find these useful.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((rt, i) => (
              <motion.a
                key={rt.slug}
                href={`/tools/${rt.slug}`}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="group p-5 bg-card rounded-xl border border-border transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
                style={{ boxShadow: "var(--card-shadow)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--card-shadow-hover)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--card-shadow)";
                }}
              >
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <rt.icon className="h-4.5 w-4.5 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold text-sm mb-1">{rt.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{rt.tagline}</p>
                <span className="inline-flex items-center gap-1 text-primary text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </motion.a>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" asChild>
              <a href="/tools">
                View all 13 tools <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2
              className="text-foreground mb-10"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: "1.2" }}
            >
              Frequently asked questions
            </h2>
            <div>
              {tool.faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-primary/5 border border-primary/10 rounded-2xl p-12 sm:p-16 text-center"
          >
            <Sparkles className="h-8 w-8 text-primary mx-auto mb-4" />
            <h2
              className="text-foreground mb-3"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: "1.2" }}
            >
              Ready to try {tool.title}?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-[45ch] mx-auto">
              {tool.ctaSubtext}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" asChild>
                <a href={targetUrl}>
                  {tool.ctaText}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </div>
            <p className="text-muted-foreground text-xs mt-4">
              Free forever plan · No setup needed
            </p>
          </motion.div>
        </div>
      </section>

      {!isLoggedIn && <Footer />}
    </div>
  );
};

export default ToolDetail;
