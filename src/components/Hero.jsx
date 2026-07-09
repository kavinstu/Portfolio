import { motion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero({ profile, projectCount, hackathonCount }) {
  return (
    <section id="top" className="relative pt-36 pb-24 md:pt-44 md:pb-32 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-accent/20 blur-[120px] pointer-events-none" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-6xl"
      >
        <motion.p
          variants={item}
          className="font-mono text-xs tracking-[0.2em] text-signal uppercase mb-6 flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
          </span>
          status: actively building
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-semibold leading-[1.05] text-ink max-w-4xl"
        >
          {profile?.name || "Kavinkumar E D"}
          <span className="block text-gradient mt-2">{profile?.title || "Product-Focused Builder"}</span>
        </motion.h1>

        <motion.p variants={item} className="mt-7 max-w-2xl text-lg text-muted leading-relaxed">
          {profile?.tagline ||
            "Designs from user behaviour and workflow constraints first. Writes code second."}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 rounded-full bg-accent text-[#0a0c10] font-medium px-6 py-3 text-sm hover:bg-signal transition-colors duration-300"
          >
            View build log
            <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
          >
            Contact
          </a>

          <div className="flex items-center gap-1 ml-1">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full text-muted hover:text-ink hover:bg-surface-2 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full text-muted hover:text-ink hover:bg-surface-2 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
            )}
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="p-2.5 rounded-full text-muted hover:text-ink hover:bg-surface-2 transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl border border-border overflow-hidden bg-border"
        >
          {[
            { label: "Shipped builds", value: projectCount },
            { label: "Hackathon selections", value: hackathonCount },
            { label: "Track", value: "Mechatronics" },
            { label: "Approach", value: "Spec, then code" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface px-5 py-5">
              <div className="font-display text-2xl md:text-3xl text-ink">{stat.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-faint mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
