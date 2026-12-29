import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import TopBar from '../components/TopBar';
import SceneHero from '../components/scenes/SceneHero';
import SceneProject from '../components/scenes/SceneProject';

const SceneArchitecture = lazy(() => import('../components/scenes/SceneArchitecture'));
const SceneExperience = lazy(() => import('../components/scenes/SceneExperience'));
const SceneContact = lazy(() => import('../components/scenes/SceneContact'));

gsap.registerPlugin(ScrollTrigger);

// Timeline structure: 7 scenes with reading holds (0.65) + transitions (1.0)
// Total duration = 6 * 1.65 = 9.9. Checkpoints sit in the middle of each scene's hold.
const HOLD = 0.65;
const TRANS = 1.0;
const STEP = HOLD + TRANS; // 1.65
const TOTAL_DUR = 6 * STEP; // 9.9

const SCENE_PROGRESS = [
  0,
  (STEP * 1 + HOLD * 0.45) / TOTAL_DUR,
  (STEP * 2 + HOLD * 0.45) / TOTAL_DUR,
  (STEP * 3 + HOLD * 0.45) / TOTAL_DUR,
  (STEP * 4 + HOLD * 0.45) / TOTAL_DUR,
  (STEP * 5 + HOLD * 0.45) / TOTAL_DUR,
  1,
];

function getTargetOrigin(sceneEl: HTMLElement | null, selector?: string): string {
  if (!sceneEl || !selector) return '50% 50%';
  const target = sceneEl.querySelector<HTMLElement>(selector);
  if (!target) return '50% 50%';
  const sr = sceneEl.getBoundingClientRect();
  const tr = target.getBoundingClientRect();
  if (!sr.width || !sr.height) return '50% 50%';
  const ox = ((tr.left + tr.width / 2 - sr.left) / sr.width) * 100;
  const oy = ((tr.top + tr.height / 2 - sr.top) / sr.height) * 100;
  return `${ox.toFixed(2)}% ${oy.toFixed(2)}%`;
}

