export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      {/* Warm radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(200,149,108,0.06)_0%,transparent_70%)]" />

      <div className="relative text-center">
        <h1 className="hero-text font-display text-[14vw] leading-[0.9] font-light tracking-tight text-primary md:text-[8vw]">
          ALISTAIR
        </h1>
        <h1
          className="hero-text font-display text-[14vw] leading-[0.9] font-light tracking-tight text-primary md:text-[8vw]"
          style={{ animationDelay: "0.15s" }}
        >
          CERIO
        </h1>

        {/* Animated divider */}
        <div className="hero-line mx-auto mt-8 mb-6 h-px w-32 bg-accent" />

        {/* Subtitles */}
        <p className="hero-subtitle text-xs uppercase tracking-[0.3em] text-secondary md:text-sm">
          Frontend &amp; Mobile Developer
        </p>
        <p
          className="hero-subtitle mt-2 text-xs uppercase tracking-[0.2em] text-tertiary"
          style={{ animationDelay: "0.65s" }}
        >
          7+ Years of Experience
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-tertiary">
          Scroll
        </span>
        <div className="h-8 w-px bg-gradient-to-b from-tertiary to-transparent" />
      </div>
    </section>
  );
}
