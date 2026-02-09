import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

const projects = [
  {
    name: "Fraim",
    description:
      "Maintained a React Native app delivering personalized daily team updates.",
    detail:
      "Integrated REST APIs and focused on real-time performance and scalability.",
    tech: ["React Native", "REST APIs", "Real-time"],
  },
  {
    name: "Exclusive Punt",
    description:
      "Built a cross-platform React Native app delivering live racing tips and data.",
    detail:
      "Used TypeScript and custom hooks for efficient state management and clean code.",
    tech: ["React Native", "TypeScript", "Custom Hooks"],
  },
  {
    name: "Asia Car Service",
    description:
      "Maintained a ride-hailing app with GraphQL and REST integrations.",
    detail:
      "Improved secure data storage and optimized UI for diverse device compatibility.",
    tech: ["React Native", "GraphQL", "REST", "Secure Storage"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <SectionHeader number="04" title="Projects" />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 100}>
              <div className="project-card flex h-full flex-col rounded-sm border border-line p-6 md:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider text-tertiary">
                    PROJECT {String(i + 1).padStart(2, "0")}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-tertiary"
                  >
                    <path
                      d="M4 12L12 4M12 4H6M12 4V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="font-display text-xl text-primary md:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {project.description}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-secondary/70">
                  {project.detail}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 pt-0 mt-auto">
                  <div className="flex flex-wrap gap-2 border-t border-line pt-4 w-full">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-sm border border-line px-2 py-1 font-mono text-[11px] text-tertiary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
