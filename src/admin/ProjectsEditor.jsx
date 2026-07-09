import { useState } from "react";
import { Plus, Trash2, Upload, Star, ChevronDown } from "lucide-react";
import { saveSection, uploadImage, assetUrl } from "../api";
import { Field, TextArea, Card, Button, TagList } from "./ui";

function newProject() {
  return {
    id: `p-${Date.now()}`,
    title: "New project",
    period: "2026",
    type: "Product + Full-Stack",
    stack: [],
    points: [],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  };
}

function ProjectItem({ project, onChange, onRemove }) {
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (patch) => onChange({ ...project, ...patch });

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await uploadImage(file);
      set({ image: url });
    } catch {
      alert("Image upload failed. Try a smaller image (under 8MB).");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-xl border border-border-soft bg-surface-2/40 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {project.featured && <Star size={14} className="text-signal shrink-0" fill="currentColor" />}
          <span className="text-ink text-sm font-medium truncate">{project.title || "Untitled project"}</span>
          <span className="font-mono text-[11px] text-faint shrink-0">{project.period}</span>
        </div>
        <ChevronDown size={16} className={`text-muted transition-transform shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-4 border-t border-border-soft pt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Title" value={project.title} onChange={(e) => set({ title: e.target.value })} />
            <Field label="Period" value={project.period} onChange={(e) => set({ period: e.target.value })} />
            <Field label="Type" value={project.type} onChange={(e) => set({ type: e.target.value })} />
            <Field
              label="Live URL"
              value={project.liveUrl}
              onChange={(e) => set({ liveUrl: e.target.value })}
              placeholder="https://…"
            />
            <Field
              label="GitHub URL"
              value={project.githubUrl}
              onChange={(e) => set({ githubUrl: e.target.value })}
              placeholder="https://github.com/…"
            />
            <label className="flex items-center gap-2 mt-6 text-sm text-ink">
              <input
                type="checkbox"
                checked={!!project.featured}
                onChange={(e) => set({ featured: e.target.checked })}
                className="accent-[var(--color-accent)]"
              />
              Featured
            </label>
          </div>

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
              Tech stack
            </span>
            <TagList items={project.stack || []} onChange={(stack) => set({ stack })} placeholder="Add tech, press Enter" />
          </div>

          <TextArea
            label="Spec points (one per line)"
            rows={5}
            value={(project.points || []).join("\n")}
            onChange={(e) => set({ points: e.target.value.split("\n").filter((l) => l.trim() !== "") })}
          />

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
              Screenshot
            </span>
            {project.image && (
              <img
                src={assetUrl(project.image)}
                alt=""
                className="w-full max-w-sm rounded-lg border border-border mb-2 object-cover"
              />
            )}
            <label className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm text-ink hover:border-accent cursor-pointer transition-colors">
              <Upload size={14} />
              {uploading ? "Uploading…" : "Upload image"}
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>
          </div>

          <div className="pt-2 border-t border-border-soft flex justify-end">
            <Button variant="danger" onClick={onRemove}>
              <Trash2 size={14} /> Remove project
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsEditor({ projects, onSaved }) {
  const [items, setItems] = useState(projects || []);
  const [status, setStatus] = useState("");

  const update = (i, next) => setItems(items.map((p, idx) => (idx === i ? next : p)));
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));
  const add = () => setItems([newProject(), ...items]);

  const save = async () => {
    setStatus("saving");
    try {
      const data = await saveSection("projects", items);
      onSaved(data.data);
      setStatus("saved");
      setTimeout(() => setStatus(""), 1800);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="font-display text-xl text-ink mb-1">Projects</h2>
          <p className="text-sm text-muted">Rendered as spec cards on the public site, newest first.</p>
        </div>
        <Button variant="ghost" onClick={add}>
          <Plus size={15} /> Add project
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((p, i) => (
          <ProjectItem key={p.id} project={p} onChange={(next) => update(i, next)} onRemove={() => remove(i)} />
        ))}
        {items.length === 0 && <p className="text-sm text-muted">No projects yet — add one above.</p>}
      </div>

      <div className="flex items-center gap-3 pt-6">
        <Button onClick={save} disabled={status === "saving"}>
          {status === "saving" ? "Saving…" : "Save changes"}
        </Button>
        {status === "saved" && <span className="text-signal text-sm font-mono">Saved ✓</span>}
        {status === "error" && <span className="text-warn text-sm font-mono">Couldn't save</span>}
      </div>
    </Card>
  );
}
