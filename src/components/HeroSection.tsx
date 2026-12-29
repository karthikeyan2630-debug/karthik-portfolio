import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="ed-hero">
      <div className="ed-hero-bg-word" aria-hidden="true">
        {PROFILE.backdropName}
      </div>

      <div className="ed-container ed-hero-grid">
        <div className="ed-hero-copy">
          <div className="ed-eyebrow">FULL-STACK DEVELOPER · TAMIL NADU, INDIA</div>
          <h1 className="ed-hero-title">{PROFILE.heroHeading}</h1>
          <p className="ed-hero-sub">{PROFILE.heroSubtitle}</p>

          <div className="ed-hero-actions">
            <button
              type="button"
              className="ed-btn-primary"
              onClick={() => scrollTo('work')}
            >
              <span>Explore My Work</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="ed-btn-secondary"
              onClick={() => scrollTo('contact')}
            >
              Let&apos;s Connect
            </button>
          </div>
        </div>

        <div className="ed-hero-portrait-col">
          <div className="ed-portrait-frame">
            <img
              src={PROFILE.photoUrl}
              alt={`${PROFILE.fullName} — Full-Stack Developer`}
              className="ed-portrait-img"
            />
          </div>

          <div className="ed-floating-labels" aria-label="Core technologies">
            {PROFILE.floatingLabels.map((label, idx) => (
              <span
                key={label}
                className={`ed-float-pill ed-float-pill--${idx + 1}`}
              >
                <span className="ed-float-dot" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
