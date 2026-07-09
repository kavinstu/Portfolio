import { useState } from "react";
import { changePassword } from "../api";
import { Field, Card, Button } from "./ui";

export default function SettingsEditor() {
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (pw.length < 4) return setError("Password must be at least 4 characters.");
    if (pw !== confirm) return setError("Passwords don't match.");
    setStatus("saving");
    try {
      await changePassword(pw);
      setStatus("saved");
      setPw("");
      setConfirm("");
      setTimeout(() => setStatus(""), 1800);
    } catch {
      setStatus("");
      setError("Couldn't update password.");
    }
  };

  return (
    <Card className="max-w-lg">
      <h2 className="font-display text-xl text-ink mb-1">Account settings</h2>
      <p className="text-sm text-muted mb-6">Change the admin password. Username stays "admin".</p>
      <form onSubmit={submit} className="space-y-4">
        <Field label="New password" type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
        <Field label="Confirm password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        {error && <p className="text-sm text-warn font-mono">{error}</p>}
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Update password"}
          </Button>
          {status === "saved" && <span className="text-signal text-sm font-mono">Updated ✓</span>}
        </div>
      </form>
    </Card>
  );
}
