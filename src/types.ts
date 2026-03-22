export type ShapeType = 'cube' | 'cylinder' | 'sphere' | 'prism' | 'torus';

export interface Level {
  id: number;
  shapeType: ShapeType;
  shapeScale: [number, number, number];
  slotRotation: [number, number, number];
  instruction: string;
}

export interface GameState {
  currentLevelIndex: number;
  isLevelComplete: boolean;
  score: number;
  isDragging: boolean;
}
