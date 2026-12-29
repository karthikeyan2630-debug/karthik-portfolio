import { useState } from 'react';
import { ArrowUpRight, BookOpen, Code2 } from 'lucide-react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/portfolio';
import CaseStudyModal from './CaseStudyModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  return (
    <section id="work" className="ed-section ed-reveal">
      <div className="ed-container">
        <div className="ed-section-head">
          <div className="ed-eyebrow">SELECTED WORK</div>
          <h2 className="ed-section-title">Featured Projects</h2>
          <p className="ed-section-sub">
            SaaS platforms, AI-powered systems, and modern web applications engineered for clarity and scale.
          </p>
        </div>

        <div className="ed-projects-grid">
          {FEATURED_PROJECTS.map((project) => (
            <article key={project.id} className="ed-project-card">
              <div className="ed-project-media">
                {project.screenshotUrl ? (
                  <img
                    src={project.screenshotUrl}
                    alt={`${project.name} — ${project.tagline}`}
                    className="ed-project-img"
                    loading="lazy"
                  />
                ) : (
                  <div className="ed-screenshot-placeholder">
                    <span className="ed-add-badge">{project.screenshotNote}</span>
                  </div>
                )}
              </div>

              <div className="ed-project-body">
                <div className="ed-project-top">
                  <span className="ed-project-num">{project.num}</span>
                  <span className="ed-project-tagline">{project.tagline}</span>
                </div>

                <h3 className="ed-project-title">{project.name}</h3>
                <p className="ed-project-desc">{project.shortDescription}</p>

                <div className="ed-project-meta">
                  <span className="ed-meta-label">Role &amp; Contribution</span>
                  <p className="ed-meta-value">{project.role}</p>
                </div>

                <div className="ed-project-meta">
                  <span className="ed-meta-label">Key Features</span>
                  <ul className="ed-feature-list">
                    {project.keyFeatures.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="ed-tag-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="ed-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="ed-project-links">
                  <button
                    type="button"
                    className="ed-btn-primary ed-btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <BookOpen size={14} />
                    <span>Case Study</span>
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn-secondary ed-btn-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="ed-missing-note">{project.liveNote}</span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn-secondary ed-btn-sm"
                    >
                      <Code2 size={14} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="ed-missing-note">{project.githubNote}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
