import { useState } from 'react';
import { Text } from '@react-three/drei';
import type { ProjectItem } from '../../data/projects';
import { useExperienceStore } from '../../store/experienceStore';

interface InteractiveScreenProps {
  project: ProjectItem;
  position: [number, number, number];
  rotationY?: number;
}

export default function InteractiveScreen({
  project,
  position,
  rotationY = 0,
}: InteractiveScreenProps) {
  const [hovered, setHovered] = useState(false);
  const currentRoom = useExperienceStore((s) => s.currentRoom);
  const openProjectPresentation = useExperienceStore((s) => s.openProjectPresentation);
  const setHoveredObject = useExperienceStore((s) => s.setHoveredObject);

  const isGalleryActive = currentRoom === 'CAM_GALLERY';
  const emissiveIntensity = hovered ? 0.55 : isGalleryActive ? 0.28 : 0.12;

  return (
    <group
      name={project.screenName}
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        openProjectPresentation(project);
      }}
      onPointerOver={() => {
        setHovered(true);
        setHoveredObject(`${project.name} — Click to Explore Project`);
      }}
      onPointerOut={() => {
        setHovered(false);
        setHoveredObject(null);
      }}
    >
      {/* Screen Outer Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.45, 1.55, 0.08]} />
        <meshStandardMaterial color="#111412" roughness={0.35} metalness={0.3} />
      </mesh>

      {/* Mint-Green Top Accent Strip */}
      <mesh position={[0, 0.72, 0.046]}>
        <planeGeometry args={[2.26, 0.025]} />
        <meshBasicMaterial color="#7fdbca" />
      </mesh>

      {/* Screen Display Surface */}
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[2.26, 1.36]} />
        <meshStandardMaterial
          color="#0a120f"
          emissive={project.accentColor}
          emissiveIntensity={emissiveIntensity}
          roughness={0.25}
        />
      </mesh>

      {/* Project Number */}
      <Text
        position={[-0.96, 0.54, 0.06]}
        fontSize={0.095}
        color="#7fdbca"
        anchorX="left"
        anchorY="top"
      >
        {`PROJECT ${project.num}`}
      </Text>

      {/* Project Title (safe top-anchored spacing so 2-line titles never overlap) */}
      <Text
        position={[-0.96, 0.37, 0.06]}
        fontSize={0.155}
        lineHeight={1.15}
        color="#ffffff"
        anchorX="left"
        anchorY="top"
        maxWidth={1.95}
      >
        {project.name}
      </Text>

      {/* Category */}
      <Text
        position={[-0.96, -0.05, 0.06]}
        fontSize={0.082}
        color="#d4e8df"
        anchorX="left"
        anchorY="top"
        maxWidth={1.95}
      >
        {project.category}
      </Text>

      {/* Tech Stack Preview */}
      <Text
        position={[-0.96, -0.25, 0.06]}
        fontSize={0.072}
        color="#9adbc8"
        anchorX="left"
        anchorY="top"
        maxWidth={1.95}
      >
        {project.technologies.join(' · ')}
      </Text>

      {/* Explore CTA */}
      <Text
        position={[-0.96, -0.47, 0.06]}
        fontSize={0.082}
        color={hovered ? '#ffffff' : '#7fdbca'}
        anchorX="left"
        anchorY="top"
      >
        {hovered ? 'CLICK TO EXPLORE →' : 'CLICK TO EXPLORE'}
      </Text>

      {/* Pedestal Stand */}
      <mesh position={[0, -1.0, -0.05]} castShadow>
        <boxGeometry args={[0.18, 0.65, 0.12]} />
        <meshStandardMaterial color="#1f2421" roughness={0.5} />
      </mesh>
    </group>
  );
}
