import { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProjectsSection from '../components/ProjectsSection';
import { PROFILE } from '../data/portfolio';

const SkillsSection = lazy(() => import('../components/SkillsSection'));
const AboutSection = lazy(() => import('../components/AboutSection'));
const ExperienceSection = lazy(() => import('../components/ExperienceSection'));
const ServicesSection = lazy(() => import('../components/ServicesSection'));
const ContactSection = lazy(() => import('../components/ContactSection'));

gsap.registerPlugin(ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ed-hero-copy > *', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });

      gsap.from('.ed-hero-portrait-col', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        delay: 0.12,
        ease: 'power2.out',
      });

      gsap.utils.toArray<HTMLElement>('.ed-reveal').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="ed-app">
      <Navbar />

      <main>
        <HeroSection />
        <ProjectsSection />
        <Suspense fallback={<div className="ed-section-loading">Loading...</div>}>
          <SkillsSection />
          <AboutSection />
          <ExperienceSection />
          <ServicesSection />
          <ContactSection />
        </Suspense>
      </main>

      <footer className="ed-footer">
        <div className="ed-container ed-footer-inner">
          <span>
            &copy; {CURRENT_YEAR} {PROFILE.fullName}. Built with React &amp; TypeScript.
          </span>
          <a href={PROFILE.resumeUrl} download className="ed-footer-link">
            Download Resume
          </a>
        </div>
      </footer>
    </div>
  );
}
