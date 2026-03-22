import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-stone-50 pointer-events-auto">
      <div className="max-w-md w-full px-8 text-center space-y-12">
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl font-light tracking-tighter text-stone-900 uppercase">
              Drop <span className="text-stone-300">&</span> Fit
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-stone-500 font-light tracking-wide"
          >
            A spatial reasoning experiment in precision and physics.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <button
            onClick={() => {
              console.log("Start clicked");
              onStart();
            }}
            className="group relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-sm font-medium text-gray-900 rounded-full bg-gradient-to-br from-stone-200 to-stone-400 hover:text-white focus:ring-4 focus:outline-none focus:ring-stone-100 cursor-pointer pointer-events-auto z-10"
          >
            <span className="relative px-12 py-4 transition-all ease-in duration-75 bg-white rounded-full group-hover:bg-opacity-0 flex items-center gap-3">
              <Play size={18} className="fill-current" />
              <span className="uppercase tracking-widest font-bold text-xs">Begin Experience</span>
            </span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.2 }}
          className="grid grid-cols-3 gap-8 pt-12 border-t border-stone-200"
        >
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold tracking-tighter">Precision</p>
            <div className="h-0.5 bg-stone-900 w-full" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold tracking-tighter">Physics</p>
            <div className="h-0.5 bg-stone-900 w-full" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold tracking-tighter">Spatial</p>
            <div className="h-0.5 bg-stone-900 w-full" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
