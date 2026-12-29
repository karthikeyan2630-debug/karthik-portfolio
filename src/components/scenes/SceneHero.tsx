import { useRef, type MouseEvent } from 'react';
import { Code2, Download, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface SceneHeroProps {
  onSkipToWork: () => void;
  onGoSkills: () => void;
}

function ReactAtomIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.7" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

export default function SceneHero({ onSkipToWork, onGoSkills }: SceneHeroProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMagneticMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const resetMagnetic = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div className="zi-scene-inner zi-hero-layout">
      {/* Crisp dotted matrix accents */}
      <div className="zi-dot-matrix zi-dot-matrix--top" aria-hidden="true" />
      <div className="zi-dot-matrix zi-dot-matrix--left" aria-hidden="true" />
      <div className="zi-dot-matrix zi-dot-matrix--right" aria-hidden="true" />

      <div className="zi-hero-grid">
        <div className="zi-hero-copy">
          <p className="zi-eyebrow zi-badge-pill zi-reveal-item">
            <span className="zi-badge-dot" aria-hidden="true" />
            01 / INTRODUCTION
          </p>

          <h1 className="zi-hero-headline zi-reveal-line">
            <span className="zi-headline-row zi-headline-row--nowrap">
              <span>I build websites in</span>
              <svg className="zi-spark-strokes" viewBox="0 0 36 32" fill="none" aria-hidden="true">
                <path
                  d="M6 22L10 6M15 24L25 12M19 29L33 25"
                  stroke="#FFB547"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="zi-headline-row">
              <span className="zi-pill-word zi-pill-word--blue">
                <ReactAtomIcon size={28} />
                <span>React</span>
              </span>
              <span>and</span>
            </span>
            <span className="zi-headline-row">
              <span className="zi-pill-word zi-pill-word--purple">
                <span className="zi-ts-mini">TS</span>
                <span>TypeScript.</span>
              </span>
            </span>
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
              <Code2 size={16} />
              <span>View My Work</span>
            </button>

            <a href={PROFILE.resumeUrl} download className="zi-btn-secondary">
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="zi-hero-skill-row zi-reveal-item">
            <span className="zi-skill-chip">
              <ReactAtomIcon size={14} />
              React
            </span>
            <span className="zi-skill-chip">
              <span className="zi-chip-badge zi-chip-badge--blue">TS</span>
              TypeScript
            </span>
            <span className="zi-skill-chip">
              <span className="zi-chip-badge zi-chip-badge--amber">JS</span>
              JavaScript
            </span>
            <span className="zi-skill-chip">
              <span className="zi-chip-badge zi-chip-badge--purple">N</span>
              Node.js
            </span>
            <button type="button" className="zi-skill-chip zi-skill-chip--more" onClick={onGoSkills}>
              + More
            </button>
          </div>
        </div>

        {/* Right visual matching exact reference composition */}
        <div className="zi-hero-visual">
          <div className="zi-dotted-halo" aria-hidden="true" />
          <div className="zi-portrait-blob" aria-hidden="true" />

          {/* Second yellow spark strokes top-left of portrait */}
          <svg className="zi-spark-head" viewBox="0 0 42 36" fill="none" aria-hidden="true">
            <path
              d="M20 4L28 16M8 15L22 22M6 29L19 28"
              stroke="#FFB547"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </svg>

          {/* Back arc of tilted 3D orbital ellipse with emissive glow */}
          <svg className="zi-orbit-svg zi-orbit-back" viewBox="0 0 540 360" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="orbitGradBack" x1="0%" y1="70%" x2="100%" y2="25%">
                <stop offset="0%" stopColor="#873BFF" />
                <stop offset="50%" stopColor="#258BFF" />
                <stop offset="100%" stopColor="#35D5F2" />
              </linearGradient>
              <filter id="orbitEmissive" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 46 254 A 232 74 -17 0 1 492 118"
              stroke="url(#orbitGradBack)"
              strokeWidth="4.5"
              strokeLinecap="round"
              filter="url(#orbitEmissive)"
              opacity="0.78"
            />
          </svg>

          {/* Curved purple arrow + 3D tilted mini laptop */}
          <svg className="zi-curly-arrow" viewBox="0 0 60 44" fill="none" aria-hidden="true">
            <path
              d="M6 12 C 18 4, 24 22, 16 24 C 10 25, 12 12, 26 14 C 38 16, 46 24, 52 34 M44 33 L53 35 L54 26"
              stroke="#873BFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Isometric 3D tilted mini laptop */}
          <svg className="zi-float-mini-laptop" viewBox="0 0 110 86" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="miniScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#261F58" />
                <stop offset="100%" stopColor="#161236" />
              </linearGradient>
              <linearGradient id="miniDeckGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F0EBFF" />
                <stop offset="100%" stopColor="#C3B6FF" />
              </linearGradient>
            </defs>
            <g transform="rotate(-11 55 43)">
              <rect x="18" y="8" width="68" height="46" rx="6" fill="url(#miniScreenGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="52" y="36" textAnchor="middle" fill="#8CD7FF" fontSize="16" fontWeight="800" fontFamily="DM Mono, monospace">&lt;/&gt;</text>
              <polygon points="18,54 86,54 98,70 10,70" fill="url(#miniDeckGrad)" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
              <line x1="24" y1="60" x2="82" y2="60" stroke="#9B8CE8" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
              <line x1="20" y1="65" x2="86" y2="65" stroke="#9B8CE8" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
            </g>
          </svg>

          <div className="zi-portrait-wrap zi-portrait-enter">
            <img
              src={PROFILE.photoUrl}
              alt={`${PROFILE.name} portrait`}
              className="zi-portrait-img"
            />
          </div>

          {/* Front arc of tilted 3D orbital ellipse */}
          <svg className="zi-orbit-svg zi-orbit-front" viewBox="0 0 540 360" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="orbitGradFront" x1="0%" y1="70%" x2="100%" y2="25%">
                <stop offset="0%" stopColor="#873BFF" />
                <stop offset="48%" stopColor="#258BFF" />
                <stop offset="100%" stopColor="#35D5F2" />
              </linearGradient>
            </defs>
            <path
              d="M 492 118 A 232 74 -17 0 1 46 254"
              stroke="url(#orbitGradFront)"
              strokeWidth="5.2"
              strokeLinecap="round"
              filter="url(#orbitEmissive)"
            />
          </svg>

          {/* Floating 3D-style icon tiles */}
          <div className="zi-float-tile zi-float-tile--code" aria-hidden="true">
            <span>&lt;/&gt;</span>
          </div>
          <div className="zi-float-tile zi-float-tile--ts" aria-hidden="true">
            <span>TS</span>
          </div>
          <div className="zi-float-tile zi-float-tile--react" aria-hidden="true">
            <ReactAtomIcon size={32} />
          </div>

          {/* Yellow 4-point sparkles */}
          <span className="zi-star zi-star--1" aria-hidden="true">✦</span>
          <span className="zi-star zi-star--2" aria-hidden="true">✦</span>

          {/* Bottom-right BILZET preview card (Zoom In target) */}
          <button
            type="button"
            className="zi-bilzet-float-card"
            data-zoom-target="hero-laptop"
            onClick={onSkipToWork}
          >
            <div className="zi-bilzet-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="zi-bilzet-inner">
              <div className="zi-bilzet-card-body">
                <strong>01 · BILZET</strong>
                <span className="zi-live-pill">
                  <i aria-hidden="true" />
                  In Progress
                </span>
                <ArrowUpRight size={15} className="zi-bilzet-arrow" />
              </div>
              <div className="zi-bilzet-bar" aria-hidden="true">
                <div className="zi-bilzet-bar-fill" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
