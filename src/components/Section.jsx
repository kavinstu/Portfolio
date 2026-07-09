import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Section({ id, eyebrow, title, subtitle, children, className = "" }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 px-6 md:px-10 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {(eyebrow || title) && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={variants}
            className="mb-12 md:mb-16"
          >
            {eyebrow && (
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-3 flex items-center gap-2">
                <span className="inline-block w-6 h-px bg-accent" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink leading-tight">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-4 max-w-2xl text-muted text-base md:text-lg">{subtitle}</p>}
          </motion.div>
        )}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={variants}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
