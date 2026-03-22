import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox, useCylinder, useSphere, useTrimesh } from '@react-three/cannon';
import { Mesh, Vector3, Euler, Quaternion } from 'three';
import { ShapeType } from '../types';
import { useCursor } from '@react-three/drei';

interface ShapeProps {
  type: ShapeType;
  scale: [number, number, number];
  position: [number, number, number];
  onDrop: (position: Vector3, rotation: Euler) => void;
  isDragging: boolean;
  setIsDragging: (val: boolean) => void;
}

export const Shape: React.FC<ShapeProps> = ({ 
  type, 
  scale, 
  position, 
  onDrop,
  isDragging,
  setIsDragging
}) => {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  // Physics hook selection based on type
  const physicsArgs = {
    mass: 1,
    position,
    args: type === 'cube' ? scale : [scale[0], scale[1], scale[2]] as [number, number, number],
    onCollide: (e: any) => {
      // Handle collision feedback if needed
    }
  };

  const [ref, api] = useBox(() => ({ 
    type: 'Dynamic',
    mass: physicsArgs.mass,
    position: physicsArgs.position,
    args: physicsArgs.args,
    onCollide: physicsArgs.onCollide
  }));

  // Dragging logic
  const dragPlane = useRef<Vector3>(new Vector3());
  
  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    setIsDragging(true);
    api.mass.set(0); // Make it weightless while dragging
  };

  const handlePointerUp = (e: any) => {
    setIsDragging(false);
    api.mass.set(1);
    
    // Get current state to pass to onDrop
    const pos = new Vector3();
    const quat = new Quaternion();
    if (ref.current) {
      pos.copy(ref.current.position);
      quat.copy(ref.current.quaternion);
      const rot = new Euler().setFromQuaternion(quat);
      onDrop(pos, rot);
    }
  };

  const handlePointerMove = (e: any) => {
    if (isDragging) {
      const x = (e.intersections[0].point.x);
      const z = (e.intersections[0].point.z);
      api.position.set(x, 4, z); // Keep it at a fixed height while dragging
      api.velocity.set(0, 0, 0);
    }
  };

  // Rotation logic (keyboard or UI)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isDragging) return;
      const step = Math.PI / 16;
      if (e.key === 'r') api.rotation.set(0, 0, 0);
      if (e.key === 'x') api.angularVelocity.set(2, 0, 0);
      if (e.key === 'y') api.angularVelocity.set(0, 2, 0);
      if (e.key === 'z') api.angularVelocity.set(0, 0, 2);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDragging, api]);

  return (
    <mesh
      ref={ref as any}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
    >
      {type === 'cube' && <boxGeometry args={scale} />}
      {type === 'cylinder' && <cylinderGeometry args={[scale[0], scale[0], scale[1], 32]} />}
      {type === 'sphere' && <sphereGeometry args={[scale[0], 32, 32]} />}
      {type === 'prism' && <cylinderGeometry args={[scale[0], scale[0], scale[1], 3]} />}
      {type === 'torus' && <torusGeometry args={[scale[0], 0.3, 16, 100]} />}
      <meshStandardMaterial 
        color={isDragging ? "#ffffff" : "#f8fafc"} 
        roughness={0.1}
        metalness={0.8}
        emissive={isDragging ? "#ffffff" : "#000000"}
        emissiveIntensity={isDragging ? 0.2 : 0}
      />
    </mesh>
  );
};
