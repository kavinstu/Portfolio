import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { assetUrl } from "../api";
import { GithubIcon } from "./BrandIcons";

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(index === 0);
  const inProgress = /present/i.test(project.period || "");

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-surface overflow-hidden hover:border-accent/50 transition-colors duration-300"
    >
      {project.image && (
        <div className="aspect-[16/9] overflow-hidden border-b border-border-soft bg-surface-2">
          <img
            src={assetUrl(project.image)}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-6 md:p-7">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`relative flex h-2 w-2 shrink-0 mt-1.5 ${inProgress ? "" : ""}`}
              title={inProgress ? "In progress" : "Shipped"}
            >
              {inProgress && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-50" />
              )}
              <span className={`relative inline-flex rounded-full h-2 w-2 ${inProgress ? "bg-signal" : "bg-accent"}`} />
            </span>
            <div>
              <h3 className="font-display text-xl md:text-2xl text-ink leading-snug">{project.title}</h3>
              <div className="font-mono text-[11px] uppercase tracking-wider text-faint mt-1">
                {project.type} · {project.period}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full text-muted hover:text-ink hover:bg-surface-2 transition-colors"
                aria-label="Repository"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full text-muted hover:text-ink hover:bg-surface-2 transition-colors"
                aria-label="Live link"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {(project.stack || []).map((s) => (
            <span
              key={s}
              className="font-mono text-[11px] text-accent bg-accent-soft border border-accent/30 rounded px-2 py-1"
            >
              {s}
            </span>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors font-mono"
        >
          {open ? "Hide spec" : "Read spec"}
          <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>

        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <ul className="mt-4 space-y-3 border-t border-border-soft pt-4">
            {(project.points || []).map((pt, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                <span className="font-mono text-accent shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.article>
  );
}
