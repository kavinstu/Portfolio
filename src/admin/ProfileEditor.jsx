import { useState } from "react";
import { saveSection } from "../api";
import { Field, TextArea, Card, Button } from "./ui";

export default function ProfileEditor({ profile, onSaved }) {
  const [form, setForm] = useState(profile);
  const [status, setStatus] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setStatus("saving");
    try {
      const data = await saveSection("profile", form);
      onSaved(data.data);
      setStatus("saved");
      setTimeout(() => setStatus(""), 1800);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Card>
      <h2 className="font-display text-xl text-ink mb-1">Profile & hero</h2>
      <p className="text-sm text-muted mb-6">Shown at the top of the site and in the footer.</p>
      <form onSubmit={save} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name" value={form.name || ""} onChange={set("name")} />
          <Field label="Title / role" value={form.title || ""} onChange={set("title")} />
        </div>
        <TextArea label="Tagline (hero subheading)" rows={2} value={form.tagline || ""} onChange={set("tagline")} />
        <TextArea label="Summary" rows={5} value={form.summary || ""} onChange={set("summary")} />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Location" value={form.location || ""} onChange={set("location")} />
          <Field label="Resume URL" value={form.resumeUrl || ""} onChange={set("resumeUrl")} placeholder="https://…" />
          <Field label="Email" value={form.email || ""} onChange={set("email")} />
          <Field label="Phone" value={form.phone || ""} onChange={set("phone")} />
          <Field label="GitHub URL" value={form.github || ""} onChange={set("github")} />
          <Field label="LinkedIn URL" value={form.linkedin || ""} onChange={set("linkedin")} />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Save changes"}
          </Button>
          {status === "saved" && <span className="text-signal text-sm font-mono">Saved ✓</span>}
          {status === "error" && <span className="text-warn text-sm font-mono">Couldn't save</span>}
        </div>
      </form>
    </Card>
  );
}
