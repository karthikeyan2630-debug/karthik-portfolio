import { useEffect, useState } from 'react';
import { Swords, SkipForward, X, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import PopButton from './PopButton';

interface ProblemScenario {
  id: string;
  title: string;
  symptom: string;
  troops: Array<{ name: string; role: string }>;
  matchedProjectId: string | null;
  fallbackHeadline: string;
  fallbackDetail: string;
}

const PROBLEM_SCENARIOS: ProblemScenario[] = [
  {
    id: 'slow-website',
    title: 'Slow, Cluttered Website',
    symptom: 'Visitors leave before understanding your product or service.',
    troops: [
      { name: 'React', role: 'Modular UI' },
      { name: 'TypeScript', role: 'Type Safety' },
      { name: 'Web Performance', role: 'Fast Load' },
      { name: 'Modern CSS', role: 'Clean Hierarchy' },
    ],
    matchedProjectId: 'bilzet',
    fallbackHeadline: '',
    fallbackDetail: '',
  },
  {
    id: 'manual-ops',
    title: 'Manual Records & Spreadsheets',
    symptom: 'Disconnected data slows down billing, reporting, and daily operations.',
    troops: [
      { name: 'PHP', role: 'Server Logic' },
      { name: 'MySQL', role: 'Structured DB' },
      { name: 'HTML5', role: 'Portal Views' },
      { name: 'CSS3', role: 'Responsive Forms' },
    ],
    matchedProjectId: 'business-management-system',
    fallbackHeadline: '',
    fallbackDetail: '',
  },
  {
    id: 'smart-monitoring',
    title: 'No Live Monitoring or Insights',
    symptom: 'Hard to track schedules, collections, or field metrics in real time.',
    troops: [
      { name: 'JavaScript', role: 'Live Logic' },
      { name: 'AI Concepts', role: 'Smart Insights' },
      { name: 'HTML5', role: 'Dashboard UI' },
      { name: 'CSS3', role: 'Visual Clarity' },
    ],
    matchedProjectId: 'bingo-ai',
    fallbackHeadline: '',
    fallbackDetail: '',
  },
  {
    id: 'custom-3d-app',
    title: 'Interactive 3D or Custom Web App',
    symptom: 'You need a unique, interactive web experience tailored to your brand.',
    troops: [
      { name: 'React', role: 'App Architecture' },
      { name: 'TypeScript', role: 'Reliability' },
      { name: 'Three.js', role: '3D WebGL' },
      { name: 'GSAP', role: 'Smooth Motion' },
      { name: 'Node.js', role: 'API Backend' },
      { name: 'Zod', role: 'Validation' },
    ],
    matchedProjectId: null,
    fallbackHeadline: 'No single past project matches this exact brief — here are the skills I deploy for it:',
    fallbackDetail:
      'Because this is a custom build, I combine my full-stack and interactive 3D toolkit to engineer it from scratch.',
  },
];

interface AttackModeModalProps {
  onClose: () => void;
  onInspectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
}

export default function AttackModeModal({
  onClose,
  onInspectProject,
  onOpenContact,
}: AttackModeModalProps) {
  const [selected, setSelected] = useState<ProblemScenario | null>(null);
  const [phase, setPhase] = useState<'pick' | 'attacking' | 'result'>('pick');
  const [hp, setHp] = useState(100);
  const [activeWave, setActiveWave] = useState(0);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (phase !== 'attacking' || !selected) return;

    const totalTicks = 20;
    let tick = 0;
    const interval = setInterval(() => {
      tick += 1;
      const nextHp = Math.max(0, Math.round(100 - (tick / totalTicks) * 100));
      setHp(nextHp);
      setActiveWave(
        Math.min(
          selected.troops.length - 1,
          Math.floor((tick / totalTicks) * selected.troops.length)
        )
      );
      if (tick >= totalTicks) {
        clearInterval(interval);
        setPhase('result');
      }
    }, 150);

    return () => clearInterval(interval);
  }, [phase, selected]);

  const launchAttack = (scenario: ProblemScenario) => {
    setSelected(scenario);
    if (reducedMotion) {
      setHp(0);
      setActiveWave(scenario.troops.length - 1);
      setPhase('result');
      return;
    }
    setHp(100);
    setActiveWave(0);
    setPhase('attacking');
  };

  const matchedProject = selected?.matchedProjectId
    ? PROJECTS.find((p) => p.id === selected.matchedProjectId) ?? null
    : null;

  return (
    <div
      className="coc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Attack Mode Problem Solver"
      onClick={onClose}
    >
      <div className="coc-wood-modal" onClick={(e) => e.stopPropagation()}>
        <div className="coc-modal-header">
          <div>
            <h2>Attack Mode · Problem Solver</h2>
            <p style={{ fontSize: '12px', color: '#cbb99a', marginTop: '2px' }}>
              Pick a business problem — watch Karthik&apos;s skill troops tackle it and reveal a matching project.
            </p>
          </div>
          <PopButton variant="danger" size="sm" onClick={onClose} aria-label="Close Attack Mode">
            <X size={16} />
          </PopButton>
        </div>

        {phase === 'pick' && (
          <div className="coc-attack-grid">
            {PROBLEM_SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                type="button"
                className="coc-attack-choice"
                onClick={() => launchAttack(scenario)}
              >
                <div className="coc-attack-choice-top">
                  <strong>{scenario.title}</strong>
                  <Swords size={16} color="#f5c542" />
                </div>
                <p>{scenario.symptom}</p>
                <div className="tag-list">
                  {scenario.troops.map((t) => (
                    <span key={t.name} className="tag-chip">
                      {t.name}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}

        {phase === 'attacking' && selected && (
          <div className="coc-attack-arena">
            <div className="coc-fortress-box">
              <span className="coc-badge-num">TARGET PROBLEM</span>
              <h3>{selected.title}</h3>
              <div className="coc-hp-track" role="progressbar" aria-valuenow={hp} aria-valuemin={0} aria-valuemax={100}>
                <div className="coc-hp-fill" style={{ width: `${hp}%` }} />
              </div>
              <small style={{ color: '#f4c7c3' }}>Problem Strength: {hp}%</small>
            </div>

            <div className="coc-troop-wave">
              {selected.troops.map((troop, idx) => (
                <div
                  key={troop.name}
                  className={`coc-troop-unit ${idx <= activeWave ? 'deployed' : ''}`}
                >
                  <Swords size={14} />
                  <div>
                    <strong>{troop.name}</strong>
                    <small>{troop.role}</small>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '1rem' }}>
              <PopButton
                variant="wood"
                size="sm"
                onClick={() => {
                  setHp(0);
                  setPhase('result');
                }}
              >
                <SkipForward size={14} />
                <span>Skip Attack</span>
              </PopButton>
            </div>
          </div>
        )}

        {phase === 'result' && selected && (
          <div className="coc-attack-result">
            <div className="coc-victory-banner">
              <CheckCircle2 size={20} color="#3ed672" />
              <strong>Problem Solved · {selected.title}</strong>
            </div>

            {matchedProject ? (
              <div className="coc-battle-card" style={{ marginTop: '0.9rem' }}>
                <div className="coc-battle-banner">
                  <span className="coc-badge-num">MATCHING REAL PROJECT</span>
                  <h3>{matchedProject.name}</h3>
                  <p>{matchedProject.category}</p>
                </div>
                <p className="coc-battle-desc">{matchedProject.solution}</p>
                <div className="tag-list" style={{ margin: '0.5rem 0 1rem' }}>
                  {matchedProject.technologies.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <PopButton
                    variant="emerald"
                    size="md"
                    onClick={() => {
                      onClose();
                      onInspectProject(matchedProject);
                    }}
                  >
                    <span>Inspect {matchedProject.name}</span>
                    <ArrowRight size={14} />
                  </PopButton>
                  <PopButton variant="wood" size="md" onClick={() => setPhase('pick')}>
                    <span>Try Another Problem</span>
                  </PopButton>
                </div>
              </div>
            ) : (
              <div className="coc-battle-card" style={{ marginTop: '0.9rem' }}>
                <div className="coc-battle-banner">
                  <span className="coc-badge-num">RELEVANT SKILLS MATCH</span>
                  <h3>Custom Engineering Stack</h3>
                  <p>{selected.fallbackHeadline}</p>
                </div>
                <p className="coc-battle-desc">{selected.fallbackDetail}</p>
                <div className="coc-troop-wave" style={{ margin: '0.75rem 0 1rem' }}>
                  {selected.troops.map((troop) => (
                    <div key={troop.name} className="coc-troop-unit deployed">
                      <Sparkles size={14} color="#f5c542" />
                      <div>
                        <strong>{troop.name}</strong>
                        <small>{troop.role}</small>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <PopButton
                    variant="gold"
                    size="md"
                    onClick={() => {
                      onClose();
                      onOpenContact();
                    }}
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight size={14} />
                  </PopButton>
                  <PopButton variant="wood" size="md" onClick={() => setPhase('pick')}>
                    <span>Try Another Problem</span>
                  </PopButton>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
