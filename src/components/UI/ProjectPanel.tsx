import { useEffect } from 'react';
import { X, ExternalLink, ArrowLeft } from 'lucide-react';
import { useExperienceStore } from '../../store/experienceStore';
import PopButton from './PopButton';

export default function ProjectPanel() {
  const selectedProject = useExperienceStore((s) => s.selectedProject);
  const closeProjectPresentation = useExperienceStore((s) => s.closeProjectPresentation);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        closeProjectPresentation();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, closeProjectPresentation]);

  if (!selectedProject) return null;

  return (
    <div
      className="project-panel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-presentation-title"
      onClick={closeProjectPresentation}
    >
      <div className="project-panel" onClick={(e) => e.stopPropagation()}>
        <PopButton
          variant="danger"
          size="sm"
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}
          onClick={closeProjectPresentation}
          aria-label="Back to gallery"
        >
          <X size={14} />
          <span>Close</span>
        </PopButton>

        <div className="room-overlay-eyebrow">
          Project {selectedProject.num} · {selectedProject.category}
        </div>
        <h2
          id="project-presentation-title"
          className="serif"
          style={{ fontSize: '1.9rem', marginBottom: '0.4rem' }}
        >
          {selectedProject.name}
        </h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '14px' }}>
          {selectedProject.shortDescription}
        </p>

        <div className="tag-list">
          {selectedProject.technologies.map((tech) => (
            <span key={tech} className="tag-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="screenshot-box">
          {selectedProject.screenshotUrl ? (
            <img src={selectedProject.screenshotUrl} alt={`${selectedProject.name} screenshot`} />
          ) : (
            <>
              <strong style={{ fontSize: '13px', color: 'var(--green)', marginBottom: '0.25rem' }}>
                Project Screenshot Slot
              </strong>
              <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                {selectedProject.screenshotPlaceholderNote}
              </span>
            </>
          )}
        </div>

        <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green)' }}>
              Problem
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>{selectedProject.problem}</p>
          </div>
          <div>
            <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green)' }}>
              Solution
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>{selectedProject.solution}</p>
          </div>
          <div>
            <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green)' }}>
              My Contribution
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>{selectedProject.contribution}</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <PopButton variant="emerald" size="md" onClick={closeProjectPresentation}>
            <ArrowLeft size={14} />
            <span>Back to Village</span>
          </PopButton>

          {selectedProject.liveUrl && (
            <a
              href={selectedProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pop-btn pop-btn--gold pop-btn--md"
            >
              <span>Visit Project</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
