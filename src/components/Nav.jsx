import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ name }) {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const initials = (name || "K")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/85 backdrop-blur-md border-b border-border-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
        <button
          onClick={() => goTo("top")}
          className="flex items-center gap-2 font-display font-semibold text-ink"
        >
          <span className="w-7 h-7 rounded-md bg-accent-soft border border-accent/40 grid place-items-center text-accent text-xs font-mono">
            {initials}
          </span>
          <span className="hidden sm:inline text-sm tracking-tight">{name}</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className="relative px-3 py-2 text-sm text-muted hover:text-ink transition-colors"
            >
              {l.label}
              {active === l.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-3 right-3 -bottom-[1px] h-[2px] bg-accent rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => goTo("contact")}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-ink hover:border-accent hover:text-accent transition-colors font-mono"
          >
            Get in touch
          </button>
          <button
            className="md:hidden text-ink p-2"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block w-5 h-px bg-ink mb-1.5" />
            <span className="block w-5 h-px bg-ink mb-1.5" />
            <span className="block w-3.5 h-px bg-ink" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border-soft bg-bg/95 backdrop-blur-md px-6 py-4 flex flex-col gap-1">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className={`text-left py-2.5 text-sm ${active === l.id ? "text-accent" : "text-muted"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
