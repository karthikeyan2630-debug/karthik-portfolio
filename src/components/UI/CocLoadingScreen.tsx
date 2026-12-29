import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';
import PopButton from './PopButton';

const LOADING_TIPS = [
  'Tip: Click any building in the village to inspect Projects, Skills, Experience, or Contact.',
  'Tip: Prefer a quick read? Click "Skip the game" for the one-page overview.',
  'Tip: Switch between Home Village, Builder Base, and Clan Capital below.',
];

const PRELOAD_IMAGES = [
  '/images/coc/loading-clean.jpg',
  '/images/coc/home-clean.jpg',
  '/images/coc/builder-clean.jpg',
  '/images/coc/capital-clean.jpg',
];

export default function CocLoadingScreen({
  onComplete,
  onSkipGame,
}: {
  onComplete: () => void;
  onSkipGame: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const tipTimer = setInterval(() => {
      setTipIndex((i) => (i + 1) % LOADING_TIPS.length);
    }, 1200);

    const start = performance.now();
    const duration = 2000;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFadingOut(true);
        setTimeout(onComplete, 420);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(tipTimer);
    };
  }, [onComplete]);

  return (
    <div className={`coc-splash ${fadingOut ? 'fade-out' : ''}`} role="status" aria-live="polite">
      <img
        src="/images/coc/loading-clean.jpg"
        alt="KARTHIK.studio village loading artwork"
        className="coc-splash-photo"
      />
      <div className="coc-splash-scrim" />

      <div className="coc-splash-top">
        <div className="coc-shield-badge">
          <Shield size={40} color="#1b1410" fill="#f5c542" />
        </div>
        <h1 className="coc-splash-title">
          KARTHIK<span>.studio</span>
        </h1>
        <div className="coc-splash-badge">REACT &amp; TYPESCRIPT WEB DEVELOPER</div>
      </div>

      <div className="coc-loader-box">
        <div className="coc-loading-heading">
          {progress < 100 ? 'Loading Village...' : 'Entering Village...'}
        </div>
        <div className="coc-progress-track">
          <div className="coc-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="coc-tip">{LOADING_TIPS[tipIndex]}</p>
        <div style={{ marginTop: '1rem' }}>
          <PopButton variant="wood" size="sm" onClick={onSkipGame}>
            Skip the game
          </PopButton>
        </div>
      </div>
    </div>
  );
}
