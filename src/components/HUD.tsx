import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, Move, CheckCircle2, ArrowRight } from 'lucide-react';
import { LEVELS } from '../constants';

interface HUDProps {
  levelIndex: number;
  instruction: string;
  isComplete: boolean;
  onNext: () => void;
  onReset: () => void;
}

export const HUD: React.FC<HUDProps> = ({ levelIndex, instruction, isComplete, onNext, onReset }) => {
  return (
    <div className="absolute inset-0 z-40 pointer-events-none flex flex-col justify-between p-8 md:p-12">
      {/* Top Bar */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-light tracking-tighter text-stone-900 uppercase"
          >
            Drop & Fit
          </motion.h1>
          <div className="flex gap-1">
            {LEVELS.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 w-8 rounded-full transition-colors duration-500 ${
                  i <= levelIndex ? 'bg-stone-900' : 'bg-stone-300'
                }`}
              />
            ))}
          </div>
        </div>
        
        <div className="text-right flex flex-col items-end gap-2">
          <div>
            <p className="text-xs font-medium text-stone-400 uppercase tracking-widest">Level</p>
            <p className="text-3xl font-light text-stone-900">{levelIndex + 1}</p>
          </div>
          <button 
            onClick={() => {
              console.log("Reset clicked");
              onReset();
            }}
            className="pointer-events-auto cursor-pointer p-2 bg-white rounded-full border border-stone-200 text-stone-400 hover:text-stone-900 hover:border-stone-400 transition-all shadow-sm z-50"
            title="Reset Level"
          >
            <RotateCw size={14} />
          </button>
        </div>
      </div>

      {/* Center Instruction */}
      <AnimatePresence mode="wait">
        {!isComplete && (
          <motion.div 
            key="instruction"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="self-center bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-stone-200 shadow-sm"
          >
            <p className="text-sm font-medium text-stone-600">{instruction}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Controls/Feedback */}
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-stone-400">
            <div className="p-2 bg-white rounded-lg border border-stone-100 shadow-sm">
              <Move size={16} />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold">Drag to move</span>
          </div>
          <div className="flex items-center gap-3 text-stone-400">
            <div className="p-2 bg-white rounded-lg border border-stone-100 shadow-sm">
              <RotateCw size={16} />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold">X, Y, Z to rotate</span>
          </div>
        </div>

        <AnimatePresence>
          {isComplete && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={() => {
                console.log("Next clicked");
                onNext();
              }}
              className="pointer-events-auto cursor-pointer flex items-center gap-3 bg-emerald-500 text-white px-8 py-4 rounded-2xl shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-colors group z-50"
            >
              <span className="font-medium">Next Level</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
