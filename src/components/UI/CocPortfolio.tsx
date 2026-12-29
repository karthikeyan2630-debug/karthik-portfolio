import { useEffect, useState } from 'react';
import {
  Swords,
  Hammer,
  Volume2,
  VolumeX,
  Compass,
  X,
  ExternalLink,
  Shield,
  Home,
  ChevronRight,
  Castle,
  FlaskConical,
  Sailboat,
  List,
  Play,
} from 'lucide-react';
import { DEVELOPER_PROFILE, HALL_INTERACTIONS, PROJECTS } from '../../data/projects';
import { useExperienceStore } from '../../store/experienceStore';
import { useGithubActivity } from '../../hooks/useGithubActivity';
import { getIndiaTimeState } from '../../utils/indiaTime';
import ProceduralVillageScene from '../3d/ProceduralVillageScene';
import ContactForm from './ContactForm';
import DesignVillageModal from './DesignVillageModal';
import TourOverlay from './TourOverlay';
import { TOUR_STOPS } from '../../data/tourStops';
import AttackModeModal from './AttackModeModal';
import PopButton from './PopButton';

type VillageMap = 'home' | 'builder' | 'capital' | 'peak';
type ActiveModal = null | 'battle' | 'troops' | 'chat' | 'upgrades' | 'buildings' | 'design' | 'attack';
type BattleTab = 'multiplayer' | 'single' | 'practice';

const MAP_CONFIG: Record<VillageMap, { title: string; image: string }> = {
  home: {
    title: 'Home Village · M. Karthikeyan',
    image: '/images/coc/home-clean.jpg',
  },
  builder: {
    title: 'Builder Base · Developer Workspace',
    image: '/images/coc/builder-clean.jpg',
  },
  capital: {
    title: 'Clan Capital · Project Districts',
    image: '/images/coc/capital-clean.jpg',
  },
  peak: {
    title: 'Capital Peak · BILZET Flagship',
    image: '/images/coc/capital-clean.jpg',
  },
};

const TROOP_SKILLS = [
  { name: 'React', lvl: '9', cost: 'Frontend', badge: '19' },
  { name: 'TypeScript', lvl: '8', cost: 'Types', badge: '5' },
  { name: 'Three.js', lvl: '7', cost: '3D WebGL', badge: '3D' },
  { name: 'Node.js', lvl: '8', cost: 'Backend', badge: 'JS' },
  { name: 'PHP', lvl: '8', cost: 'Server', badge: '8' },
  { name: 'MySQL', lvl: '8', cost: 'Database', badge: 'DB' },
  { name: 'HTML5', lvl: '10', cost: 'Markup', badge: '5' },
  { name: 'CSS3', lvl: '9', cost: 'Design', badge: '3' },
  { name: 'JavaScript', lvl: '9', cost: 'ES6+', badge: 'JS' },
  { name: 'GSAP', lvl: '8', cost: 'Motion', badge: 'FX' },
  { name: 'Zod', lvl: '8', cost: 'Security', badge: 'TS' },
  { name: 'GitHub', lvl: '9', cost: 'Git', badge: 'CI' },
];

const UPGRADE_ITEMS = [
  {
    name: 'CodeBind Technologies',
    tag: '2025 · Trichy',
    detail: 'Web Development Intern — Built Business Management System (PHP & MySQL)',
    progress: 100,
    color: '#3ed672',
  },
  {
    name: "PERI CREATECH'25",
    tag: '2025 · Chennai',
    detail: 'National Level Project Expo Presenter at PERI Institute of Technology',
    progress: 100,
    color: '#3ed672',
  },
  {
    name: 'Custom Business Websites',
    tag: 'Service',
    detail: 'Responsive, high-converting websites tailored for your business goals',
    progress: 92,
    color: '#f5c542',
  },
  {
    name: 'Full-Stack Portals & CRM',
    tag: 'Service',
    detail: 'Custom dashboards, admin panels, and database-driven web applications',
    progress: 90,
    color: '#5ec8ff',
  },
];

