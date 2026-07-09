import { motion } from "framer-motion";
import Section from "./Section";

export default function Skills({ skills }) {
  if (!skills?.length) return null;
  return (
    <Section
      id="skills"
      eyebrow="02 — Stack"
      title="Tools that hold up under real constraints."
      className="bg-surface/40 border-y border-border-soft"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
            className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/50 transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-signal" />
              <h3 className="font-mono text-xs uppercase tracking-wider text-faint">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="text-sm text-ink/90 bg-surface-2 border border-border-soft rounded-full px-3 py-1.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
