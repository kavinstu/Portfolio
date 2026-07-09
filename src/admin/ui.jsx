export function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-lg bg-surface-2 border border-border px-3.5 py-2.5 text-ink text-sm outline-none focus:border-accent transition-colors"
      />
    </label>
  );
}

export function TextArea({ label, rows = 4, ...props }) {
  return (
    <label className="block">
      <span className="block font-mono text-[11px] uppercase tracking-wider text-faint mb-1.5">
        {label}
      </span>
      <textarea
        rows={rows}
        {...props}
        className="w-full rounded-lg bg-surface-2 border border-border px-3.5 py-2.5 text-ink text-sm outline-none focus:border-accent transition-colors resize-y"
      />
    </label>
  );
}

export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-border bg-surface p-6 ${className}`}>{children}</div>
  );
}

export function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50";
  const styles = {
    primary: "bg-accent text-[#0a0c10] hover:bg-signal",
    ghost: "border border-border text-ink hover:border-accent hover:text-accent",
    danger: "border border-warn/40 text-warn hover:bg-warn/10",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function TagList({ items, onChange, placeholder = "Add and press Enter" }) {
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  const add = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      e.preventDefault();
      onChange([...items, e.target.value.trim()]);
      e.target.value = "";
    }
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {items.map((it, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 text-xs font-mono bg-surface-2 border border-border-soft rounded-full px-2.5 py-1 text-ink"
          >
            {it}
            <button
              type="button"
              onClick={() => remove(i)}
              className="text-faint hover:text-warn"
              aria-label={`Remove ${it}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        onKeyDown={add}
        placeholder={placeholder}
        className="w-full rounded-lg bg-surface-2 border border-border px-3.5 py-2 text-ink text-sm outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}
