import { Level } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    shapeType: 'cube',
    shapeScale: [1, 1, 1],
    slotRotation: [0, 0, 0],
    instruction: 'Align the cube and drop it into the slot.',
  },
  {
    id: 2,
    shapeType: 'cylinder',
    shapeScale: [0.8, 1.5, 0.8],
    slotRotation: [Math.PI / 4, 0, 0],
    instruction: 'Rotate the cylinder to match the tilted slot.',
  },
  {
    id: 3,
    shapeType: 'prism',
    shapeScale: [1, 1, 1],
    slotRotation: [0, Math.PI / 3, Math.PI / 6],
    instruction: 'A complex angle requires precision.',
  },
  {
    id: 4,
    shapeType: 'cube',
    shapeScale: [1.5, 0.5, 1.5],
    slotRotation: [0, Math.PI / 4, 0],
    instruction: 'Flat shapes are tricky to balance.',
  },
  {
    id: 5,
    shapeType: 'torus',
    shapeScale: [1, 1, 1],
    slotRotation: [Math.PI / 2, 0, 0],
    instruction: 'The final challenge: The Ring.',
  }
];

export const COLORS = {
  background: '#f5f5f4', // Warm stone
  ink: '#1c1917', // Dark stone
  accent: '#10b981', // Emerald
  error: '#ef4444', // Red
  shape: '#ffffff',
  slot: '#e7e5e4',
};
