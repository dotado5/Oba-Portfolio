"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { OtherProject } from "@/lib/types";

interface OtherProjectCardProps {
  project: OtherProject;
}

export default function OtherProjectCard({ project }: OtherProjectCardProps) {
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
      className={`other-card${hovered ? " other-card--hovered" : ""}${visible ? " other-card--visible" : ""}`}
      style={{ position: "relative", textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={project.title}
    >
      {/* Title */}
      <span className="other-card__title">{project.title}</span>

      {/* Plus / close icon */}
      <span
        className={`other-card__icon${hovered ? " other-card__icon--rotated" : ""}`}
        aria-hidden="true"
      >
        +
      </span>

      {/* Description — visible on hover */}
      <p
        className={`other-card__desc${hovered ? " other-card__desc--visible" : ""}`}
      >
        {project.description}
      </p>

      {/* Mockup image */}
      <div
        className={`other-card__image-wrap${hovered ? " other-card__image-wrap--shifted" : ""}`}
        style={{ position: "absolute" }}
      >
        <Image
          src={project.image}
          alt={`${project.title} mockup`}
          fill
          sizes="(max-width: 768px) 100vw, 379px"
          style={{ objectFit: "cover" }}
        />
      </div>
    </Link>
  );
}
