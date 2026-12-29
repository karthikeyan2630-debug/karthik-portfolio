import { PROFILE } from '../../data/portfolio';
import { LaptopFrame } from '../DeviceFrames';

interface SceneHeroProps {
  onSkipToWork: () => void;
}

export default function SceneHero({ onSkipToWork }: SceneHeroProps) {
  const letters = PROFILE.shortName.split('');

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
          <p className="zi-eyebrow zi-reveal-item">01 / INTRODUCTION</p>
          <h1 className="zi-hero-headline zi-reveal-line">{PROFILE.headline}</h1>
          <p className="zi-hero-about zi-reveal-item">{PROFILE.aboutLine}</p>
          <div className="zi-hero-actions zi-reveal-item">
            <button type="button" className="zi-btn-primary" onClick={onSkipToWork}>
              Scroll or skip to work
            </button>
          </div>
        </div>

        <div className="zi-hero-visual">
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
