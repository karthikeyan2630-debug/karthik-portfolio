import type { CameraFocus } from '../components/3d/ProceduralVillageScene';

export interface TourStop {
  id: 'townhall' | 'projects' | 'tech' | 'contact';
  title: string;
  caption: string;
  durationSec: number;
  focus: CameraFocus;
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'townhall',
    title: '1. Town Hall · About Karthik',
    caption:
      "Welcome to KARTHIK.studio. I'm M. Karthikeyan, a React & TypeScript Web Developer crafting fast, clear digital experiences.",
    durationSec: 7.5,
    focus: { pos: [6.8, 5.4, 7.2], lookAt: [0, 1.3, 0] },
  },
  {
    id: 'projects',
    title: '2. War Arena · Projects',
    caption:
      'Here are real production builds — including BILZET (Billing & GST), Bingo-AI, and Business Management System.',
    durationSec: 7.5,
    focus: { pos: [8.6, 5.2, 3.6], lookAt: [3.2, 0.8, -2.5] },
  },
  {
    id: 'tech',
    title: '3. Army Lab · Tech Stack',
    caption:
      'Every project is powered by React, TypeScript, Node.js, PHP, MySQL, GSAP, Zod, and Three.js.',
    durationSec: 7.5,
    focus: { pos: [7.8, 4.9, 7.6], lookAt: [2.8, 0.8, 2.2] },
  },
  {
    id: 'contact',
    title: '4. Clan Castle · Contact',
    caption:
      "Ready to launch your own website or web app? Open the enquiry desk or design your custom village.",
    durationSec: 7.5,
    focus: { pos: [2.8, 5.1, 4.4], lookAt: [-2.8, 0.9, -2.4] },
  },
];
