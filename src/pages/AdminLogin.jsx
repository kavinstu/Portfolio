import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { login, isAuthed } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isAuthed) navigate("/admin", { replace: true });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(username.trim(), password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.error || "Couldn't sign in. Check your credentials.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg grid place-items-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_50%_50%_at_50%_40%,black,transparent)]" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-sm"
      >
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink mb-8 transition-colors">
          <ArrowLeft size={15} /> Back to site
        </Link>

        <div className="rounded-2xl border border-border bg-surface p-8">
          <div className="w-11 h-11 rounded-xl bg-accent-soft border border-accent/40 grid place-items-center text-accent mb-5">
            <Lock size={18} />
          </div>
          <h1 className="font-display text-2xl text-ink mb-1">Admin access</h1>
          <p className="text-sm text-muted mb-7">Sign in to edit portfolio content.</p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
                Username
              </label>
              <input
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg bg-surface-2 border border-border px-3.5 py-2.5 text-ink text-sm outline-none focus:border-accent transition-colors"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg bg-surface-2 border border-border px-3.5 py-2.5 text-ink text-sm outline-none focus:border-accent transition-colors"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-warn font-mono">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-accent text-[#0a0c10] font-medium py-2.75 py-3 text-sm hover:bg-signal transition-colors disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
