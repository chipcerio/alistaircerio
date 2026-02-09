import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <SectionHeader number="01" title="About" />
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <ScrollReveal delay={100}>
            <blockquote className="font-display text-2xl leading-snug italic text-primary/90 md:text-3xl lg:text-4xl">
              &ldquo;I build responsive, scalable web and mobile applications
              ensuring performance, maintainability, and great user
              experience.&rdquo;
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-4">
              <p className="leading-relaxed text-secondary">
                Frontend and mobile developer with 7+ years of experience
                specializing in React and React Native. I build responsive,
                scalable web and mobile applications using React, Next.js, and
                Expo.
              </p>
              <p className="leading-relaxed text-secondary">
                I&apos;m passionate about clean code, UI precision, and
                efficient collaboration, and I continuously sharpen my full-stack
                skills with NestJS, GraphQL, and modern backend integrations.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 border-t border-line pt-16 md:mt-20">
          {[
            { value: "7+", label: "Years Experience" },
            { value: "10+", label: "Projects Delivered" },
            { value: "3", label: "Platforms" },
          ].map((stat, i) => (
            <ScrollReveal key={stat.label} delay={300 + i * 100}>
              <div className="text-center md:text-left">
                <div className="font-display text-3xl font-light text-accent md:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.15em] text-tertiary">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
