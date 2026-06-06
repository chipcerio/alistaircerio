import ScrollReveal from './ScrollReveal'
import SectionHeader from './SectionHeader'

const projects = [
  {
    name: 'Vyomo',
    url: 'https://vyomoph.com/',
    description:
      'Built a web platform connecting overseas Filipino buyers with vetted scouts who inspect properties on their behalf.',
    detail:
      'Delivers photo, video, and drone documentation with hazard checks against official flood and geological maps.',
    tech: ['Next.js', 'Vercel', 'TypeScript', 'Tailwind CSS', 'Resend'],
  },
  {
    name: 'BaryoHub',
    url: 'https://baryohub.com/',
    description:
      'Built a digital government services platform for requesting barangay certificates online.',
    detail:
      'Features real-time status tracking, QR-verified certificates, and secure online payments.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Clerk Auth', 'NestJS'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <SectionHeader number="04" title="Projects" />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 100}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card flex h-full flex-col rounded-sm border border-line p-6 md:p-8"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider text-tertiary">
                    PROJECT {String(i + 1).padStart(2, '0')}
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

                <h3 className="font-display text-xl text-primary md:text-2xl">{project.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{project.description}</p>
                <p className="mt-1 text-sm leading-relaxed text-secondary/70">{project.detail}</p>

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
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
