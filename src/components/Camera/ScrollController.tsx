import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExperienceStore } from '../../store/experienceStore';
import { CAMERA_WAYPOINTS, getRoomForProgress } from './CameraPath';
import { useExperienceAudio } from '../../hooks/useExperienceAudio';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollController() {
  const hasEntered = useExperienceStore((s) => s.hasEntered);
  const navigationPaused = useExperienceStore((s) => s.navigationPaused);
  const jumpTargetRoom = useExperienceStore((s) => s.jumpTargetRoom);
  const setScrollProgress = useExperienceStore((s) => s.setScrollProgress);
  const setCurrentRoom = useExperienceStore((s) => s.setCurrentRoom);
  const requestJumpToRoom = useExperienceStore((s) => s.requestJumpToRoom);
  const { playFootstep } = useExperienceAudio();

  const lastStepProgress = useRef(0);

  useEffect(() => {
    if (!hasEntered) return;

    const triggerEl = document.querySelector('.scroll-driver');
    if (!triggerEl) return;

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (useExperienceStore.getState().navigationPaused) return;
        // Map 0..1 scroll to 0.16..1.0 interior path (since 0.16 is inside corridor)
        const mapped = 0.16 + self.progress * 0.84;
        setScrollProgress(mapped);
        setCurrentRoom(getRoomForProgress(mapped));

        if (Math.abs(self.progress - lastStepProgress.current) > 0.045) {
          lastStepProgress.current = self.progress;
          playFootstep();
        }
      },
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      st.kill();
    };
  }, [hasEntered, playFootstep, setCurrentRoom, setScrollProgress]);

  // Handle direct room jump from navigation indicator
  useEffect(() => {
    if (!jumpTargetRoom || !hasEntered || navigationPaused) return;

    const waypoint = CAMERA_WAYPOINTS.find((w) => w.id === jumpTargetRoom);
    if (!waypoint) {
      requestJumpToRoom(null);
      return;
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const normalizedInterior = Math.max(0, (waypoint.progress - 0.16) / 0.84);
    const targetY = normalizedInterior * maxScroll;

    playFootstep();
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    requestJumpToRoom(null);
  }, [jumpTargetRoom, hasEntered, navigationPaused, playFootstep, requestJumpToRoom]);

  return null;
}
