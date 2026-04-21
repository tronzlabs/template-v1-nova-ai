import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import GradientOrbs from "@/components/ui/GradientOrbs";

export default function LegalShell({ eyebrow, title, updated, sections }) {
  return (
    <section className="relative overflow-hidden">
      <GradientOrbs variant="header" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="text-center">
          <Badge variant="purple">{eyebrow}</Badge>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            {title}
          </h1>
          {updated && <p className="mt-3 text-sm text-secondary">{updated}</p>}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-[220px_1fr]">
          {/* TOC */}
          <aside className="md:sticky md:top-24 h-fit">
            <Card className="p-3">
              <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                On this page
              </div>
              <ul className="mt-2 flex flex-col">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-secondary hover:text-primary hover:bg-[var(--surface-2)] transition-colors"
                    >
                      <span>{s.heading}</span>
                      <ChevronRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>

          {/* Content */}
          <article className="space-y-10">
            {sections.map((s, i) => (
              <motion.section
                key={s.id}
                id={s.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.04, duration: 0.45 }}
                className="scroll-mt-24"
              >
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-7 text-primary/90">
                  {s.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </motion.section>
            ))}

            <Card className="p-6 mt-6">
              <p className="text-sm text-secondary">
                Need a human? Reach out via our{" "}
                <Link to="/contact" className="text-[#8B5CF6] hover:underline font-medium">
                  contact page
                </Link>
                .
              </p>
            </Card>
          </article>
        </div>
      </div>
    </section>
  );
}
