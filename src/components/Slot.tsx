import React from 'react';
import { ShapeType } from '../types';
import { COLORS } from '../constants';

interface SlotProps {
  type: ShapeType;
  scale: [number, number, number];
  rotation: [number, number, number];
  isCorrect?: boolean;
}

export const Slot: React.FC<SlotProps> = ({ type, scale, rotation, isCorrect }) => {
  // The slot is essentially a hollowed out shape or a visual guide
  // For simplicity and aesthetic, we'll render it as a semi-transparent "ghost" or a recessed area
  
  const slotScale = [scale[0] * 1.05, scale[1] * 1.05, scale[2] * 1.05] as [number, number, number];

  return (
    <group rotation={rotation}>
      {/* The base plate with a hole (visual only for now, physics handled by a plane) */}
      <mesh receiveShadow position={[0, -0.01, 0]}>
        <boxGeometry args={[10, 0.1, 10]} />
        <meshStandardMaterial color={COLORS.slot} roughness={0.8} />
      </mesh>

      {/* The actual matching cavity visualization */}
      <mesh position={[0, 0.05, 0]}>
        {type === 'cube' && <boxGeometry args={slotScale} />}
        {type === 'cylinder' && <cylinderGeometry args={[slotScale[0], slotScale[0], slotScale[1], 32]} />}
        {type === 'sphere' && <sphereGeometry args={[slotScale[0], 32, 32]} />}
        {type === 'prism' && <cylinderGeometry args={[slotScale[0], slotScale[0], slotScale[1], 3]} />}
        {type === 'torus' && <torusGeometry args={[slotScale[0], 0.35, 16, 100]} />}
        <meshStandardMaterial 
          color={isCorrect ? COLORS.accent : COLORS.ink} 
          transparent 
          opacity={0.1} 
          wireframe={!isCorrect}
        />
      </mesh>
      
      {/* Glow effect when correct */}
      {isCorrect && (
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[slotScale[0] + 0.2, 0.05, slotScale[2] + 0.2]} />
          <meshStandardMaterial color={COLORS.accent} emissive={COLORS.accent} emissiveIntensity={2} transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  );
};
