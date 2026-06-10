"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );

    const el = cardRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <Link
      href={`/projects/${project.id}`}
      ref={cardRef}
      className={`project-card${hovered ? " project-card--hovered" : ""}${visible ? " project-card--visible" : ""}`}
      style={{ transitionDelay: `${index * 0.1}s`, textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__category">{project.category}</p>
      <p className="project-card__description">{project.description}</p>

      {/* Mockup image */}
      <div className="project-card__image-wrap" style={{ position: "relative" }}>
        <Image
          src={project.image}
          alt={`${project.title} mockup`}
          fill
          sizes="(max-width: 768px) 100vw, 584px"
          className={`project-card__image${hovered ? " project-card__image--zoomed" : ""}`}
        />
      </div>

      {/* CTA hint */}
      <div className={`project-card__cta${hovered ? " project-card__cta--visible" : ""}`}>
        <span>View case study</span>
        <span className="project-card__cta-arrow">→</span>
      </div>
    </Link>
  );
}
