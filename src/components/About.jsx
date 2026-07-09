import Section from "./Section";

export default function About({ profile }) {
  return (
    <Section id="about" eyebrow="01 — About" title="Ships to spec, not to noise.">
      <div className="grid md:grid-cols-5 gap-10">
        <p className="md:col-span-3 text-lg text-muted leading-relaxed">
          {profile?.summary}
        </p>
        <div className="md:col-span-2 rounded-2xl border border-border bg-surface p-6 font-mono text-sm">
          <div className="text-faint uppercase tracking-wider text-[11px] mb-4">// profile.json</div>
          <div className="space-y-2.5 text-muted">
            <div>
              <span className="text-accent">location</span>: "{profile?.location}"
            </div>
            <div>
              <span className="text-accent">email</span>:{" "}
              <a href={`mailto:${profile?.email}`} className="text-ink hover:text-signal transition-colors">
                "{profile?.email}"
              </a>
            </div>
            <div>
              <span className="text-accent">phone</span>: "{profile?.phone}"
            </div>
            <div>
              <span className="text-accent">focus</span>: "friction reduction"
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
