import { useRef, type MouseEvent } from 'react';
import { PROFILE } from '../../data/portfolio';
import { LaptopFrame } from '../DeviceFrames';

interface SceneHeroProps {
  onSkipToWork: () => void;
}

export default function SceneHero({ onSkipToWork }: SceneHeroProps) {
  const letters = PROFILE.shortName.split('');
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMagneticMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const resetMagnetic = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div className="zi-scene-inner zi-hero-layout">
      <div className="zi-hero-backdrop" aria-hidden="true">
        {letters.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="zi-hero-letter"
            style={{ animationDelay: `${idx * 70}ms` }}
          >
            {char}
          </span>
        ))}
      </div>

      <div className="zi-hero-grid">
        <div className="zi-hero-copy">
          <p className="zi-eyebrow zi-badge-pill zi-reveal-item">01 / CREATIVE WEB DEVELOPER</p>
          <h1 className="zi-hero-headline zi-reveal-line">
            I build websites in{' '}
            <span className="zi-text-highlight">React and TypeScript.</span>
          </h1>
          <p className="zi-hero-about zi-reveal-item">{PROFILE.aboutLine}</p>
          <div className="zi-hero-actions zi-reveal-item">
            <button
              ref={btnRef}
              type="button"
              className="zi-btn-primary zi-magnetic-btn"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              onClick={onSkipToWork}
            >
              Scroll or skip to work →
            </button>
          </div>
        </div>

        <div className="zi-hero-visual">
          <div className="zi-float-orb zi-float-orb--1" aria-hidden="true" />
          <div className="zi-float-ring" aria-hidden="true" />

          <div className="zi-portrait-wrap zi-portrait-enter">
            <img
              src={PROFILE.photoUrl}
              alt={`${PROFILE.name} portrait`}
              className="zi-portrait-img"
            />
          </div>

          <div className="zi-hero-laptop-anchor" data-zoom-target="hero-laptop">
            <LaptopFrame
              size="sm"
              alt="BILZET preview inside laptop"
              missingNote="[ADD: BILZET preview]"
            >
              <div className="zi-mini-screen-label">
                <span>01 · BILZET</span>
                <small>Zoom in →</small>
              </div>
            </LaptopFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
