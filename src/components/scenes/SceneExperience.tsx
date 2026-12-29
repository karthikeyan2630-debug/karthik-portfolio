import { useState } from 'react';
import {
  EXPERIENCE_TIMELINE,
  PORTFOLIO_PROJECTS,
  TOOLS_LIST,
} from '../../data/portfolio';
import SceneDecor from '../SceneDecor';

export default function SceneExperience() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const matchesTool = (technologies: string[]) => {
    if (!selectedTool) return false;
    const target = selectedTool.toLowerCase();
    return technologies.some((t) => {
      const low = t.toLowerCase();
      return low === target || low.includes(target) || target.includes(low);
    });
  };

  return (
    <div className="zi-scene-inner zi-exp-layout">
      <SceneDecor />
      <div className="zi-exp-header">
        <p className="zi-eyebrow zi-reveal-item">06 / EXPERIENCE &amp; TOOLS</p>
        <h2 className="zi-section-title zi-reveal-line">Where I&apos;ve worked &amp; what I use.</h2>
      </div>

      <div className="zi-exp-grid">
        <div className="zi-timeline">
          <span className="zi-label">Timeline</span>
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.organization} className="zi-timeline-item">
              <span className="zi-year">{item.year}</span>
              <div>
                <strong>
                  {item.role} — {item.organization}
                </strong>
                <span className="zi-location">{item.location}</span>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="zi-tools-col">
          <div className="zi-tools-head">
            <span className="zi-label">Tools (select to highlight projects)</span>
            {selectedTool && (
              <button
                type="button"
                className="zi-clear-btn"
                onClick={() => setSelectedTool(null)}
              >
                Clear
              </button>
            )}
          </div>

          <div className="zi-tools-wrap" role="group" aria-label="Filter projects by tool">
            {TOOLS_LIST.map((tool) => {
              const active = selectedTool === tool;
              return (
                <button
                  key={tool}
                  type="button"
                  aria-pressed={active}
                  className={`zi-tool-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedTool(active ? null : tool)}
                >
                  {tool}
                </button>
              );
            })}
          </div>

          <div className="zi-highlight-projects">
            {PORTFOLIO_PROJECTS.map((proj) => {
              const isHighlighted = matchesTool(proj.technologies);
              const isDimmed = selectedTool !== null && !isHighlighted;
              return (
                <div
                  key={proj.id}
                  className={`zi-mini-proj ${isHighlighted ? 'is-highlighted' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                >
                  <strong>{proj.name}</strong>
                  <span>{proj.technologies.join(' · ')}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
