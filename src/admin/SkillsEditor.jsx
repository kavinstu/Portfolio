import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveSection } from "../api";
import { Field, Card, Button, TagList } from "./ui";

export default function SkillsEditor({ skills, onSaved }) {
  const [groups, setGroups] = useState(skills || []);
  const [status, setStatus] = useState("");

  const updateGroup = (i, patch) =>
    setGroups(groups.map((g, idx) => (idx === i ? { ...g, ...patch } : g)));
  const removeGroup = (i) => setGroups(groups.filter((_, idx) => idx !== i));
  const addGroup = () => setGroups([...groups, { category: "New category", items: [] }]);

  const save = async () => {
    setStatus("saving");
    try {
      const data = await saveSection("skills", groups);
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
          <h2 className="font-display text-xl text-ink mb-1">Skills</h2>
          <p className="text-sm text-muted">Grouped by category, shown as tag clusters.</p>
        </div>
        <Button variant="ghost" onClick={addGroup}>
          <Plus size={15} /> Add category
        </Button>
      </div>

      <div className="space-y-4">
        {groups.map((g, i) => (
          <div key={i} className="rounded-xl border border-border-soft bg-surface-2/40 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1">
                <Field
                  label="Category name"
                  value={g.category}
                  onChange={(e) => updateGroup(i, { category: e.target.value })}
                />
              </div>
              <button
                onClick={() => removeGroup(i)}
                className="mt-6 p-2.5 rounded-lg border border-border text-faint hover:text-warn hover:border-warn/40 transition-colors"
                aria-label="Remove category"
              >
                <Trash2 size={15} />
              </button>
            </div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
              Skills
            </span>
            <TagList
              items={g.items || []}
              onChange={(items) => updateGroup(i, { items })}
              placeholder="Type a skill, press Enter"
            />
          </div>
        ))}
        {groups.length === 0 && <p className="text-sm text-muted">No categories yet — add one above.</p>}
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
