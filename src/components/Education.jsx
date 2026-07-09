import { motion } from "framer-motion";
import Section from "./Section";

export default function Education({ education }) {
  if (!education?.length) return null;
  return (
    <Section id="education" eyebrow="05 — Education" title="Foundations">
      <div className="relative border-l border-border ml-2">
        {education.map((e, i) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="relative pl-8 pb-10 last:pb-0"
          >
            <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-bg border-2 border-accent" />
            <div className="font-mono text-xs text-faint uppercase tracking-wider mb-1">{e.years}</div>
            <h3 className="font-display text-xl text-ink">{e.degree}</h3>
            <p className="text-muted mt-1">{e.institution}</p>
            {e.detail && <p className="text-sm text-faint mt-1">{e.detail}</p>}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
