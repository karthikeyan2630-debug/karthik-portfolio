import { useCallback, useEffect, useRef } from 'react';
import { useExperienceStore } from '../store/experienceStore';

export function useExperienceAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const ambientStartedRef = useRef(false);

  const audioMuted = useExperienceStore((s) => s.audioMuted);
  const masterVolume = useExperienceStore((s) => s.masterVolume);
  const sfxVolume = useExperienceStore((s) => s.sfxVolume);
  const ambientVolume = useExperienceStore((s) => s.ambientVolume);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playKnock = useCallback(
    (knockIndex: 1 | 2) => {
      if (audioMuted) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(knockIndex === 1 ? 128 : 148, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, now);

      const vol = 0.55 * masterVolume * sfxVolume;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.14);
    },
    [audioMuted, ensureContext, masterVolume, sfxVolume]
  );

  const playDoorOpen = useCallback(() => {
    if (audioMuted) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.28);

    const vol = 0.22 * masterVolume * sfxVolume;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.36);
  }, [audioMuted, ensureContext, masterVolume, sfxVolume]);

  const playFootstep = useCallback(() => {
    if (audioMuted) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.055);

    const vol = 0.09 * masterVolume * sfxVolume;
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.07);
  }, [audioMuted, ensureContext, masterVolume, sfxVolume]);

  const startAmbient = useCallback(() => {
    if (ambientStartedRef.current || audioMuted) return;
    const ctx = ensureContext();
    if (!ctx) return;

    // Gentle warm room tone (very subtle filtered pink-like hum)
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, ctx.currentTime);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, ctx.currentTime);

    gain.gain.setValueAtTime(0.015 * masterVolume * ambientVolume, ctx.currentTime);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    ambientGainRef.current = gain;
    ambientStartedRef.current = true;
  }, [ambientVolume, audioMuted, ensureContext, masterVolume]);

  useEffect(() => {
    if (ambientGainRef.current && ctxRef.current) {
      const target = audioMuted ? 0 : 0.015 * masterVolume * ambientVolume;
      ambientGainRef.current.gain.setTargetAtTime(target, ctxRef.current.currentTime, 0.1);
    }
  }, [audioMuted, masterVolume, ambientVolume]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return {
    playKnock,
    playDoorOpen,
    playFootstep,
    startAmbient,
  };
}
