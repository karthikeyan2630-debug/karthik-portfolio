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

// Progress checkpoints (0..1) where each scene sits squarely in view
const SCENE_PROGRESS = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1];

export default function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<Array<HTMLElement | null>>([]);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [progress, setProgress] = useState(0);
  const [activeScene, setActiveScene] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReducedMotion(Boolean(mq?.matches));

    window.addEventListener('resize', onResize, { passive: true });
    mq?.addEventListener?.('change', onMotion);
    return () => {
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

    const ctx = gsap.context(() => {
      const els = sceneRefs.current;
      if (els.some((el) => !el)) return;

      // Initial state: Scene 0 visible, Scenes 1-6 hidden
      gsap.set(els[0], { autoAlpha: 1, scale: 1 });
      for (let i = 1; i < els.length; i++) {
        gsap.set(els[i], { autoAlpha: 0, scale: i === 5 ? 1.15 : 0.74 });
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
      });

      // 0 -> 1: Hero zooms into laptop -> Project 1 (BILZET)
      tl.to(els[0], { scale: 2.6, autoAlpha: 0 }, 0)
        .to(els[1], { scale: 1, autoAlpha: 1 }, 0.15)
        // 1 -> 2: Project 1 zooms into phone -> Project 2 (Bingo-AI)
        .to(els[1], { scale: 2.4, autoAlpha: 0 }, 1)
        .to(els[2], { scale: 1, autoAlpha: 1 }, 1.15)
        // 2 -> 3: Project 2 zooms into "How it's built" -> Under the surface
        .to(els[2], { scale: 2.3, autoAlpha: 0 }, 2)
        .to(els[3], { scale: 1, autoAlpha: 1 }, 2.15)
        // 3 -> 4: Data layer zooms into code window -> Project 3 (BMS)
        .to(els[3], { scale: 2.2, autoAlpha: 0 }, 3)
        .to(els[4], { scale: 1, autoAlpha: 1 }, 3.15)
        // 4 -> 5: Camera pulls all the way out -> Experience & tools
        .to(els[4], { scale: 0.68, autoAlpha: 0 }, 4)
        .to(els[5], { scale: 1, autoAlpha: 1 }, 4.15)
        // 5 -> 6: Experience fades -> Contact black screen
        .to(els[5], { scale: 0.92, autoAlpha: 0 }, 5)
        .to(els[6], { scale: 1, autoAlpha: 1 }, 5.15);

      const st = ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top top',
        end: '+=600%',
        pin: true,
        scrub: 0.55,
        animation: tl,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(6, Math.round(self.progress * 6));
          setActiveScene(idx);
        },
      });

      stRef.current = st;
    }, stageRef);

    return () => {
      ctx.revert();
      stRef.current = null;
    };
  }, [isStacked]);

  // Mobile (<768px, non-reduced-motion): short scale-and-fade transitions + global scroll progress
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
          { opacity: 0, scale: 0.96 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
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
    return {
      id,
      ref: setSceneRef(idx),
      className: `zi-scene ${extraClass} ${isHidden ? 'is-inactive' : 'is-active'}`,
      'aria-hidden': isHidden || undefined,
      inert: isHidden ? true : undefined,
    };
  };

  return (
    <div className={`zi-root ${isStacked ? 'is-stacked' : 'is-pinned'}`}>
      <TopBar
        progress={progress}
        darkScene={!isStacked && activeScene === 6}
        onGoTop={() => scrollToScene(0, 'scene-hero')}
        onSkipToWork={() => scrollToScene(1, 'scene-project-1')}
        onGoContact={() => scrollToScene(6, 'scene-contact')}
      />

      <main ref={stageRef} className="zi-stage">
        <section {...sceneProps(0, 'scene-hero', 'zi-scene--light')}>
          <SceneHero onSkipToWork={() => scrollToScene(1, 'scene-project-1')} />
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
