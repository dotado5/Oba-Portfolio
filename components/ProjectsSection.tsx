import { MAIN_PROJECTS, OTHER_PROJECTS } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import OtherProjectCard from "@/components/OtherProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="section projects-section">
      {/* ── Main projects ── */}
      <h2 className="section__heading">Projects and Case study</h2>

      <div className="projects-grid">
        {MAIN_PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="section__cta-row">
        <a id="projects-contact-btn" href="#contact" className="btn-primary">
          Contact me
        </a>
      </div>

      {/* Divider */}
      <hr className="section__divider" />

      {/* ── Other projects ── */}
      <h2 className="section__heading">Other projects</h2>

      <div className="other-projects-row">
        {OTHER_PROJECTS.map((project) => (
          <OtherProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="section__cta-row">
        <a id="other-projects-contact-btn" href="#contact" className="btn-primary">
          Contact me
        </a>
      </div>
    </section>
  );
}
