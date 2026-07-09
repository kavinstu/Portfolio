import Section from "./Section";
import ProjectCard from "./ProjectCard";

export default function Projects({ projects }) {
  if (!projects?.length) return null;
  return (
    <Section
      id="projects"
      eyebrow="03 — Build log"
      title="Selected builds"
      subtitle="Each entry is scoped the way it was actually built: problem first, constraints mapped, then implementation."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
