"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import type { AboutItem } from "@/lib/types";
import { ABOUT_ITEMS } from "@/lib/data";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section about-section">
      <h2 className={`section__heading${visible ? " animate-fade-in-up" : " opacity-0"}`}>
        About me
      </h2>

      <div className="about-grid">
        {/* Left: text rows */}
        <div className="about-text">
          {ABOUT_ITEMS.map((item: AboutItem, i: number) => (
            <div
              key={i}
              className={`about-row${visible ? " about-row--visible" : ""}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <span className="about-row__label">{item.label}</span>
              <p className="about-row__content">{item.content}</p>
            </div>
          ))}
        </div>

        {/* Right: profile photo */}
        <div className={`about-photo${visible ? " about-photo--visible" : ""}`} style={{ position: "relative" }}>
          <Image
            src="/images/richard_photo.png"
            alt="Bankole Richard — Product Designer"
            fill
            sizes="(max-width: 900px) 100vw, 400px"
            style={{ objectFit: "cover" }}
            priority
          />
          <div className="about-photo__border" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
