import { useRef, useCallback } from 'react';
import { useExperienceStore } from '../../store/experienceStore';
import { useExperienceAudio } from '../../hooks/useExperienceAudio';

/**
 * Handles the mandatory 2-knock interaction within ~700ms window,
 * followed by ~800ms pause before swinging the doors open and entering.
 */
export function useDoubleKnock() {
  const lastKnockTimeRef = useRef<number>(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openInProgressRef = useRef(false);

  const doorsOpen = useExperienceStore((s) => s.doorsOpen);
  const registerKnock = useExperienceStore((s) => s.registerKnock);
  const resetKnocks = useExperienceStore((s) => s.resetKnocks);
  const setDoorsOpen = useExperienceStore((s) => s.setDoorsOpen);
  const setIsTransitioningEntry = useExperienceStore((s) => s.setIsTransitioningEntry);
  const setHasEntered = useExperienceStore((s) => s.setHasEntered);
  const setCurrentRoom = useExperienceStore((s) => s.setCurrentRoom);
  const setScrollProgress = useExperienceStore((s) => s.setScrollProgress);

  const { playKnock, playDoorOpen, startAmbient } = useExperienceAudio();

  const triggerKnock = useCallback(() => {
    if (doorsOpen || openInProgressRef.current) return;

    const now = performance.now();
    const elapsed = now - lastKnockTimeRef.current;

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    // First knock or expired (> 700ms) -> start fresh at 1
    if (lastKnockTimeRef.current === 0 || elapsed > 700) {
      lastKnockTimeRef.current = now;
      resetKnocks();
      registerKnock();
      playKnock(1);

      resetTimerRef.current = setTimeout(() => {
        if (!openInProgressRef.current) {
          lastKnockTimeRef.current = 0;
          resetKnocks();
        }
      }, 750);
      return;
    }

    // Second knock within 700ms!
    openInProgressRef.current = true;
    lastKnockTimeRef.current = now;
    registerKnock();
    playKnock(2);
    startAmbient();

    // Wait ~800ms, then open doors & enter house
    setTimeout(() => {
      setDoorsOpen(true);
      playDoorOpen();

      setTimeout(() => {
        setIsTransitioningEntry(true);
        setCurrentRoom('CAM_ENTRANCE');

        setTimeout(() => {
          setHasEntered(true);
          setIsTransitioningEntry(false);
          setScrollProgress(0.16);
        }, 2150);
      }, 550);
    }, 800);
  }, [
    doorsOpen,
    playDoorOpen,
    playKnock,
    registerKnock,
    resetKnocks,
    setCurrentRoom,
    setDoorsOpen,
    setHasEntered,
    setIsTransitioningEntry,
    setScrollProgress,
    startAmbient,
  ]);

  return { triggerKnock };
}
