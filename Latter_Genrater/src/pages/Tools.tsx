import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { toolDetails as tools } from "@/data/tools";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import CTASection from "@/components/landing/CTASection";
import SEO, { BASE_URL } from "@/components/SEO";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
};

const Tools = () => {
  const token = localStorage.getItem('access_token') || localStorage.getItem('access');
  const isLoggedIn = !!token;

  return (
    <div className="landing-page min-h-screen bg-background">
      <SEO
        title="All HR Tools — AI-Powered Document Generators | AIDocsHR"
        description="Explore 13 AI-powered HR tools: offer letters, appointment letters, leave policies, NDAs, employee handbooks, and more. Automate HR in seconds."
        canonical={`${BASE_URL}/tools`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AIDocsHR Tools Directory",
          url: `${BASE_URL}/tools`,
          description: "Browse all 13 AI-powered HR tools for modern teams.",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: tools.map((tool, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: tool.title,
              url: `${BASE_URL}/tools/${tool.slug}`,
            })),
          },
        }}
      />
      {!isLoggedIn && <Navbar />}

      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
              Tools Directory
            </p>
            <h1
              className="text-foreground leading-[1.1] mb-4"
              style={{ fontSize: "clamp(2rem, 4vw + 0.5rem, 3.5rem)" }}
            >
              Everything you need to manage people, documents, and culture —{" "}
              <span className="text-primary">in one place</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-[60ch]">
              Explore our suite of 13 AI-powered HR tools designed to save you hours
              every week. Click any tool to see how it works.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {tools.map((tool) => (
              <motion.a
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                variants={cardVariants}
                className="group block p-6 bg-card rounded-xl border border-border transition-all duration-200 hover:-translate-y-1 hover:border-primary/30"
                style={{ boxShadow: "var(--card-shadow)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "var(--card-shadow-hover)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "var(--card-shadow)";
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <tool.icon className="h-5 w-5 text-primary" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
                <h3 className="text-foreground font-semibold mb-1.5">
                  {tool.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {tool.description}
                </p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
      {!isLoggedIn && <Footer />}
    </div>
  );
};

export default Tools;
