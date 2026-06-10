import { getProjectDetail, getAllProjectIds } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const ids = getAllProjectIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const project = getProjectDetail(params.id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Bankole Richard`,
    description: project.introduction.slice(0, 150) + "...",
  };
}

export default async function ProjectPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const project = getProjectDetail(params.id);

  if (!project) {
    notFound();
  }

  // To display related projects
  const { MAIN_PROJECTS } = await import("@/lib/data");
  const relatedProjectsData = MAIN_PROJECTS.filter((p) =>
    project.relatedProjects.includes(p.id),
  );

  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: "100px" }}>
        {/* Hero Section */}
        <section className="case-hero">
          {/* Back Button */}
          <Link href="/" className="case-back-btn">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back
          </Link>
          <div className="case-hero__image-wrap animate-fade-in-up">
            <div
              className="case-hero__image-bg"
              style={{ backgroundColor: project.heroAccent }}
            ></div>
            <div className="case-hero__image-container">
              <Image
                src={project.heroImage}
                alt={`${project.title} Mockup`}
                fill
                sizes="100vw"
                className="case-hero__image"
                priority
              />
            </div>
          </div>
        </section>

        {/* Title */}
        <div className="case-title-container">
          <h1 className="case-title">{project.title}</h1>
        </div>

        {/* Content Grid */}
        <section className="case-details">
          <div className="case-details__grid">
            <div className="case-details__row">
              <div className="case-details__label">INTRODUCTION</div>
              <div className="case-details__value">{project.introduction}</div>
            </div>

            <div className="case-details__row">
              <div className="case-details__label">CLIENT</div>
              <div className="case-details__value">{project.client}</div>
            </div>

            <div className="case-details__row">
              <div className="case-details__label">DURATION</div>
              <div className="case-details__value">{project.duration}</div>
            </div>

            <div className="case-details__row">
              <div className="case-details__label">MY ROLE</div>
              <div className="case-details__value">
                <ul className="case-details__list">
                  {project.roles.map((role, i) => (
                    <li key={i}>{role}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="case-details__row">
              <div className="case-details__label">CHALLENGES</div>
              <div className="case-details__value">{project.challenges}</div>
            </div>

            <div className="case-details__row">
              <div className="case-details__label">PROCESS</div>
              <div className="case-details__value">{project.process}</div>
            </div>

            <div className="case-details__row">
              <div className="case-details__label">OUTCOME</div>
              <div className="case-details__value">{project.outcome}</div>
            </div>
          </div>
        </section>

        {/* Hi-Fi Screens Section */}
        <section className="case-screens">
          <h2 className="case-section-title">High-fidelity designs</h2>
          <div className="case-screens__grid">
            {project.hifiImages.map((row, rowIndex) => (
              <div key={rowIndex} className="case-screens__row">
                {row.map((src, colIndex) => (
                  <div key={colIndex} className="case-screens__image-wrap">
                    <Image
                      src={src}
                      alt={`Screen ${rowIndex}-${colIndex}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="case-screens__image"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Key Takeaways */}
        {project.keyTakeaway && (
          <section className="case-details">
            <div className="case-details__grid">
              <div className="case-details__row">
                <div className="case-details__label">MY TAKEAWAYS</div>
                <div className="case-details__value">
                  {project.keyTakeaway.intro && (
                    <p style={{ marginBottom: project.keyTakeaway.bullets ? "24px" : "0" }}>
                      {project.keyTakeaway.intro}
                    </p>
                  )}
                  {project.keyTakeaway.bullets && project.keyTakeaway.bullets.length > 0 && (
                    <ul style={{ listStyleType: "disc", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "24px", marginBottom: project.keyTakeaway.conclusion ? "32px" : "0" }}>
                      {project.keyTakeaway.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {project.keyTakeaway.conclusion && (
                    <p>{project.keyTakeaway.conclusion}</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Divider */}
        <hr
          className="section__divider"
          style={{ margin: "100px auto 60px" }}
        />

        {/* More Projects Section */}
        {relatedProjectsData.length > 0 && (
          <section className="case-more-projects">
            <h2 className="case-section-title">More projects</h2>
            <div className="projects-grid">
              {relatedProjectsData.map((relProject, index) => (
                <ProjectCard
                  key={relProject.id}
                  project={relProject}
                  index={index}
                />
              ))}
            </div>
          </section>
        )}

        {/* Divider */}
        <hr className="section__divider" style={{ margin: "80px auto 60px" }} />

        {/* Get in touch section (simplified for this page) */}
        <section className="case-contact">
          <h2 className="case-section-title">Get in touch</h2>
          <div className="social-row case-socials">
            {/* WhatsApp */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.01 2.014c-5.502 0-9.982 4.48-9.982 9.982 0 1.761.458 3.486 1.328 5.006L2.014 22l5.127-1.345a9.92 9.92 0 0 0 4.87 1.272h.004c5.501 0 9.982-4.48 9.982-9.982 0-5.501-4.48-9.93-9.986-9.93Zm0 18.258h-.003c-1.492 0-2.955-.4-4.238-1.162l-.304-.18-3.15.826.84-3.072-.198-.314A8.293 8.293 0 0 1 3.684 12c0-4.582 3.73-8.311 8.315-8.311 4.586 0 8.315 3.729 8.315 8.311.01 4.582-3.72 8.272-8.305 8.272Zm4.563-6.236c-.25-.125-1.482-.732-1.713-.816-.23-.083-.4-.125-.568.125-.168.25-.648.816-.795.983-.146.166-.292.187-.542.062-.25-.125-1.057-.39-2.015-1.246-.745-.666-1.248-1.488-1.394-1.738-.146-.25-.015-.385.11-.51.112-.112.25-.291.375-.437.125-.145.166-.25.25-.416.083-.166.041-.312-.021-.437-.062-.125-.568-1.372-.777-1.879-.203-.493-.41-.425-.568-.433-.146-.008-.313-.01-.48-.01-.166 0-.437.062-.666.312-.229.25-.875.853-.875 2.08 0 1.228.895 2.414 1.02 2.58.125.166 1.761 2.686 4.266 3.766.597.258 1.063.411 1.427.527.6.19 1.147.163 1.574.1.48-.071 1.482-.606 1.691-1.192.208-.586.208-1.087.146-1.192-.062-.104-.23-.166-.48-.291Z" />
              </svg>
            </a>
            {/* Gmail */}
            <a href="mailto:bankolerichard@email.com" className="social-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm3.975-10.852a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
              </svg>
            </a>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
