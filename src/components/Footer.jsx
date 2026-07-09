import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Footer({ profile }) {
  return (
    <footer id="contact" className="relative px-6 md:px-10 pt-24 pb-10 border-t border-border-soft">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,black,transparent)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-4">06 — Contact</p>
        <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink max-w-2xl leading-tight">
          Building something? Let's talk scope before code.
        </h2>

        <div className="mt-10 flex flex-wrap gap-4">
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent text-[#0a0c10] font-medium px-6 py-3 text-sm hover:bg-signal transition-colors"
            >
              <Mail size={16} /> {profile.email}
            </a>
          )}
          {profile?.phone && (
            <a
              href={`tel:${profile.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <Phone size={16} /> {profile.phone}
            </a>
          )}
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <GithubIcon size={16} /> GitHub
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          )}
        </div>

        <div className="mt-16 pt-6 border-t border-border-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} {profile?.name}. Built with React &amp; Node.
          </p>
          <Link to="/admin/login" className="font-mono text-xs text-faint hover:text-accent transition-colors">
            admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
