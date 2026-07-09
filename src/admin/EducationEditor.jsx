import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveSection } from "../api";
import { Field, Card, Button } from "./ui";

function newEdu() {
  return { id: `e-${Date.now()}`, degree: "New qualification", institution: "", years: "", detail: "" };
}

export default function EducationEditor({ education, onSaved }) {
  const [items, setItems] = useState(education || []);
  const [status, setStatus] = useState("");

  const update = (i, patch) => setItems(items.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));

  const save = async () => {
    setStatus("saving");
    try {
      const data = await saveSection("education", items);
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
          <h2 className="font-display text-xl text-ink mb-1">Education</h2>
          <p className="text-sm text-muted">Shown as a timeline, in the order listed here.</p>
        </div>
        <Button variant="ghost" onClick={() => setItems([...items, newEdu()])}>
          <Plus size={15} /> Add entry
        </Button>
      </div>
      <div className="space-y-4">
        {items.map((e, i) => (
          <div key={e.id} className="rounded-xl border border-border-soft bg-surface-2/40 p-4 space-y-3">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Degree / qualification" value={e.degree} onChange={(ev) => update(i, { degree: ev.target.value })} />
              <Field label="Institution" value={e.institution} onChange={(ev) => update(i, { institution: ev.target.value })} />
              <Field label="Years" value={e.years} onChange={(ev) => update(i, { years: ev.target.value })} />
              <Field label="Detail (CGPA, location, etc.)" value={e.detail} onChange={(ev) => update(i, { detail: ev.target.value })} />
            </div>
            <div className="flex justify-end">
              <Button variant="danger" onClick={() => remove(i)}>
                <Trash2 size={14} /> Remove
              </Button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-muted">No education entries yet.</p>}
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
