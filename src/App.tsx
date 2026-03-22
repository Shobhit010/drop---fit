import React, { useState } from 'react';
import { GameScene } from './components/GameScene';
import { HUD } from './components/HUD';
import { StartScreen } from './components/StartScreen';
import { LEVELS } from './constants';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [showWinScreen, setShowWinScreen] = useState(false);

  const [sceneKey, setSceneKey] = useState(0);

  const handleLevelComplete = () => {
    setIsLevelComplete(true);
  };

  const handleReset = () => {
    setSceneKey(prev => prev + 1);
    setIsLevelComplete(false);
  };

  const handleNextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(prev => prev + 1);
      setIsLevelComplete(false);
      setSceneKey(prev => prev + 1);
    } else {
      setShowWinScreen(true);
    }
  };

  const restartGame = () => {
    setCurrentLevelIndex(0);
    setIsLevelComplete(false);
    setShowWinScreen(false);
    setGameStarted(true);
    setSceneKey(prev => prev + 1);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-100 font-sans selection:bg-emerald-100">
      <AnimatePresence>
        {!gameStarted && (
          <motion.div
            key="start"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StartScreen onStart={() => setGameStarted(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {gameStarted && !showWinScreen && (
        <>
          <GameScene 
            key={sceneKey}
            levelIndex={currentLevelIndex} 
            onLevelComplete={handleLevelComplete} 
          />
          <HUD 
            levelIndex={currentLevelIndex}
            instruction={LEVELS[currentLevelIndex].instruction}
            isComplete={isLevelComplete}
            onNext={handleNextLevel}
            onReset={handleReset}
          />
        </>
      )}

      <AnimatePresence>
        {showWinScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-stone-900 text-white"
          >
            <div className="text-center space-y-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-5xl font-light tracking-tighter uppercase">Perfect Fit</h2>
                <p className="text-stone-400 mt-2 tracking-widest uppercase text-xs">All spatial challenges resolved</p>
              </motion.div>
              
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                onClick={restartGame}
                className="px-12 py-4 border border-white/20 rounded-full hover:bg-white hover:text-stone-900 transition-all uppercase tracking-widest text-xs font-bold"
              >
                Replay Experience
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
