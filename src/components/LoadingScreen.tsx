import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoaded?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [phase, setPhase] = useState<'word' | 'shape' | 'exit'>('word');

  useEffect(() => {
    const shapeTimer = window.setTimeout(() => setPhase('shape'), 550);
    const exitTimer = window.setTimeout(() => setPhase('exit'), 1900);
    const finishTimer = window.setTimeout(() => onLoaded?.(), 2250);
    return () => {
      window.clearTimeout(shapeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onLoaded]);

  return (
    <div className={`fixed inset-0 z-[9999] bg-[#f8f8f8] flex items-center justify-center transition-opacity duration-300 ${phase === 'exit' ? 'opacity-0' : 'opacity-100'}`}>
      <div className={`cx-loader-mark ${phase === 'word' ? 'cx-loader-word' : 'cx-loader-shape'}`}>
        <span>CX</span>
      </div>
    </div>
  );
};
