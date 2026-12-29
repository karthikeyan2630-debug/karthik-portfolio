import { Pause, Play, SkipForward } from 'lucide-react';
import PopButton from './PopButton';
import { TOUR_STOPS } from '../../data/tourStops';

interface TourOverlayProps {
  elapsedSec: number;
  totalSec: number;
  paused: boolean;
  currentStopIndex: number;
  onTogglePause: () => void;
  onSkip: () => void;
  onSelectStop: (index: number) => void;
}

export default function TourOverlay({
  elapsedSec,
  totalSec,
  paused,
  currentStopIndex,
  onTogglePause,
  onSkip,
  onSelectStop,
}: TourOverlayProps) {
  const stop = TOUR_STOPS[currentStopIndex] ?? TOUR_STOPS[0];
  const progressPct = Math.min(100, (elapsedSec / totalSec) * 100);
  const remainingSec = Math.max(0, Math.ceil(totalSec - elapsedSec));

  return (
    <div
      className="coc-tour-overlay"
      role="region"
      aria-label="30-second guided village tour"
      aria-live="polite"
    >
      <div className="coc-tour-card">
        <div className="coc-tour-head">
          <span className="coc-tour-badge">GUIDED TOUR · {remainingSec}s LEFT</span>
          <div className="coc-tour-steps" role="tablist" aria-label="Tour stops">
            {TOUR_STOPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === currentStopIndex}
                className={`coc-tour-step-dot ${idx === currentStopIndex ? 'active' : idx < currentStopIndex ? 'done' : ''}`}
                onClick={() => onSelectStop(idx)}
                title={s.title}
                aria-label={s.title}
              />
            ))}
          </div>
        </div>

        <h3 className="coc-tour-title">{stop.title}</h3>
        <p className="coc-tour-caption">{stop.caption}</p>

        <div className="coc-tour-bar" aria-hidden="true">
          <div className="coc-tour-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="coc-tour-actions">
          <PopButton
            variant={paused ? 'emerald' : 'gold'}
            size="sm"
            onClick={onTogglePause}
            aria-label={paused ? 'Resume tour' : 'Pause tour'}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </PopButton>
          <PopButton
            variant="wood"
            size="sm"
            onClick={onSkip}
            aria-label="Skip guided tour"
          >
            <SkipForward size={14} />
            <span>Skip Tour</span>
          </PopButton>
        </div>
      </div>
    </div>
  );
}