export default function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<Array<HTMLElement | null>>([]);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [progress, setProgress] = useState(0);
  const [activeScene, setActiveScene] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 960 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      setIsMobile(window.innerWidth < 960);
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReducedMotion(Boolean(mq?.matches));

    window.addEventListener('resize', onResize, { passive: true });
    mq?.addEventListener?.('change', onMotion);
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      mq?.removeEventListener?.('change', onMotion);
    };
  }, []);

  const isStacked = isMobile || reducedMotion;

  // Desktop pinned GSAP ScrollTrigger camera dive
  useEffect(() => {
    if (isStacked || !stageRef.current) {
      stRef.current = null;
      return;
    }

    let scrollIdleTimer: ReturnType<typeof setTimeout> | undefined;

    const ctx = gsap.context(() => {
      const els = sceneRefs.current;
      if (els.some((el) => !el)) return;

      const o0 = getTargetOrigin(els[0], '[data-zoom-target="hero-laptop"]');
      const o1 = getTargetOrigin(els[1], '[data-zoom-target="project1-phone"]');
      const o2 = getTargetOrigin(els[2], '[data-zoom-target="how-built-card"]');
      const o3 = getTargetOrigin(els[3], '[data-zoom-target="data-code-window"]');

      gsap.set(els[0], { autoAlpha: 1, scale: 1, transformOrigin: o0, zIndex: 2 });
      gsap.set(els[1], { autoAlpha: 0, scale: 0.24, transformOrigin: o0, zIndex: 1 });
      gsap.set(els[2], { autoAlpha: 0, scale: 0.24, transformOrigin: o1, zIndex: 1 });
      gsap.set(els[3], { autoAlpha: 0, scale: 0.26, transformOrigin: o2, zIndex: 1 });
      gsap.set(els[4], { autoAlpha: 0, scale: 0.26, transformOrigin: o3, zIndex: 1 });
      gsap.set(els[5], { autoAlpha: 0, scale: 1.18, transformOrigin: '50% 50%', zIndex: 1 });
      gsap.set(els[6], { autoAlpha: 0, scale: 0.96, transformOrigin: '50% 50%', zIndex: 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
      });

      const addZoomTransition = (
        fromIdx: number,
        toIdx: number,
        startAt: number,
        origin: string,
        fromEndScale: number,
        toStartScale: number
      ) => {
        const fromEl = els[fromIdx];
        const toEl = els[toIdx];
        tl.set(fromEl, { transformOrigin: origin, zIndex: 3, filter: 'blur(0px)' }, startAt)
          .set(
            toEl,
            { transformOrigin: origin, scale: toStartScale, zIndex: 2, filter: 'blur(3px)' },
            startAt
          )
          // Incoming scene is immediately visible inside the target and sharpens into focal plane
          .to(toEl, { autoAlpha: 1, duration: 0.25, ease: 'power1.out' }, startAt)
          .to(toEl, { scale: 1, filter: 'blur(0px)', duration: TRANS }, startAt)
          .to(fromEl, { scale: fromEndScale, duration: TRANS }, startAt)
          // Outgoing scene blurs softly as it passes near the camera lens (Depth of Field)
          .to(
            fromEl,
            { autoAlpha: 0, filter: 'blur(6px)', duration: 0.55, ease: 'power1.in' },
            startAt + 0.42
          );
      };

      // 0 -> 1: Hero zooms into small laptop -> Project 1 (BILZET)
      addZoomTransition(0, 1, HOLD, o0, 3.6, 0.24);
      // 1 -> 2: Project 1 zooms into phone -> Project 2 (Bingo-AI)
      addZoomTransition(1, 2, STEP + HOLD, o1, 3.4, 0.24);
      // 2 -> 3: Project 2 zooms into "How it's built" -> Under the surface
      addZoomTransition(2, 3, STEP * 2 + HOLD, o2, 3.2, 0.26);
      // 3 -> 4: Data layer zooms into code window -> Project 3 (BMS)
      addZoomTransition(3, 4, STEP * 3 + HOLD, o3, 3.0, 0.26);
      // 4 -> 5: Camera pulls all the way out -> Experience & tools
      addZoomTransition(4, 5, STEP * 4 + HOLD, '50% 50%', 0.62, 1.18);
      // 5 -> 6: Experience settles -> Contact black screen
      addZoomTransition(5, 6, STEP * 5 + HOLD, '50% 50%', 0.92, 0.96);

      // Final reading hold on Contact
      tl.to({}, { duration: 0.25 });

      const st = ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top top',
        end: '+=680%',
        pin: true,
        scrub: 0.75,
        invalidateOnRefresh: true,
        animation: tl,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(6, Math.round(self.progress * 6));
          setActiveScene(idx);
          setIsScrolling(true);
          clearTimeout(scrollIdleTimer);
          scrollIdleTimer = setTimeout(() => setIsScrolling(false), 180);
        },
      });

      stRef.current = st;
    }, stageRef);

    return () => {
      clearTimeout(scrollIdleTimer);
      ctx.revert();
      stRef.current = null;
    };
  }, [isStacked]);

  // Mobile (<768px): simple opacity fades + global scroll progress
  useEffect(() => {
    if (!isStacked) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (reducedMotion) {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const ctx = gsap.context(() => {
      sceneRefs.current.forEach((el, idx) => {
        if (!el || idx === 0) return;
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      ctx.revert();
    };
  }, [isStacked, reducedMotion]);

  const scrollToScene = (sceneIndex: number, fallbackId: string) => {
    if (!isStacked && stRef.current) {
      const st = stRef.current;
      const targetProgress = SCENE_PROGRESS[sceneIndex] ?? 0;
      const top = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top, behavior: 'smooth' });
      return;
    }
    if (sceneIndex === 0) {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    document.getElementById(fallbackId)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const setSceneRef = (idx: number) => (el: HTMLElement | null) => {
    sceneRefs.current[idx] = el;
  };

  const sceneProps = (idx: number, id: string, extraClass = '') => {
    const isHidden = !isStacked && activeScene !== idx;
    const isAnim = !isStacked && isScrolling && Math.abs(activeScene - idx) <= 1;
    return {
      id,
      ref: setSceneRef(idx),
      className: `zi-scene ${extraClass} ${isHidden ? 'is-inactive' : 'is-active'} ${isAnim ? 'is-animating' : ''}`,
      'aria-hidden': isHidden || undefined,
      inert: isHidden ? true : undefined,
    };
  };

  return (
    <div className={`zi-root ${isStacked ? 'is-stacked' : 'is-pinned'}`}>
      <TopBar
        progress={progress}
        darkScene={!isStacked && activeScene === 6}
        activeScene={activeScene}
        onGoTop={() => scrollToScene(0, 'scene-hero')}
        onGoAbout={() => scrollToScene(5, 'scene-experience')}
        onSkipToWork={() => scrollToScene(1, 'scene-project-1')}
        onGoExperience={() => scrollToScene(5, 'scene-experience')}
        onGoContact={() => scrollToScene(6, 'scene-contact')}
      />

      <div className="zi-bg-decor" aria-hidden="true">
        <svg className="zi-corner-wave zi-corner-wave--tl" viewBox="0 0 260 190" fill="none">
          <defs>
            <linearGradient id="waveTL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9C7BFF" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#258BFF" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#35D5F2" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path d="M0 0H210C188 38 148 34 114 66C78 100 58 106 32 140C14 162 4 176 0 185V0Z" fill="url(#waveTL)" />
          <path d="M0 0H145C120 34 92 48 64 78C38 105 18 112 0 130V0Z" fill="#9D6BFF" opacity="0.22" />
        </svg>

        <svg className="zi-corner-wave zi-corner-wave--bl" viewBox="0 0 310 190" fill="none">
          <defs>
            <linearGradient id="waveBL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#35D5F2" stopOpacity="0.42" />
              <stop offset="65%" stopColor="#C8B6FF" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#F5DFFF" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <path d="M0 190V28C40 42 54 88 96 108C148 132 196 138 258 168C280 179 296 186 310 190H0Z" fill="url(#waveBL)" />
        </svg>

        <svg className="zi-corner-wave zi-corner-wave--br" viewBox="0 0 360 210" fill="none">
          <defs>
            <linearGradient id="waveBR" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#873BFF" stopOpacity="0.42" />
              <stop offset="50%" stopColor="#258BFF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#35D5F2" stopOpacity="0.46" />
            </linearGradient>
          </defs>
          <path d="M360 210H36C72 170 116 172 158 138C206 98 258 112 308 62C334 36 350 18 360 0V210Z" fill="url(#waveBR)" />
        </svg>
      </div>

      <main ref={stageRef} className="zi-stage">
        <section {...sceneProps(0, 'scene-hero', 'zi-scene--light')}>
          <SceneHero
            onSkipToWork={() => scrollToScene(1, 'scene-project-1')}
            onGoSkills={() => scrollToScene(5, 'scene-experience')}
          />
        </section>

        <section {...sceneProps(1, 'scene-project-1', 'zi-scene--light')}>
          <SceneProject
            project={PORTFOLIO_PROJECTS[0]}
            indexLabel="02"
            showPhone
          />
        </section>

        <section {...sceneProps(2, 'scene-project-2', 'zi-scene--light')}>
          <SceneProject
            project={PORTFOLIO_PROJECTS[1]}
            indexLabel="03"
            showHowBuiltCard
          />
        </section>

        <section {...sceneProps(3, 'scene-architecture', 'zi-scene--light')}>
          <Suspense fallback={<div className="zi-scene-fallback">Loading architecture...</div>}>
            <SceneArchitecture />
          </Suspense>
        </section>

        <section {...sceneProps(4, 'scene-project-3', 'zi-scene--light')}>
          <SceneProject
            project={PORTFOLIO_PROJECTS[2]}
            indexLabel="05"
            fromCodeWindow
          />
        </section>

        <section {...sceneProps(5, 'scene-experience', 'zi-scene--light')}>
          <Suspense fallback={<div className="zi-scene-fallback">Loading experience...</div>}>
            <SceneExperience />
          </Suspense>
        </section>

        <section {...sceneProps(6, 'scene-contact', 'zi-scene--dark')}>
          <Suspense fallback={<div className="zi-scene-fallback">Loading contact...</div>}>
            <SceneContact />
          </Suspense>
        </section>
      </main>
    </div>
  );
}
