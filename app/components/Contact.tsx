import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-sm text-accent">05</span>
            <h2 className="mt-6 mb-4 font-display text-4xl font-light italic text-primary md:text-6xl lg:text-7xl">
              Let&apos;s work together
            </h2>
            <p className="mb-10 leading-relaxed text-secondary">
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-8">
            <a
              href="mailto:alistair.cerio@gmail.com"
              className="flex items-center gap-3 text-secondary transition-colors hover:text-accent"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4L12 13L2 4" />
              </svg>
              <span className="text-sm">alistair.cerio@gmail.com</span>
            </a>
            <span className="hidden text-tertiary md:inline">|</span>
            <a
              href="https://linkedin.com/in/chipcerio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-secondary transition-colors hover:text-accent"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span className="text-sm">in/chipcerio</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal delay={300}>
          <div className="mt-20 border-t border-line pt-8 text-center">
            <p className="text-xs tracking-wider text-tertiary">
              &copy; 2026 Alistair Cerio. All rights reserved.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
