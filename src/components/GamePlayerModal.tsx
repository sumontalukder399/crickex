import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Maximize2, 
  Minimize2, 
  Volume2, 
  VolumeX, 
  RotateCw, 
  Play, 
  Sparkles, 
  Trophy, 
  Coins, 
  Zap,
  ArrowLeft,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GameItem, UserAccount } from '../types';

interface GamePlayerModalProps {
  game: GameItem | null;
  user: UserAccount;
  onClose: () => void;
  onUpdateBalance: (delta: number) => void;
}

export const GamePlayerModal: React.FC<GamePlayerModalProps> = ({
  game,
  user,
  onClose,
  onUpdateBalance,
}) => {
  if (!game) return null;

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [betAmount, setBetAmount] = useState(100);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastWin, setLastWin] = useState(0);
  const [gameMessage, setGameMessage] = useState('আপনার বাজি ধরে স্পিন করুন!');
  
  // Aviator specific state
  const [aviatorMultiplier, setAviatorMultiplier] = useState(1.00);
  const [aviatorRunning, setAviatorRunning] = useState(false);
  const [aviatorCrashed, setAviatorCrashed] = useState(false);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  const aviatorTimerRef = useRef<any>(null);

  // Slots symbols state
  const symbols = ['👑', '💎', '♠️', '♥️', '♦️', '♣️', '⭐', '🔥', '🎰'];
  const [reels, setReels] = useState<string[]>(['💎', '👑', '⭐', '🎰', '💎']);

  // Handle Aviator Start
  const startAviator = () => {
    if (user.balance < betAmount) {
      setGameMessage('অপর্যাপ্ত ব্যালেন্স! দয়া করে ডিপোজিট করুন।');
      return;
    }

    onUpdateBalance(-betAmount);
    setAviatorMultiplier(1.00);
    setAviatorRunning(true);
    setAviatorCrashed(false);
    setHasCashedOut(false);
    setLastWin(0);
    setGameMessage('বিমান উড়ছে... যেকোনো সময় ক্যাশ-আউট করুন!');

    const crashPoint = Math.random() < 0.2 ? 1.2 : Number((1.1 + Math.random() * 5.5).toFixed(2));

    let current = 1.00;
    aviatorTimerRef.current = setInterval(() => {
      current += 0.04;
      setAviatorMultiplier(Number(current.toFixed(2)));

      if (current >= crashPoint) {
        clearInterval(aviatorTimerRef.current);
        setAviatorRunning(false);
        setAviatorCrashed(true);
        setGameMessage(`বিমান ক্র্যাশ করেছে ${crashPoint}x এ!`);
      }
    }, 60);
  };

  const cashOutAviator = () => {
    if (!aviatorRunning || hasCashedOut) return;
    clearInterval(aviatorTimerRef.current);
    setAviatorRunning(false);
    setHasCashedOut(true);

    const win = Math.floor(betAmount * aviatorMultiplier);
    setLastWin(win);
    onUpdateBalance(win);
    setGameMessage(`অভিনন্দন! আপনি ${aviatorMultiplier.toFixed(2)}x এ ক্যাশ-আউট করেছেন এবং ৳ ${win} জিতেছেন!`);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Handle Slot Spin
  const spinSlot = () => {
    if (isSpinning) return;
    if (user.balance < betAmount) {
      setGameMessage('অপর্যাপ্ত ব্যালেন্স! ডিপোজিট করুন।');
      return;
    }

    onUpdateBalance(-betAmount);
    setIsSpinning(true);
    setLastWin(0);
    setGameMessage('রিল ঘুরছে...');

    let spins = 0;
    const interval = setInterval(() => {
      setReels([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
      ]);
      spins++;

      if (spins > 15) {
        clearInterval(interval);
        setIsSpinning(false);

        // Win evaluation
        const winChance = Math.random();
        let finalReels = [];
        let win = 0;

        if (winChance > 0.45) {
          const winSymbol = symbols[Math.floor(Math.random() * symbols.length)];
          finalReels = [winSymbol, winSymbol, winSymbol, winSymbol, winSymbol];
          win = betAmount * (winChance > 0.85 ? 5 : 2.5);
          setReels(finalReels);
          setLastWin(win);
          onUpdateBalance(win);
          setGameMessage(`বিগ উইন! আপনি ৳ ${win} জিতেছেন!`);

          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.5 }
          });
        } else {
          setGameMessage('পরের বার চেষ্টা করুন!');
        }
      }
    }, 80);
  };

  useEffect(() => {
    return () => {
      if (aviatorTimerRef.current) clearInterval(aviatorTimerRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-1 sm:p-4 animate-in fade-in">
      <div className={`bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl flex flex-col transition-all duration-300 ${
        isFullscreen ? 'w-full h-full rounded-none' : 'w-full max-w-4xl h-[90vh]'
      }`}>
        
        {/* Game Window Header */}
        <div className="bg-[#0c5ba6] px-4 py-2.5 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
              title="লবিতে ফিরে যান"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm sm:text-base">{game.name}</span>
              <span className="text-[11px] bg-emerald-500/90 text-white px-2 py-0.5 rounded font-mono font-bold">
                {game.provider}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-[#073c6e] px-3 py-1 rounded-lg text-xs font-mono font-bold text-amber-300 border border-blue-400/30 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              <span>৳ {user.balance.toFixed(2)}</span>
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-blue-200 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-blue-200 transition-colors hidden sm:inline-flex"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Game Canvas Area */}
        <div className="flex-1 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 flex flex-col items-center justify-center relative overflow-hidden">
          
          {/* Aviator Simulation View */}
          {game.category === 'crash' ? (
            <div className="w-full max-w-2xl bg-slate-900 border-2 border-red-500/30 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between h-[360px] relative overflow-hidden shadow-2xl">
              <div className="w-full flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1 text-red-400 font-bold">
                  <Flame className="w-4 h-4" /> AVIATOR PRO LIVE
                </span>
                <span>RTP 97%</span>
              </div>

              {/* Multiplier Big Display */}
              <div className="my-auto text-center space-y-2">
                <div className={`text-5xl sm:text-7xl font-black font-mono tracking-wider transition-transform ${
                  aviatorCrashed ? 'text-red-500 scale-95' : aviatorRunning ? 'text-emerald-400 scale-110' : 'text-white'
                }`}>
                  {aviatorMultiplier.toFixed(2)}x
                </div>

                {aviatorCrashed && (
                  <div className="text-red-400 font-bold text-sm bg-red-950/60 px-4 py-1 rounded-full border border-red-500/40">
                    Flew Away / বিমান ক্র্যাশ করেছে!
                  </div>
                )}
                {hasCashedOut && (
                  <div className="text-emerald-400 font-bold text-sm bg-emerald-950/60 px-4 py-1 rounded-full border border-emerald-500/40">
                    ৳ {lastWin} ক্যাশ-আউট সম্পন্ন!
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="w-full flex items-center justify-center gap-4">
                {!aviatorRunning ? (
                  <button
                    onClick={startAviator}
                    className="w-full sm:w-64 py-3 bg-[#22c55e] hover:bg-[#16a34a] text-slate-950 font-black rounded-xl text-base shadow-xl transform active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-slate-950" />
                    <span>বাজি ধরুন (৳ {betAmount})</span>
                  </button>
                ) : (
                  <button
                    onClick={cashOutAviator}
                    disabled={hasCashedOut}
                    className={`w-full sm:w-64 py-3 font-black rounded-xl text-base shadow-xl transform active:scale-95 transition-all flex items-center justify-center gap-2 ${
                      hasCashedOut 
                        ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-900 animate-pulse'
                    }`}
                  >
                    <Zap className="w-5 h-5 fill-current" />
                    <span>ক্যাশ আউট (৳ {Math.floor(betAmount * aviatorMultiplier)})</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Slots & Table Games Simulation */
            <div className="w-full max-w-2xl bg-gradient-to-b from-blue-950/80 to-slate-900 border-2 border-amber-500/40 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between min-h-[360px] shadow-2xl">
              
              {/* Top Banner */}
              <div className="w-full flex items-center justify-between text-xs text-amber-300 font-bold">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4" /> {game.bnName}
                </span>
                <span>মেগা জ্যাকপট পুল: ৳ ৮৫,০০,০০০</span>
              </div>

              {/* 5-Reel Slot Matrix */}
              <div className="my-6 w-full flex items-center justify-center gap-2 sm:gap-4 bg-slate-950 p-4 rounded-xl border border-blue-400/30 shadow-inner">
                {reels.map((symbol, idx) => (
                  <div
                    key={idx}
                    className={`w-14 h-20 sm:w-20 sm:h-28 rounded-lg bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-amber-400/50 flex items-center justify-center text-3xl sm:text-5xl shadow-lg transition-transform ${
                      isSpinning ? 'animate-bounce' : 'transform hover:scale-105'
                    }`}
                  >
                    {symbol}
                  </div>
                ))}
              </div>

              {/* Spin Action */}
              <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={spinSlot}
                  disabled={isSpinning}
                  className={`w-full sm:w-64 py-3 rounded-xl font-black text-base shadow-xl flex items-center justify-center gap-2 transition-all ${
                    isSpinning
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 transform active:scale-95'
                  }`}
                >
                  <RotateCw className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
                  <span>{isSpinning ? 'ঘুরছে...' : `স্পিন করুন (৳ ${betAmount})`}</span>
                </button>
              </div>
            </div>
          )}

          {/* Live Status Message */}
          <div className="mt-4 text-center text-xs sm:text-sm font-semibold text-slate-300">
            {gameMessage}
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="bg-slate-950 px-4 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          {/* Bet Size Chips */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-medium">বাজির পরিমাণ:</span>
            {[50, 100, 200, 500, 1000].map((amt) => (
              <button
                key={amt}
                onClick={() => setBetAmount(amt)}
                className={`px-2.5 py-1 rounded-md font-mono font-bold transition-colors ${
                  betAmount === amt
                    ? 'bg-[#0c5ba6] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                ৳{amt}
              </button>
            ))}
          </div>

          {/* Last Win Amount */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">মোট জয়:</span>
            <span className="font-mono font-black text-base text-emerald-400">
              ৳ {lastWin.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
