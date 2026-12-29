import { ArrowLeft, ExternalLink } from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  HALL_INTERACTIONS,
  PROJECTS,
} from '../../data/projects';
import ContactForm from './ContactForm';
import PopButton from './PopButton';

interface Fallback2DProps {
  onBackToVillage?: () => void;
}

export default function Fallback2D({ onBackToVillage }: Fallback2DProps) {
  return (
    <div className="fallback-2d">
      <div className="fallback-container">
        {onBackToVillage && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <PopButton variant="gold" size="sm" onClick={onBackToVillage}>
              <ArrowLeft size={14} />
              <span>Back to Village</span>
            </PopButton>
            <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              One-Page Overview · /overview
            </span>
          </div>
        )}

        <section className="fallback-section">
          <div className="room-overlay-eyebrow">
            {DEVELOPER_PROFILE.role} · {DEVELOPER_PROFILE.location}
          </div>
          <h1 className="serif" style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>
            {DEVELOPER_PROFILE.name}
          </h1>
          <p style={{ color: 'var(--ink-muted)', maxWidth: '60ch', marginBottom: '1rem' }}>
            {DEVELOPER_PROFILE.introQuote}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href={DEVELOPER_PROFILE.github} target="_blank" rel="noopener noreferrer" className="pop-btn pop-btn--wood pop-btn--sm">
              <span>GitHub</span>
              <ExternalLink size={13} />
            </a>
            <a href={DEVELOPER_PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="pop-btn pop-btn--wood pop-btn--sm">
              <span>LinkedIn</span>
              <ExternalLink size={13} />
            </a>
            <a href={DEVELOPER_PROFILE.resumeUrl} download className="pop-btn pop-btn--emerald pop-btn--sm">
              Download Resume
            </a>
          </div>
        </section>

        <section className="fallback-section">
          <div className="room-overlay-eyebrow">Project Exhibition</div>
          <h2 className="serif" style={{ fontSize: '1.7rem', marginBottom: '1rem' }}>
            Featured Projects
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '1.25rem',
                }}
              >
                <div style={{ fontSize: '11px', color: 'var(--green)', fontWeight: 600 }}>
                  {project.num} · {project.category}
                </div>
                <h3 className="serif" style={{ fontSize: '1.35rem', margin: '0.25rem 0' }}>
                  {project.name}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginBottom: '0.75rem' }}>
                  {project.shortDescription}
                </p>
                <div className="tag-list" style={{ margin: 0 }}>
                  {project.technologies.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="fallback-section">
          <div className="room-overlay-eyebrow">Capabilities &amp; Journey</div>
          <h2 className="serif" style={{ fontSize: '1.7rem', marginBottom: '1rem' }}>
            Skills &amp; Experience
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {Object.values(HALL_INTERACTIONS).map((info) => (
              <div key={info.id}>
                <h3 style={{ fontSize: '14px', fontWeight: 600 }}>{info.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>{info.body}</p>
                {info.items && (
                  <ul style={{ paddingLeft: '1.2rem', fontSize: '12px', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                    {info.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="fallback-section">
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
