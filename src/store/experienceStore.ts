import { create } from 'zustand';
import type { HallInfoItem, ProjectItem } from '../data/projects';

export type RoomId =
  | 'CAM_EXTERIOR'
  | 'CAM_ENTRANCE'
  | 'CAM_HALL'
  | 'CAM_GALLERY'
  | 'CAM_WORKSPACE'
  | 'CAM_MEETING';

interface ExperienceState {
  // Knock & Door state
  knockCount: number;
  doorsOpen: boolean;
  hasEntered: boolean;
  isTransitioningEntry: boolean;

  // Navigation & Scroll
  currentRoom: RoomId;
  scrollProgress: number;
  savedScrollProgress: number | null;
  navigationPaused: boolean;
  jumpTargetRoom: RoomId | null;

  // Interactions
  activeHallInfo: HallInfoItem['id'] | null;
  selectedProject: ProjectItem | null;
  hoveredObject: string | null;

  // Audio
  audioMuted: boolean;
  masterVolume: number;
  ambientVolume: number;
  sfxVolume: number;

  // Device / Fallback / Accessibility
  reducedMotion: boolean;
  use2DFallback: boolean;
  assetsLoadedProgress: number;

  // Actions
  registerKnock: () => number;
  resetKnocks: () => void;
  setDoorsOpen: (open: boolean) => void;
  setHasEntered: (entered: boolean) => void;
  setIsTransitioningEntry: (val: boolean) => void;
  setCurrentRoom: (room: RoomId) => void;
  setScrollProgress: (progress: number) => void;
  requestJumpToRoom: (room: RoomId | null) => void;
  setActiveHallInfo: (id: HallInfoItem['id'] | null) => void;
  openProjectPresentation: (project: ProjectItem) => void;
  closeProjectPresentation: () => void;
  setHoveredObject: (name: string | null) => void;
  toggleMute: () => void;
  setMasterVolume: (vol: number) => void;
  setReducedMotion: (val: boolean) => void;
  setUse2DFallback: (val: boolean) => void;
  setAssetsLoadedProgress: (val: number) => void;
  skipIntro: () => void;
}

export const useExperienceStore = create<ExperienceState>((set, get) => ({
  knockCount: 0,
  doorsOpen: false,
  hasEntered: false,
  isTransitioningEntry: false,

  currentRoom: 'CAM_EXTERIOR',
  scrollProgress: 0,
  savedScrollProgress: null,
  navigationPaused: false,
  jumpTargetRoom: null,

  activeHallInfo: null,
  selectedProject: null,
  hoveredObject: null,

  audioMuted: false,
  masterVolume: 0.75,
  ambientVolume: 0.25,
  sfxVolume: 0.8,

  reducedMotion:
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  use2DFallback: false,
  assetsLoadedProgress: 100,

  registerKnock: () => {
    const next = Math.min(2, get().knockCount + 1);
    set({ knockCount: next });
    return next;
  },
  resetKnocks: () => set({ knockCount: 0 }),
  setDoorsOpen: (open) => set({ doorsOpen: open }),
  setHasEntered: (entered) => set({ hasEntered: entered }),
  setIsTransitioningEntry: (val) => set({ isTransitioningEntry: val }),
  setCurrentRoom: (room) => set({ currentRoom: room }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  requestJumpToRoom: (room) => set({ jumpTargetRoom: room }),
  setActiveHallInfo: (id) => set({ activeHallInfo: id }),

  openProjectPresentation: (project) =>
    set((state) => ({
      selectedProject: project,
      savedScrollProgress: state.scrollProgress,
      navigationPaused: true,
      activeHallInfo: null,
    })),

  closeProjectPresentation: () =>
    set({
      selectedProject: null,
      navigationPaused: false,
    }),

  setHoveredObject: (name) => set({ hoveredObject: name }),
  toggleMute: () => set((state) => ({ audioMuted: !state.audioMuted })),
  setMasterVolume: (vol) => set({ masterVolume: Math.max(0, Math.min(1, vol)) }),
  setReducedMotion: (val) => set({ reducedMotion: val }),
  setUse2DFallback: (val) => set({ use2DFallback: val }),
  setAssetsLoadedProgress: (val) => set({ assetsLoadedProgress: val }),

  skipIntro: () =>
    set({
      knockCount: 2,
      doorsOpen: true,
      hasEntered: true,
      isTransitioningEntry: false,
      currentRoom: 'CAM_HALL',
      jumpTargetRoom: 'CAM_HALL',
    }),
}));
