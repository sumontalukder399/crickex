import React, { useState } from 'react';
import { 
  Trophy, 
  Activity, 
  ChevronRight, 
  Clock, 
  Zap, 
  ShieldCheck,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { CRICKET_MATCHES } from '../data/mockData';
import { CricketMatch, ModalType } from '../types';

interface LiveCricketExchangeProps {
  onOpenModal: (modal: ModalType) => void;
  onPlaceBet: (match: CricketMatch, team: string, type: 'BACK' | 'LAY', odds: number) => void;
}

export const LiveCricketExchange: React.FC<LiveCricketExchangeProps> = ({
  onOpenModal,
  onPlaceBet,
}) => {
  const [selectedMatch, setSelectedMatch] = useState<CricketMatch | null>(null);
  const [betSuccess, setBetSuccess] = useState<string | null>(null);

  const handleQuickBet = (match: CricketMatch, team: string, type: 'BACK' | 'LAY', odds: number) => {
    onPlaceBet(match, team, type, odds);
    setBetSuccess(`${team} (${type === 'BACK' ? 'ব্যাক' : 'লে'} @ ${odds.toFixed(2)}) এর ওপর ৳ ৫০০ সফলভাবে বাজি ধরা হয়েছে!`);
    setTimeout(() => {
      setBetSuccess(null);
    }, 4000);
  };

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-600 text-white shadow-sm">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-base sm:text-lg flex items-center gap-2">
              <span>লাইভ ক্রিকেট এক্সচেঞ্জ</span>
              <span className="flex items-center gap-1 text-[11px] bg-red-500 text-white px-2 py-0.5 rounded-full uppercase font-bold animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                LIVE
              </span>
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              সর্বোচ্চ অডস ও তাত্ক্ষণিক ক্যাশ-আউট সুবিধা
            </p>
          </div>
        </div>

        <button 
          onClick={() => onOpenModal('game-play')}
          className="text-xs font-bold text-[#0c5ba6] hover:text-[#084885] flex items-center gap-1 group bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
        >
          <span>সব ম্যাচ দেখুন</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Success Notification Alert */}
      {betSuccess && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm animate-in fade-in zoom-in-95">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{betSuccess}</span>
        </div>
      )}

      {/* Live Matches Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {CRICKET_MATCHES.map((match) => (
          <div 
            key={match.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            {/* Match Header Bar */}
            <div className="bg-gradient-to-r from-[#0c5ba6] to-[#084885] px-3.5 py-2 text-white flex items-center justify-between">
              <span className="text-xs font-bold truncate max-w-[200px]">
                {match.tournament}
              </span>
              <div className="flex items-center gap-1 text-[11px] bg-red-600/90 px-2 py-0.5 rounded font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                <span>লাইভ</span>
              </div>
            </div>

            {/* Match Scoreboard */}
            <div className="p-3.5 space-y-3">
              {/* Team A */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{match.teamA.flag}</span>
                  <div>
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">{match.teamA.name}</span>
                    {match.teamA.overs && (
                      <div className="text-[10px] text-slate-400">{match.teamA.overs}</div>
                    )}
                  </div>
                </div>
                <div className="font-extrabold text-[#0c5ba6] font-mono text-sm sm:text-base">
                  {match.teamA.score}
                </div>
              </div>

              {/* Team B */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{match.teamB.flag}</span>
                  <div>
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">{match.teamB.name}</span>
                    {match.teamB.overs && (
                      <div className="text-[10px] text-slate-400">{match.teamB.overs}</div>
                    )}
                  </div>
                </div>
                <div className="font-extrabold text-slate-700 font-mono text-sm sm:text-base">
                  {match.teamB.score}
                </div>
              </div>

              {/* Status ticker */}
              <div className="bg-amber-50 border border-amber-200/80 rounded-md px-2.5 py-1 text-[11px] text-amber-900 font-medium flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{match.liveStatusText}</span>
              </div>

              {/* Odds Market: Back (Blue) & Lay (Pink) */}
              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
                {/* Team A Odds Box */}
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 truncate text-center">
                    {match.teamA.name.split(' ')[0]}
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-center font-mono">
                    <button
                      onClick={() => handleQuickBet(match, match.teamA.name, 'BACK', match.market.backA)}
                      className="bg-blue-100 hover:bg-blue-200 border border-blue-300 text-blue-900 rounded p-1.5 transition-colors active:scale-95 group"
                    >
                      <div className="text-xs font-black">{match.market.backA.toFixed(2)}</div>
                      <div className="text-[9px] text-blue-600 font-sans font-bold">ব্যাক</div>
                    </button>
                    <button
                      onClick={() => handleQuickBet(match, match.teamA.name, 'LAY', match.market.layA)}
                      className="bg-pink-100 hover:bg-pink-200 border border-pink-300 text-pink-900 rounded p-1.5 transition-colors active:scale-95 group"
                    >
                      <div className="text-xs font-black">{match.market.layA.toFixed(2)}</div>
                      <div className="text-[9px] text-pink-600 font-sans font-bold">লে</div>
                    </button>
                  </div>
                </div>

                {/* Team B Odds Box */}
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 truncate text-center">
                    {match.teamB.name.split(' ')[0]}
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-center font-mono">
                    <button
                      onClick={() => handleQuickBet(match, match.teamB.name, 'BACK', match.market.backB)}
                      className="bg-blue-100 hover:bg-blue-200 border border-blue-300 text-blue-900 rounded p-1.5 transition-colors active:scale-95 group"
                    >
                      <div className="text-xs font-black">{match.market.backB.toFixed(2)}</div>
                      <div className="text-[9px] text-blue-600 font-sans font-bold">ব্যাক</div>
                    </button>
                    <button
                      onClick={() => handleQuickBet(match, match.teamB.name, 'LAY', match.market.layB)}
                      className="bg-pink-100 hover:bg-pink-200 border border-pink-300 text-pink-900 rounded p-1.5 transition-colors active:scale-95 group"
                    >
                      <div className="text-xs font-black">{match.market.layB.toFixed(2)}</div>
                      <div className="text-[9px] text-pink-600 font-sans font-bold">লে</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
