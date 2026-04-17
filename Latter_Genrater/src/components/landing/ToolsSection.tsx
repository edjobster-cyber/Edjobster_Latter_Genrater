import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { toolDetails as tools } from "@/data/tools";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" as const } },
};

const ToolsSection = () => {
  return (
    <section id="tools" className="py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-12"
        >
          <h2
            className="text-foreground mb-4"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: "1.2" }}
          >
            Everything you need to manage people, documents, and culture
          </h2>
          <p className="text-muted-foreground text-lg max-w-[65ch]">
            From day-one paperwork to employer branding, AIDocsHR handles the
            writing so you can focus on your people.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {tools.map((tool) => {
            // @ts-ignore
            const Icon = tool.icon || FileText;
            return (
              <motion.a
                // key={tool.id}
                // href={tool.route}
                href={`/tools/${tool.slug}`}
                variants={cardVariants}
                className="group block p-6 bg-muted/50 rounded-xl transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1"
                style={{ boxShadow: "var(--card-shadow)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--card-shadow-hover)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--card-shadow)";
                }}
              >
                <Icon className="h-5 w-5 text-primary mb-3" />
                <h3 className="text-foreground font-semibold mb-2">{tool.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {tool.description}
                </p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ToolsSection;
