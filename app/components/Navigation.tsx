"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-canvas/80 backdrop-blur-lg"
            : ""
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20 md:px-12">
          <a
            href="#"
            className="font-display text-lg italic tracking-wide text-primary"
          >
            A.C.
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-xs uppercase tracking-[0.2em] text-secondary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative flex h-5 w-6 flex-col justify-between md:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={`h-px w-full bg-primary transition-all duration-300 ${
                mobileOpen ? "translate-y-[10px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-primary transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-primary transition-all duration-300 ${
                mobileOpen ? "-translate-y-[10px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-30 flex flex-col items-center justify-center gap-8 bg-canvas/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="font-display text-3xl text-primary transition-colors hover:text-accent"
            style={{
              transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
              opacity: mobileOpen ? 1 : 0,
              transition: `transform 0.4s cubic-bezier(0.16,1,0.3,1) ${mobileOpen ? i * 75 : 0}ms, opacity 0.4s ease ${mobileOpen ? i * 75 : 0}ms`,
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
