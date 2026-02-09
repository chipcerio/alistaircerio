import ScrollReveal from './ScrollReveal'
import SectionHeader from './SectionHeader'

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Material UI', 'ShadCN/UI'],
  },
  {
    title: 'Mobile',
    skills: ['React Native', 'Expo', 'iOS', 'Android'],
  },
  {
    title: 'State Management',
    skills: ['Zustand', 'TanStack Query', 'React Context API'],
  },
  {
    title: 'Backend & APIs',
    skills: ['NestJS', 'Node.js', 'GraphQL', 'REST APIs'],
  },
  {
    title: 'Tools & DevOps',
    skills: [
      'Git',
      'GitHub',
      'Jira',
      'Sentry',
      'Vercel',
      'Supabase',
      'Clerk',
      'AWS Amplify',
      'Firebase',
    ],
  },
  {
    title: 'Practices',
    skills: [
      'Agile / Scrum',
      'Code Reviews',
      'Clean Architecture',
      'Responsive Design',
      'Figma to Code',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <SectionHeader number="02" title="Skills" />
        </ScrollReveal>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <ScrollReveal key={category.title} delay={i * 75}>
              <div>
                <h3 className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skill-pill inline-block cursor-default rounded-full border border-line-light px-3 py-1.5 text-sm text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
