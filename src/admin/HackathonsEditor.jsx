import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveSection } from "../api";
import { Field, Card, Button } from "./ui";

function newHackathon() {
  return { id: `h-${Date.now()}`, title: "New hackathon", event: "", year: "2026", mode: "Offline", description: "" };
}

export default function HackathonsEditor({ hackathons, trackRecord, onSaved }) {
  const [items, setItems] = useState(hackathons || []);
  const [lines, setLines] = useState(trackRecord || []);
  const [status, setStatus] = useState("");

  const update = (i, patch) => setItems(items.map((h, idx) => (idx === i ? { ...h, ...patch } : h)));
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));

  const save = async () => {
    setStatus("saving");
    try {
      const [a, b] = await Promise.all([
        saveSection("hackathons", items),
        saveSection("trackRecord", lines.filter((l) => l.trim() !== "")),
      ]);
      onSaved({ hackathons: a.data, trackRecord: b.data });
      setStatus("saved");
      setTimeout(() => setStatus(""), 1800);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="font-display text-xl text-ink mb-1">Track record lines</h2>
        <p className="text-sm text-muted mb-4">Short highlighted statements shown above the hackathon list.</p>
        <div className="space-y-2">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={line}
                onChange={(e) => setLines(lines.map((l, idx) => (idx === i ? e.target.value : l)))}
                className="flex-1 rounded-lg bg-surface-2 border border-border px-3.5 py-2.5 text-ink text-sm outline-none focus:border-accent transition-colors"
              />
              <button
                onClick={() => setLines(lines.filter((_, idx) => idx !== i))}
                className="p-2.5 rounded-lg border border-border text-faint hover:text-warn hover:border-warn/40 transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="mt-3" onClick={() => setLines([...lines, ""])}>
          <Plus size={15} /> Add line
        </Button>
      </Card>

      <Card>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="font-display text-xl text-ink mb-1">Hackathons</h2>
            <p className="text-sm text-muted">Selections and events, shown chronologically.</p>
          </div>
          <Button variant="ghost" onClick={() => setItems([newHackathon(), ...items])}>
            <Plus size={15} /> Add hackathon
          </Button>
        </div>
        <div className="space-y-4">
          {items.map((h, i) => (
            <div key={h.id} className="rounded-xl border border-border-soft bg-surface-2/40 p-4 space-y-3">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Title" value={h.title} onChange={(e) => update(i, { title: e.target.value })} />
                <Field label="Event name" value={h.event} onChange={(e) => update(i, { event: e.target.value })} />
                <Field label="Year" value={h.year} onChange={(e) => update(i, { year: e.target.value })} />
                <Field label="Mode / status" value={h.mode} onChange={(e) => update(i, { mode: e.target.value })} />
              </div>
              <Field
                label="Description"
                value={h.description}
                onChange={(e) => update(i, { description: e.target.value })}
              />
              <div className="flex justify-end">
                <Button variant="danger" onClick={() => remove(i)}>
                  <Trash2 size={14} /> Remove
                </Button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-sm text-muted">No hackathons yet — add one above.</p>}
        </div>
      </Card>

      <div className="flex items-center gap-3">
        <Button onClick={save} disabled={status === "saving"}>
          {status === "saving" ? "Saving…" : "Save changes"}
        </Button>
        {status === "saved" && <span className="text-signal text-sm font-mono">Saved ✓</span>}
        {status === "error" && <span className="text-warn text-sm font-mono">Couldn't save</span>}
      </div>
    </div>
  );
}
