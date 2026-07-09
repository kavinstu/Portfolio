import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import Section from "./Section";

export default function Hackathons({ hackathons, trackRecord }) {
  if (!hackathons?.length) return null;
  return (
    <Section
      id="hackathons"
      eyebrow="04 — Track record"
      title="Under a clock, not just under review."
      className="bg-surface/40 border-y border-border-soft"
    >
      {trackRecord?.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-x-8 gap-y-2">
          {trackRecord.map((line, i) => (
            <p key={i} className="font-mono text-sm text-signal">
              ▸ {line}
            </p>
          ))}
        </div>
      )}
      <div className="space-y-4">
        {hackathons.map((h, i) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-border bg-surface px-6 py-5 hover:border-accent/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-accent-soft border border-accent/40 grid place-items-center text-accent shrink-0">
              <Trophy size={17} />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="font-display text-lg text-ink">{h.title}</h3>
                <span className="font-mono text-xs text-faint">{h.year}</span>
              </div>
              <p className="text-sm text-muted mt-0.5">{h.event}</p>
              {h.description && <p className="text-sm text-muted/80 mt-1.5">{h.description}</p>}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-signal bg-signal-soft border border-signal/30 rounded-full px-3 py-1.5 self-start sm:self-center whitespace-nowrap">
              {h.mode}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
