import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    period: "Apr 2025 — Present",
    role: "Software Engineer",
    company: "Self Employed",
    highlights: [
      "Developing a cross-platform platform enabling users to find jobs, hire workers, rent equipment, and purchase raw materials.",
      "Designed modular frontend architecture using React Native and Expo, with reusable UI components.",
      "Building internal web systems for SMEs, focusing on responsive design and frontend maintainability.",
      "Implemented efficient data fetching using React Query and secure data handling with expo-secure-store.",
    ],
  },
  {
    period: "Oct 2024 — Mar 2025",
    role: "Software Engineer",
    company: "OAKTree Innovations",
    highlights: [
      "Delivered React-based web and mobile features across iOS, Android, and web.",
      "Collaborated in Agile sprints, conducted code reviews, and contributed to UI/UX improvements.",
      "Translated Figma mockups into responsive, maintainable web components.",
      "Improved frontend performance through memoization and code-splitting techniques.",
    ],
  },
  {
    period: "Jul 2024 — Oct 2024",
    role: "React Developer",
    company: "OnCloud",
    highlights: [
      "Developed and maintained React + TypeScript web features aligned with design team specs.",
      "Built reusable UI components to accelerate feature delivery and maintain design consistency.",
      "Resolved layout and state management issues, improving product quality and test coverage.",
      "Collaborated with QA and designers to ensure pixel-perfect implementation and smooth UX.",
    ],
  },
  {
    period: "May 2019 — Jun 2024",
    role: "React Native / Android Developer",
    company: "Appetiser",
    highlights: [
      "Led development for multiple cross-platform mobile apps using React Native.",
      "Championed Agile practices and mentored junior developers on clean architecture and best coding standards.",
      "Authored epics, user stories, and pull requests to maintain structured development cycles.",
      "Ensured feature parity between Android and iOS apps and improved UI consistency.",
    ],
  },
  {
    period: "Sep 2018 — Apr 2019",
    role: "React Native Developer",
    company: "Cirqled",
    highlights: [
      "Built and deployed React Native Expo apps for both iOS and Android.",
      "Collaborated with web team on React web frontend features.",
      "Designed intuitive chat and group features emphasizing usability and responsiveness.",
    ],
  },
  {
    period: "Jan 2015 — Sep 2018",
    role: "Android / React Native Developer",
    company: "Symph",
    highlights: [
      "Developed Android and React Native apps for startups and enterprise clients.",
      "Designed scalable app architectures and implemented efficient API integrations.",
      "Contributed to company hackathons and provided mentorship for junior developers.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <SectionHeader number="03" title="Experience" />
        </ScrollReveal>

        <div>
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.company} delay={i * 75}>
              <div className="experience-card py-8 pl-6 md:py-10 md:pl-8">
                <div className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-8">
                  <div>
                    <span className="font-mono text-xs tracking-wider text-tertiary">
                      {exp.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-primary">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-accent">{exp.company}</p>
                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((highlight, j) => (
                        <li key={j} className="flex gap-3 text-sm leading-relaxed text-secondary">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-tertiary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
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
