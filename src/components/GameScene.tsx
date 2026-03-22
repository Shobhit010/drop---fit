import React, { useState, useCallback, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics, usePlane } from '@react-three/cannon';
import { Sky, ContactShadows, Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Vector3, Euler } from 'three';
import { Shape } from './Shape';
import { Slot } from './Slot';
import { LEVELS, COLORS } from '../constants';
import confetti from 'canvas-confetti';

function Floor() {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], position: [0, 0, 0] }));
  return (
    <mesh ref={ref as any} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color={COLORS.background} transparent opacity={0} />
    </mesh>
  );
}

export const GameScene: React.FC<{
  levelIndex: number;
  onLevelComplete: () => void;
}> = ({ levelIndex, onLevelComplete }) => {
  const level = LEVELS[levelIndex];
  const [isCorrect, setIsCorrect] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [key, setKey] = useState(0); // Used to reset the level

  const checkFit = useCallback((pos: Vector3, rot: Euler) => {
    // Logic to check if position and rotation match the slot
    const posThreshold = 0.5;
    const rotThreshold = 0.2;

    const targetRot = new Euler(...level.slotRotation);
    
    const dist = pos.distanceTo(new Vector3(0, 0, 0));
    
    // Normalize rotations for comparison
    const rotDiff = Math.abs(rot.x - targetRot.x) + 
                   Math.abs(rot.y - targetRot.y) + 
                   Math.abs(rot.z - targetRot.z);

    // Some shapes have rotational symmetry (like cube, cylinder)
    // For now, we'll use a simplified check
    if (dist < posThreshold && (rotDiff < rotThreshold || rotDiff > Math.PI * 2 - rotThreshold)) {
      setIsCorrect(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: [COLORS.accent, '#ffffff']
      });
      setTimeout(() => {
        onLevelComplete();
        setIsCorrect(false);
      }, 2000);
    }
  }, [level, onLevelComplete]);

  // Reset level state when levelIndex changes
  useEffect(() => {
    setIsCorrect(false);
    setKey(prev => prev + 1);
  }, [levelIndex]);

  return (
    <div className="w-full h-full bg-stone-100">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[5, 5, 5]} fov={50} />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2.1}
          enabled={!isDragging}
        />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />
        <pointLight position={[-10, -10, -10]} />
        
        <Physics gravity={[0, -9.81, 0]}>
          <Floor />
          <Shape 
            key={key}
            type={level.shapeType} 
            scale={level.shapeScale} 
            position={[0, 5, 0]} 
            onDrop={checkFit}
            isDragging={isDragging}
            setIsDragging={setIsDragging}
          />
        </Physics>

        <Slot 
          type={level.shapeType} 
          scale={level.shapeScale} 
          rotation={level.slotRotation} 
          isCorrect={isCorrect}
        />

        <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};
