const technologies = [
  'React',
  'Next.js',
  'React Native',
  'Expo',
  'TypeScript',
  'TanStack Query',
  'NestJS',
  'Tailwind CSS',
  'ShadCN',
  'Supabase',
  'PostgreSQL',
  'GraphQL',
  'REST',
  'Android',
  'iOS',
]

export default function TechMarquee() {
  const doubled = [...technologies, ...technologies]

  return (
    <div className="overflow-hidden border-y border-line py-5">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((tech, i) => (
          <span
            key={i}
            className="shrink-0 px-5 font-mono text-[11px] uppercase tracking-[0.25em] text-tertiary"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
