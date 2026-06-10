"use client";

import { SKILLS } from "@/lib/data";

export default function HeroSection() {
  // Duplicate for seamless infinite loop
  const tickerItems: string[] = [...SKILLS, ...SKILLS];

  return (
    <section id="hero" className="hero-section">
      {/* Decorative background glow blobs */}
      <div className="hero-bg" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`hero-blob hero-blob--${i}`} />
        ))}
      </div>

      {/* Main content */}
      <div className="hero-content">
        <h1 className="hero-title">BANKOLE RICHARD</h1>

        <p className="hero-role">Product Designer</p>

        <p className="hero-bio">
          Product Designer with 2 years of experience creating intuitive,
          user-centered digital experiences across web and mobile platforms.
          Skilled in UX strategy, interface design, user research, and rapid
          prototyping — proficient in Figma and experienced across EdTech, AI,
          fintech, and social platforms.
        </p>

        <a
          id="hero-contact-btn"
          href="#contact"
          className="btn-primary animate-pulse-glow"
        >
          Contact me
        </a>
      </div>

      {/* Skills ticker */}
      <div className="ticker-wrapper" aria-label="Skills">
        <div className="ticker-track">
          {tickerItems.map((skill: string, i: number) => (
            <span key={i} className="ticker-item">
              {skill}
              <span className="ticker-dot" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
