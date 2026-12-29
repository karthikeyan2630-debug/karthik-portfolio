import { useEffect } from 'react';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="ed-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div className="ed-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="ed-modal-head">
          <div>
            <span className="ed-eyebrow">
              CASE STUDY · {project.num} / {project.tagline.toUpperCase()}
            </span>
            <h3 id="case-study-title" className="ed-modal-title">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            className="ed-modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={18} />
          </button>
        </div>

        <div className="ed-modal-screenshot">
          {project.screenshotUrl ? (
            <img
              src={project.screenshotUrl}
              alt={`${project.name} screenshot`}
              className="ed-project-img"
            />
          ) : (
            <div className="ed-screenshot-placeholder">
              <span className="ed-add-badge">{project.screenshotNote}</span>
            </div>
          )}
        </div>

        <div className="ed-modal-grid">
          <div>
            <span className="ed-meta-label">The Problem</span>
            <p className="ed-modal-text">{project.problem}</p>
          </div>
          <div>
            <span className="ed-meta-label">Architecture &amp; Contribution</span>
            <p className="ed-modal-text">{project.architectureNote}</p>
          </div>
        </div>

        <div className="ed-modal-section">
          <span className="ed-meta-label">My Role</span>
          <p className="ed-modal-text">{project.role}</p>
        </div>

        <div className="ed-modal-section">
          <span className="ed-meta-label">Key Features</span>
          <ul className="ed-feature-list">
            {project.keyFeatures.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </div>

        <div className="ed-modal-section">
          <span className="ed-meta-label">Stack</span>
          <div className="ed-tag-row">
            {project.technologies.map((tech) => (
              <span key={tech} className="ed-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="ed-modal-footer">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn-primary"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="ed-missing-note">{project.liveNote}</span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn-secondary"
            >
              <Code2 size={15} />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="ed-missing-note">{project.githubNote}</span>
          )}
        </div>
      </div>
    </div>
  );
}
