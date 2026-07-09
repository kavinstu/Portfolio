import { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePortfolio } from "../context/PortfolioContext";
import ProfileEditor from "../admin/ProfileEditor";
import SkillsEditor from "../admin/SkillsEditor";
import ProjectsEditor from "../admin/ProjectsEditor";
import HackathonsEditor from "../admin/HackathonsEditor";
import EducationEditor from "../admin/EducationEditor";
import SettingsEditor from "../admin/SettingsEditor";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "education", label: "Education" },
  { id: "settings", label: "Settings" },
];

export default function AdminDashboard() {
  const { logout, username } = useAuth();
  const { data, loading, refresh } = usePortfolio();
  const [tab, setTab] = useState("profile");

  if (loading || !data) {
    return (
      <div className="min-h-screen grid place-items-center bg-bg">
        <div className="flex items-center gap-3 font-mono text-sm text-muted">
          <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
          loading dashboard…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-border-soft">
        <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-md bg-accent-soft border border-accent/40 grid place-items-center text-accent text-xs font-mono">
              KP
            </span>
            <div>
              <div className="font-display text-sm text-ink leading-none">Admin dashboard</div>
              <div className="font-mono text-[11px] text-faint mt-0.5">signed in as {username}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs text-ink hover:border-accent hover:text-accent transition-colors font-mono"
            >
              View site <ExternalLink size={13} />
            </Link>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs text-muted hover:border-warn hover:text-warn transition-colors font-mono"
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-6 md:px-10 flex gap-1 overflow-x-auto no-scrollbar">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative px-3.5 py-3 text-sm whitespace-nowrap transition-colors ${
                tab === t.id ? "text-accent" : "text-muted hover:text-ink"
              }`}
            >
              {t.label}
              {tab === t.id && <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] bg-accent rounded-full" />}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 md:px-10 py-10">
        {tab === "profile" && (
          <ProfileEditor profile={data.profile} onSaved={() => refresh()} />
        )}
        {tab === "skills" && <SkillsEditor skills={data.skills} onSaved={() => refresh()} />}
        {tab === "projects" && <ProjectsEditor projects={data.projects} onSaved={() => refresh()} />}
        {tab === "hackathons" && (
          <HackathonsEditor hackathons={data.hackathons} trackRecord={data.trackRecord} onSaved={() => refresh()} />
        )}
        {tab === "education" && <EducationEditor education={data.education} onSaved={() => refresh()} />}
        {tab === "settings" && <SettingsEditor />}
      </main>
    </div>
  );
}
