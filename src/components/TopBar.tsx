import { Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface TopBarProps {
  progress: number;
  darkScene: boolean;
  activeScene: number;
  onGoTop: () => void;
  onSkipToWork: () => void;
  onGoExperience: () => void;
  onGoContact: () => void;
}

export default function TopBar({
  progress,
  darkScene,
  activeScene,
  onGoTop,
  onSkipToWork,
  onGoExperience,
  onGoContact,
}: TopBarProps) {
  return (
    <header className={`zi-topbar ${darkScene ? 'is-dark' : ''}`}>
      <div className="zi-topbar-inner">
        <button type="button" className="zi-brand" onClick={onGoTop}>
          <span className="zi-brand-mark" aria-hidden="true">
            K
          </span>
          <span>Karthikeyan</span>
        </button>

        <nav className="zi-nav" aria-label="Primary navigation">
          <button
            type="button"
            className={`zi-nav-link ${activeScene === 0 ? 'is-current' : ''}`}
            onClick={onGoTop}
          >
            Home
          </button>
          <button
            type="button"
            className={`zi-nav-link ${activeScene >= 1 && activeScene <= 4 ? 'is-current' : ''}`}
            onClick={onSkipToWork}
          >
            Projects
          </button>
          <button
            type="button"
            className={`zi-nav-link ${activeScene === 5 ? 'is-current' : ''}`}
            onClick={onGoExperience}
          >
            Skills
          </button>
          <a href={PROFILE.resumeUrl} download className="zi-nav-link">
            Resume
          </a>
          <button type="button" className="zi-nav-link zi-nav-cta" onClick={onGoContact}>
            <Send size={13} />
            <span>Contact</span>
          </button>
        </nav>
      </div>

      <div className="zi-progress-track" aria-hidden="true">
        <div
          className="zi-progress-fill"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress))})` }}
        />
      </div>
    </header>
  );
}
