import { PROFILE } from '../data/portfolio';

interface TopBarProps {
  progress: number;
  darkScene: boolean;
  onGoTop: () => void;
  onSkipToWork: () => void;
  onGoContact: () => void;
}

export default function TopBar({
  progress,
  darkScene,
  onGoTop,
  onSkipToWork,
  onGoContact,
}: TopBarProps) {
  return (
    <header className={`zi-topbar ${darkScene ? 'is-dark' : ''}`}>
      <div className="zi-topbar-inner">
        <button type="button" className="zi-brand" onClick={onGoTop}>
          Karthikeyan
        </button>

        <nav className="zi-nav" aria-label="Primary navigation">
          <button type="button" className="zi-nav-link" onClick={onSkipToWork}>
            Skip to work
          </button>
          <a
            href={PROFILE.resumeUrl}
            download
            className="zi-nav-link"
          >
            Resume
          </a>
          <button type="button" className="zi-nav-link zi-nav-cta" onClick={onGoContact}>
            Contact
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