export default function CocPortfolio({ onSkipGame }: { onSkipGame: () => void }) {
  const [villageMap, setVillageMap] = useState<VillageMap>('home');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [battleTab, setBattleTab] = useState<BattleTab>('multiplayer');
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [use3DEngine, setUse3DEngine] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [touchZoom, setTouchZoom] = useState(1);
  const [touchLastDist, setTouchLastDist] = useState<number | null>(null);
  const [touchLastPos, setTouchLastPos] = useState<{ x: number; y: number } | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [tourActive, setTourActive] = useState(false);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourElapsed, setTourElapsed] = useState(0);

  const TOUR_TOTAL_SEC = 30;
  const currentTourIndex = Math.min(
    TOUR_STOPS.length - 1,
    Math.floor(tourElapsed / (TOUR_TOTAL_SEC / TOUR_STOPS.length))
  );

  const startTour = () => {
    setVillageMap('home');
    setActiveModal(null);
    setUse3DEngine(true);
    setTourElapsed(0);
    setTourPaused(false);
    setTourActive(true);
  };

  useEffect(() => {
    if (!tourActive || tourPaused) return;
    const timer = setInterval(() => {
      setTourElapsed((prev) => {
        const next = prev + 0.1;
        if (next >= TOUR_TOTAL_SEC) {
          setTourActive(false);
          setActiveModal('chat');
          return TOUR_TOTAL_SEC;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [tourActive, tourPaused]);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const audioMuted = useExperienceStore((s) => s.audioMuted);
  const toggleMute = useExperienceStore((s) => s.toggleMute);
  const openProjectPresentation = useExperienceStore((s) => s.openProjectPresentation);

  const githubActivityCount = useGithubActivity('karthikeyan2630-debug');
  const [indiaTime, setIndiaTime] = useState(() => getIndiaTimeState());

  useEffect(() => {
    const timer = setInterval(() => setIndiaTime(getIndiaTimeState()), 60000);
    return () => clearInterval(timer);
  }, []);

  const inProgressProject = PROJECTS.find((p) => p.status === 'in-progress');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (tourActive) setTourActive(false);
        else if (activeModal) setActiveModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, tourActive]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPan({ x: nx * -10, y: ny * -6 });
    };
    const onWheel = (e: WheelEvent) => {
      if (activeModal) return;
      setScrollProgress((prev) => Math.max(0, Math.min(1, prev + e.deltaY * 0.0008)));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('wheel', onWheel);
    };
  }, [activeModal]);

  const currentMap = MAP_CONFIG[villageMap];
  const mapScale = (villageMap === 'peak' ? 1.18 : 1.04 + scrollProgress * 0.12) * touchZoom;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      setTouchLastPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setTouchLastDist(null);
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      setTouchLastDist(Math.hypot(dx, dy));
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1 && touchLastPos) {
      const dx = e.touches[0].clientX - touchLastPos.x;
      const dy = e.touches[0].clientY - touchLastPos.y;
      setPan((p) => ({
        x: Math.max(-80, Math.min(80, p.x + dx * 0.45)),
        y: Math.max(-60, Math.min(60, p.y + dy * 0.45)),
      }));
      setTouchLastPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    } else if (e.touches.length === 2 && touchLastDist !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const delta = (dist - touchLastDist) * 0.004;
      setTouchZoom((z) => Math.max(0.9, Math.min(1.8, z + delta)));
      setTouchLastDist(dist);
    }
  };

  return (
    <div
      className="coc-viewport"
      onTouchStart={!use3DEngine ? handleTouchStart : undefined}
      onTouchMove={!use3DEngine ? handleTouchMove : undefined}
    >
      {/* 3D Procedural WebGL Engine OR High-Detail Art View */}
      {use3DEngine ? (
        <div className="coc-map-stage">
          <ProceduralVillageScene
            villageMap={villageMap}
            scrollProgress={scrollProgress}
            cameraFocus={tourActive ? TOUR_STOPS[currentTourIndex].focus : null}
            selectedFeatures={selectedFeatures}
            indiaTime={indiaTime}
            githubActivityCount={githubActivityCount}
            onOpenChat={() => setActiveModal('chat')}
            onOpenProjects={() => setActiveModal('battle')}
            onOpenTroops={() => setActiveModal('troops')}
            onOpenUpgrades={() => setActiveModal('upgrades')}
            onOpenBuilderPlot={() => setActiveModal('design')}
          />
        </div>
      ) : (
        <div
          className="coc-map-stage"
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${mapScale})`,
            transition: 'transform 0.35s ease-out',
          }}
        >
          <img
            key={villageMap}
            src={currentMap.image}
            alt={currentMap.title}
            className="coc-map-img"
          />
          <div className="coc-map-vignette" />
        </div>
      )}

      {/* Map Building Plaques (Reference Style) */}
      {!activeModal && villageMap === 'home' && (
        <div className="coc-hotspots">
          <button
            type="button"
            className="coc-pin-pill gold"
            style={{ left: '50%', top: '47%' }}
            onClick={() => setActiveModal('chat')}
          >
            <span className="pin-icon-circle gold">
              <Home size={14} />
            </span>
            <span className="pin-copy">
              <strong>Town Hall</strong>
              <small>About Karthik</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>

          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '34%', top: '38%' }}
            onClick={() => setActiveModal('chat')}
          >
            <span className="pin-icon-circle blue">
              <Castle size={14} />
            </span>
            <span className="pin-copy">
              <strong>Clan Castle</strong>
              <small>Discuss Project</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>

          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '66%', top: '28%' }}
            onClick={() => setActiveModal('battle')}
          >
            <span className="pin-icon-circle gold">
              <Swords size={14} />
            </span>
            <span className="pin-copy">
              <strong>War Arena</strong>
              <small>
                {inProgressProject
                  ? `${inProgressProject.name} · ${inProgressProject.progress ?? 0}%`
                  : 'Projects'}
              </small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>

          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '67%', top: '57%' }}
            onClick={() => setActiveModal('troops')}
          >
            <span className="pin-icon-circle emerald">
              <FlaskConical size={14} />
            </span>
            <span className="pin-copy">
              <strong>Army Lab</strong>
              <small>Tech Stack</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>

          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '32%', top: '61%' }}
            onClick={() => setActiveModal('upgrades')}
          >
            <span className="pin-icon-circle gold">
              <Hammer size={14} />
            </span>
            <span className="pin-copy">
              <strong>Builder Hut</strong>
              <small>Experience</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>

          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '25%', top: '76%' }}
            onClick={() => setVillageMap('builder')}
          >
            <span className="pin-icon-circle blue">
              <Sailboat size={14} />
            </span>
            <span className="pin-copy">
              <strong>Boat</strong>
              <small>Sail to Builder Base</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>

          <button
            type="button"
            className="coc-pin-pill gold"
            style={{ left: '46%', top: '24%' }}
            onClick={() => setActiveModal('design')}
          >
            <span className="pin-icon-circle emerald">
              <Hammer size={14} />
            </span>
            <span className="pin-copy">
              <strong>Your project here</strong>
              <small>{selectedFeatures.length ? `${selectedFeatures.length} built` : 'Design your village'}</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>
        </div>
      )}

      {!activeModal && villageMap === 'builder' && (
        <div className="coc-hotspots">
          <button
            type="button"
            className="coc-pin-pill gold"
            style={{ left: '50%', top: '48%' }}
            onClick={() => setActiveModal('troops')}
          >
            <span className="pin-icon-circle gold">
              <Hammer size={14} />
            </span>
            <span className="pin-copy">
              <strong>Builder Hall</strong>
              <small>Engineering Stack</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>
          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '25%', top: '76%' }}
            onClick={() => setVillageMap('home')}
          >
            <span className="pin-icon-circle blue">
              <Sailboat size={14} />
            </span>
            <span className="pin-copy">
              <strong>Boat</strong>
              <small>Sail to Home Village</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>
        </div>
      )}

      {!activeModal && (villageMap === 'capital' || villageMap === 'peak') && (
        <div className="coc-hotspots">
          <button
            type="button"
            className="coc-pin-pill gold"
            style={{ left: '50%', top: '30%' }}
            onClick={() => openProjectPresentation(PROJECTS[0])}
          >
            <span className="pin-icon-circle gold">
              <Shield size={14} />
            </span>
            <span className="pin-copy">
              <strong>Capital Peak</strong>
              <small>BILZET</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>
          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '63%', top: '48%' }}
            onClick={() => openProjectPresentation(PROJECTS[1])}
          >
            <span className="pin-icon-circle emerald">
              <Swords size={14} />
            </span>
            <span className="pin-copy">
              <strong>District 02</strong>
              <small>Bingo-AI</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>
          <button
            type="button"
            className="coc-pin-pill"
            style={{ left: '38%', top: '58%' }}
            onClick={() => openProjectPresentation(PROJECTS[2])}
          >
            <span className="pin-icon-circle blue">
              <Hammer size={14} />
            </span>
            <span className="pin-copy">
              <strong>District 03</strong>
              <small>Business Management</small>
            </span>
            <ChevronRight size={14} className="pin-arrow" />
          </button>
        </div>
      )}

      {/* TOP HUD */}
      <div className="coc-top-hud">
        {/* Left: Avatar Profile Banner */}
        <div className="coc-left-header">
          <div className="coc-profile-banner" onClick={() => setActiveModal('chat')}>
            <img
              src={DEVELOPER_PROFILE.photoUrl}
              alt={DEVELOPER_PROFILE.name}
              className="coc-avatar-ring"
            />
            <div className="coc-profile-meta">
              <div className="coc-player-name">{DEVELOPER_PROFILE.shortName}</div>
              <div className="coc-clan-name">KARTHIK.studio ●</div>
              <div className="coc-tagline">{DEVELOPER_PROFILE.role}</div>
            </div>
          </div>
        </div>

        {/* Center: Clear Status & Stats Pills (no unexplained + icons) */}
        <div className="coc-resources-bar">
          <button type="button" className="coc-res-pill gold-rim" onClick={() => setActiveModal('battle')}>
            <span className="res-dot gold" />
            <span>{PROJECTS.length} Projects</span>
          </button>
          <button type="button" className="coc-res-pill purple-rim" onClick={() => setActiveModal('troops')}>
            <span className="res-dot elixir" />
            <span>{TROOP_SKILLS.length} Skills</span>
          </button>
          <div className="coc-res-pill green-rim">
            <span className="res-dot gem" />
            <span>{indiaTime.label} · {indiaTime.phase}</span>
          </div>
          {githubActivityCount !== null && (
            <div className="coc-res-pill gold-rim" title="Public GitHub activity fills the Gold Storage">
              <span className="res-dot gold" />
              <span>GitHub: {githubActivityCount} events</span>
            </div>
          )}
        </div>

        {/* Right: Tour, Attack Mode, Buildings List, Skip, 3D/Art Toggle, Sound, Hire me */}
        <div className="coc-top-icons">
          <PopButton
            variant="emerald"
            size="sm"
            onClick={startTour}
            aria-label="Start 30-second village tour"
          >
            <Play size={14} />
            <span>30s Tour</span>
          </PopButton>
          <PopButton
            variant="gold"
            size="sm"
            onClick={() => {
              setTourActive(false);
              setActiveModal(activeModal === 'attack' ? null : 'attack');
            }}
            aria-label="Open Attack Mode problem solver"
          >
            <Swords size={14} />
            <span>Attack</span>
          </PopButton>
          <PopButton
            variant="wood"
            size="sm"
            onClick={() => setActiveModal(activeModal === 'buildings' ? null : 'buildings')}
            aria-label="Open buildings list"
          >
            <List size={15} />
            <span>Buildings</span>
          </PopButton>
          <PopButton variant="wood" size="sm" onClick={onSkipGame}>
            Skip the game
          </PopButton>
          <PopButton
            variant={use3DEngine ? 'emerald' : 'wood'}
            size="sm"
            onClick={() => setUse3DEngine((v) => !v)}
            title="Switch between Procedural 3D Engine and Art View"
          >
            {use3DEngine ? '3D WebGL' : 'Art View'}
          </PopButton>
          <button
            type="button"
            className="coc-round-btn"
            onClick={toggleMute}
            aria-label={audioMuted ? 'Unmute audio' : 'Mute audio'}
          >
            {audioMuted ? <VolumeX size={16} color="#fbf2df" /> : <Volume2 size={16} color="#f5c542" />}
          </button>
          <PopButton variant="gold" size="sm" onClick={() => setActiveModal('chat')}>
            Hire me
          </PopButton>
        </div>
      </div>

      {/* BOTTOM HUD: Map Switcher */}
      <div className="coc-bottom-hud" style={{ justifyContent: 'center' }}>
        <div className="coc-map-switcher">
          {(
            [
              { id: 'home', label: 'Home Village' },
              { id: 'builder', label: 'Builder Base' },
              { id: 'capital', label: 'Clan Capital' },
              { id: 'peak', label: 'Capital Peak' },
            ] as const
          ).map((m) => (
            <PopButton
              key={m.id}
              variant={villageMap === m.id ? 'gold' : 'wood'}
              size="sm"
              active={villageMap === m.id}
              onClick={() => setVillageMap(m.id)}
            >
              <Compass size={12} />
              <span>{m.label}</span>
            </PopButton>
          ))}
        </div>
      </div>

      {/* MODALS & DRAWERS */}
      {activeModal === 'battle' && (
        <div className="coc-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="coc-wood-modal" onClick={(e) => e.stopPropagation()}>
            <div className="coc-modal-tabs">
              {(
                [
                  { id: 'multiplayer', label: 'Multiplayer · Flagship' },
                  { id: 'single', label: 'Single Player · Portal' },
                  { id: 'practice', label: 'Practice · Expo' },
                ] as const
              ).map((tab) => (
                <PopButton
                  key={tab.id}
                  variant={battleTab === tab.id ? 'gold' : 'wood'}
                  size="sm"
                  active={battleTab === tab.id}
                  onClick={() => setBattleTab(tab.id)}
                >
                  {tab.label}
                </PopButton>
              ))}
              <PopButton
                variant="danger"
                size="sm"
                style={{ marginLeft: 'auto' }}
                onClick={() => setActiveModal(null)}
                aria-label="Close"
              >
                <X size={16} />
              </PopButton>
            </div>

            <div className="coc-battle-cards">
              {(battleTab === 'multiplayer'
                ? [PROJECTS[0], PROJECTS[1]]
                : battleTab === 'single'
                  ? [PROJECTS[2]]
                  : PROJECTS
              ).map((project) => (
                <div key={project.id} className="coc-battle-card">
                  <div className="coc-battle-banner">
                    <span className="coc-badge-num">PROJECT {project.num}</span>
                    <h3>{project.name}</h3>
                    <p>{project.category}</p>
                  </div>
                  <p className="coc-battle-desc">{project.shortDescription}</p>
                  <div className="tag-list" style={{ margin: '0.5rem 0 1rem' }}>
                    {project.technologies.map((t) => (
                      <span key={t} className="tag-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <PopButton
                    variant="emerald"
                    size="md"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setActiveModal(null);
                      openProjectPresentation(project);
                    }}
                  >
                    <span>Inspect Project</span>
                  </PopButton>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeModal === 'troops' && (
        <div className="coc-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="coc-wood-modal" onClick={(e) => e.stopPropagation()}>
            <div className="coc-modal-header">
              <h2>Elixir Troops · Tech Stack</h2>
              <PopButton
                variant="danger"
                size="sm"
                onClick={() => setActiveModal(null)}
                aria-label="Close"
              >
                <X size={16} />
              </PopButton>
            </div>
            <div className="coc-troops-grid">
              {TROOP_SKILLS.map((skill) => (
                <div key={skill.name} className="coc-troop-card">
                  <div className="coc-troop-lvl">Lv.{skill.lvl}</div>
                  <div className="coc-troop-icon">{skill.badge}</div>
                  <strong>{skill.name}</strong>
                  <span>{skill.cost}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeModal === 'chat' && (
        <div className="coc-drawer-left">
          <div className="coc-drawer-header">
            <div>
              <strong>THE EMPIRES · KARTHIK.studio</strong>
              <span style={{ fontSize: '11px', color: '#3ed672', display: 'block' }}>
                Online · Available for Projects
              </span>
            </div>
            <PopButton
              variant="danger"
              size="sm"
              onClick={() => setActiveModal(null)}
              aria-label="Close Clan Chat"
            >
              <X size={16} />
            </PopButton>
          </div>

          <div className="coc-chat-feed">
            <div className="coc-chat-msg">
              <span className="coc-chat-author">Karthik (Leader)</span>
              <p>{DEVELOPER_PROFILE.introQuote}</p>
            </div>
            <div className="coc-chat-msg">
              <span className="coc-chat-author">Clan Notice</span>
              <p>{HALL_INTERACTIONS.journey.items?.join(' · ')}</p>
            </div>
            <div className="coc-chat-links">
              <a
                href={DEVELOPER_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-btn pop-btn--wood pop-btn--sm"
              >
                <span>GitHub</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={DEVELOPER_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-btn pop-btn--wood pop-btn--sm"
              >
                <span>LinkedIn</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="coc-chat-form-wrap">
            <ContactForm />
          </div>
        </div>
      )}

      {activeModal === 'upgrades' && (
        <div className="coc-drawer-right">
          <div className="coc-drawer-header">
            <strong>Buildings &amp; Upgrades · Experience</strong>
            <PopButton
              variant="danger"
              size="sm"
              onClick={() => setActiveModal(null)}
              aria-label="Close Upgrades"
            >
              <X size={16} />
            </PopButton>
          </div>

          <div className="coc-upgrades-list">
            {UPGRADE_ITEMS.map((item) => (
              <div key={item.name} className="coc-upgrade-row">
                <div className="coc-upgrade-top">
                  <strong>{item.name}</strong>
                  <span>{item.tag}</span>
                </div>
                <p>{item.detail}</p>
                <div className="coc-upgrade-bar">
                  <div
                    className="coc-upgrade-fill"
                    style={{ width: `${item.progress}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACCESSIBLE BUILDINGS LIST MODAL */}
      {activeModal === 'buildings' && (
        <div
          className="coc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Village Buildings Directory"
          onClick={() => setActiveModal(null)}
        >
          <div className="coc-wood-modal" onClick={(e) => e.stopPropagation()}>
            <div className="coc-modal-header">
              <h2>Village Buildings</h2>
              <PopButton
                variant="danger"
                size="sm"
                onClick={() => setActiveModal(null)}
                aria-label="Close buildings list"
              >
                <X size={16} />
              </PopButton>
            </div>

            <div className="coc-buildings-list">
              {[
                {
                  name: 'Town Hall',
                  desc: 'About Karthik & Career Journey',
                  action: () => setActiveModal('chat'),
                },
                {
                  name: 'War Arena',
                  desc: 'Featured Projects (BILZET, Bingo-AI, Business Management System)',
                  action: () => setActiveModal('battle'),
                },
                {
                  name: 'Army Lab',
                  desc: 'Tech Stack & Engineering Tools',
                  action: () => setActiveModal('troops'),
                },
                {
                  name: 'Builder Hut',
                  desc: 'Experience, Internship & Services',
                  action: () => setActiveModal('upgrades'),
                },
                {
                  name: 'Clan Castle',
                  desc: 'Hire Me & Send Project Enquiry',
                  action: () => setActiveModal('chat'),
                },
                {
                  name: 'Your project here',
                  desc: 'Design your custom website by picking feature buildings',
                  action: () => setActiveModal('design'),
                },
                {
                  name: 'Boat / District Map',
                  desc: 'Switch between Home Village, Builder Base & Clan Capital',
                  action: () => {
                    setVillageMap((m) => (m === 'home' ? 'builder' : m === 'builder' ? 'capital' : 'home'));
                    setActiveModal(null);
                  },
                },
              ].map((b) => (
                <button
                  key={b.name}
                  type="button"
                  className="coc-building-row"
                  onClick={b.action}
                >
                  <div>
                    <strong>{b.name}</strong>
                    <span>{b.desc}</span>
                  </div>
                  <ChevronRight size={18} color="#f5c542" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {activeModal === 'design' && (
        <DesignVillageModal
          selectedIds={selectedFeatures}
          onToggleFeature={toggleFeature}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'attack' && (
        <AttackModeModal
          onClose={() => setActiveModal(null)}
          onInspectProject={(project) => openProjectPresentation(project)}
          onOpenContact={() => setActiveModal('chat')}
        />
      )}
      {tourActive && (
        <TourOverlay
          elapsedSec={tourElapsed}
          totalSec={TOUR_TOTAL_SEC}
          paused={tourPaused}
          currentStopIndex={currentTourIndex}
          onTogglePause={() => setTourPaused((p) => !p)}
          onSkip={() => setTourActive(false)}
          onSelectStop={(idx) => setTourElapsed(idx * (TOUR_TOTAL_SEC / TOUR_STOPS.length))}
        />
      )}
    </div>
  );
}
