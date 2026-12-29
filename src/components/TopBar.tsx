import { useState } from 'react';
import { Menu, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface TopBarProps {
  progress: number;
  darkScene: boolean;
  activeScene: number;
  onGoTop: () => void;
  onGoAbout: () => void;
  onSkipToWork: () => void;
  onGoExperience: () => void;
  onGoContact: () => void;
}

export default function TopBar({
  progress,
  darkScene,
  activeScene,
  onGoTop,
  onGoAbout,
  onSkipToWork,
  onGoExperience,
  onGoContact,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navAndClose = (fn: () => void) => {
    setMenuOpen(false);
    fn();
  };

  return (
    <header className={`zi-topbar ${darkScene ? 'is-dark' : ''}`}>
      <div className="zi-topbar-inner">
        <button type="button" className="zi-brand" onClick={() => navAndClose(onGoTop)}>
          <svg className="zi-brand-svg" width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="kLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#35D5F2" />
                <stop offset="50%" stopColor="#258BFF" />
                <stop offset="100%" stopColor="#873BFF" />
              </linearGradient>
            </defs>
            <path
              d="M5 4H10.5L9.5 13L18.5 4H25L15 14L23.5 24H17L9.5 15.5L8.5 24H3L5 4Z"
              fill="url(#kLogoGrad)"
            />
          </svg>
          <span>Karthikeyan</span>
        </button>

        <nav className="zi-nav" aria-label="Primary navigation">
          <div className="zi-nav-links">
            <button
              type="button"
              className={`zi-nav-link ${activeScene === 0 ? 'is-current' : ''}`}
              onClick={() => navAndClose(onGoTop)}
            >
              Home
            </button>
            <button
              type="button"
              className="zi-nav-link"
              onClick={() => navAndClose(onGoAbout)}
            >
              About
            </button>
            <button
              type="button"
              className={`zi-nav-link ${activeScene >= 1 && activeScene <= 4 ? 'is-current' : ''}`}
              onClick={() => navAndClose(onSkipToWork)}
            >
              Projects
            </button>
            <button
              type="button"
              className={`zi-nav-link ${activeScene === 5 ? 'is-current' : ''}`}
              onClick={() => navAndClose(onGoExperience)}
            >
              Skills
            </button>
            <a href={PROFILE.resumeUrl} download className="zi-nav-link">
              Resume
            </a>
          </div>

          <button
            type="button"
            className="zi-nav-link zi-nav-cta"
            onClick={() => navAndClose(onGoContact)}
          >
            <Send size={13} />
            <span>Contact</span>
          </button>

          <button
            type="button"
            className="zi-menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div className="zi-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <button type="button" className="zi-mobile-link" onClick={() => navAndClose(onGoTop)}>
            Home
          </button>
          <button type="button" className="zi-mobile-link" onClick={() => navAndClose(onGoAbout)}>
            About
          </button>
          <button type="button" className="zi-mobile-link" onClick={() => navAndClose(onSkipToWork)}>
            Projects
          </button>
          <button type="button" className="zi-mobile-link" onClick={() => navAndClose(onGoExperience)}>
            Skills
          </button>
          <a
            href={PROFILE.resumeUrl}
            download
            className="zi-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </a>
        </div>
      )}

      <div className="zi-progress-track" aria-hidden="true">
        <div
          className="zi-progress-fill"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress))})` }}
        />
      </div>
    </header>
  );
}
