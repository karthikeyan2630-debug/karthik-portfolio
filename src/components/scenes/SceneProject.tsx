import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '../../data/portfolio';
import { LaptopFrame, PhoneFrame } from '../DeviceFrames';
import SceneDecor from '../SceneDecor';

interface SceneProjectProps {
  project: PortfolioProject;
  indexLabel: string;
  showPhone?: boolean;
  showHowBuiltCard?: boolean;
  fromCodeWindow?: boolean;
}

export default function SceneProject({
  project,
  indexLabel,
  showPhone = false,
  showHowBuiltCard = false,
  fromCodeWindow = false,
}: SceneProjectProps) {
  return (
    <div className="zi-scene-inner zi-project-layout">
      <SceneDecor />
      <div className="zi-project-header">
        <div>
          <p className="zi-eyebrow zi-reveal-item">
            {indexLabel} / {project.category.toUpperCase()}
          </p>
          <h2 className="zi-project-title zi-reveal-line">{project.name}</h2>
        </div>

        <div className="zi-project-links zi-reveal-item">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="zi-link-pill"
            >
              <span>Live site</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="zi-missing-pill">{project.liveNote || '[ADD: live URL]'}</span>
          )}

          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="zi-link-pill"
            >
              <span>Code</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="zi-missing-pill">{project.codeNote || '[ADD: code URL]'}</span>
          )}
        </div>
      </div>

      <div className="zi-project-grid">
        <div className="zi-project-story">
          <div className="zi-story-block zi-stagger-item">
            <span className="zi-label">Problem</span>
            <p>{project.problem}</p>
          </div>
          <div className="zi-story-block zi-stagger-item">
            <span className="zi-label">What I built</span>
            <p>{project.built}</p>
          </div>
          <div className="zi-tech-row zi-stagger-item">
            {project.technologies.map((tech) => (
              <span key={tech} className="zi-tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="zi-project-devices">
          {fromCodeWindow ? (
            <div className="zi-code-shell">
              <div className="zi-code-bar">
                <span className="zi-dot" />
                <span className="zi-dot" />
                <span className="zi-dot" />
                <span className="zi-code-title">business-management-system / portal</span>
              </div>
              <LaptopFrame
                size="lg"
                screenshotUrl={project.screenshotUrl}
                alt={`${project.name} screenshot`}
                missingNote={project.screenshotNote}
              />
            </div>
          ) : (
            <LaptopFrame
              size="lg"
              screenshotUrl={project.screenshotUrl}
              alt={`${project.name} desktop screenshot`}
              missingNote={project.screenshotNote}
            />
          )}

          {showHowBuiltCard && (
            <div className="zi-how-built-card" data-zoom-target="how-built-card">
              <span className="zi-how-built-eyebrow">ARCHITECTURE</span>
              <strong>How it&apos;s built</strong>
              <small>Scroll to inspect layers →</small>
            </div>
          )}

          {showPhone && (
            <div className="zi-phone-anchor" data-zoom-target="project1-phone">
              <PhoneFrame
                screenshotUrl={project.mobileScreenshotUrl}
                alt={`${project.name} mobile view — transitions to Bingo-AI`}
                missingNote="[ADD: mobile screenshot]"
              >
                <div className="zi-mini-screen-label">
                  <span>Next · Bingo-AI</span>
                </div>
              </PhoneFrame>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
