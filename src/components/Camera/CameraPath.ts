import * as THREE from 'three';
import type { RoomId } from '../../store/experienceStore';

export interface CameraWaypoint {
  id: RoomId;
  label: string;
  progress: number;
  position: [number, number, number];
  lookAt: [number, number, number];
}

export const CAMERA_WAYPOINTS: CameraWaypoint[] = [
  {
    id: 'CAM_EXTERIOR',
    label: 'Exterior',
    progress: 0.0,
    position: [0, 1.65, 4.2],
    lookAt: [0, 1.45, 0],
  },
  {
    id: 'CAM_ENTRANCE',
    label: 'Corridor',
    progress: 0.16,
    position: [0, 1.65, -2.5],
    lookAt: [0, 1.55, -8.5],
  },
  {
    id: 'CAM_HALL',
    label: 'Living Hall',
    progress: 0.16,
    position: [0, 1.65, -9.2],
    lookAt: [-0.6, 1.5, -13.0],
  },
  {
    id: 'CAM_GALLERY',
    label: 'Projects',
    progress: 0.45,
    position: [0, 1.65, -17.8],
    lookAt: [0, 1.58, -20.8],
  },
  {
    id: 'CAM_WORKSPACE',
    label: 'Workspace',
    progress: 0.72,
    position: [0.3, 1.65, -25.2],
    lookAt: [0, 1.32, -28.0],
  },
  {
    id: 'CAM_MEETING',
    label: 'Meeting',
    progress: 1.0,
    position: [0, 1.65, -31.8],
    lookAt: [0, 1.25, -34.4],
  },
];

export function getRoomForProgress(progress: number): RoomId {
  if (progress < 0.08) return 'CAM_EXTERIOR';
  if (progress < 0.31) return 'CAM_HALL';
  if (progress < 0.59) return 'CAM_GALLERY';
  if (progress < 0.86) return 'CAM_WORKSPACE';
  return 'CAM_MEETING';
}

export function interpolateCameraAtProgress(
  progress: number,
  outPos: THREE.Vector3,
  outLookAt: THREE.Vector3
) {
  const clamped = Math.max(0, Math.min(1, progress));

  let start = CAMERA_WAYPOINTS[0];
  let end = CAMERA_WAYPOINTS[CAMERA_WAYPOINTS.length - 1];

  for (let i = 0; i < CAMERA_WAYPOINTS.length - 1; i++) {
    const a = CAMERA_WAYPOINTS[i];
    const b = CAMERA_WAYPOINTS[i + 1];
    if (clamped >= a.progress && clamped <= b.progress) {
      start = a;
      end = b;
      break;
    }
  }

  const span = end.progress - start.progress || 1;
  const localT = (clamped - start.progress) / span;
  // Smoothstep easing for natural walking feel
  const smoothT = localT * localT * (3 - 2 * localT);

  outPos.set(
    THREE.MathUtils.lerp(start.position[0], end.position[0], smoothT),
    THREE.MathUtils.lerp(start.position[1], end.position[1], smoothT),
    THREE.MathUtils.lerp(start.position[2], end.position[2], smoothT)
  );

  outLookAt.set(
    THREE.MathUtils.lerp(start.lookAt[0], end.lookAt[0], smoothT),
    THREE.MathUtils.lerp(start.lookAt[1], end.lookAt[1], smoothT),
    THREE.MathUtils.lerp(start.lookAt[2], end.lookAt[2], smoothT)
  );

  // Subtle wall collision clamp inside house bounds
  if (outPos.z < 0.2) {
    outPos.x = THREE.MathUtils.clamp(outPos.x, -1.1, 1.1);
  }
  outPos.y = THREE.MathUtils.clamp(outPos.y, 1.4, 2.1);
}
