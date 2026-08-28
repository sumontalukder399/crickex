import React, { useState } from 'react';
import { X, Trophy, Flame, Crown, Medal, Award, Calendar, Sparkles } from 'lucide-react';
import { LEADERBOARD_WINNERS } from '../../data/mockData';

interface LeaderboardProps {
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'daily' | 'weekly'>('daily');
  const [gameCategory, setGameCategory] = useState<'all' | 'aviator' | 'superace'>('all');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-300" />
            <span className="font-bold text-lg">বিজয়ীদের তালিকা</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Feature Banner */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-600 p-4 text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-amber-200">সুপার উইনার টুর্নামেন্ট</div>
            <div className="text-xl font-black font-['Outfit']">LEADERBOARD</div>
            <div className="text-[11px] text-amber-100 mt-0.5">দৈনিক জ্যাকপট প্রাইসপুল: ৳ ৫,০০,০০০</div>
          </div>
          <div className="text-4xl animate-bounce">🏆</div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => setTab('daily')}
            className={`flex-1 py-2.5 text-xs font-bold text-center ${
              tab === 'daily' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            শীর্ষ তালিকা (দৈনিক)
          </button>
          <button
            onClick={() => setTab('weekly')}
            className={`flex-1 py-2.5 text-xs font-bold text-center ${
              tab === 'weekly' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            প্রথম যে পৌঁছাবে (উইকলি)
          </button>
        </div>

        {/* Winners List matching video */}
        <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar space-y-2">
          {LEADERBOARD_WINNERS.map((w) => (
            <div
              key={w.rank}
              className="bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  w.rank === 1
                    ? 'bg-amber-400 text-slate-900 shadow-md'
                    : w.rank === 2
                    ? 'bg-slate-300 text-slate-800'
                    : w.rank === 3
                    ? 'bg-amber-700 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {w.rank}
                </div>

                <div>
                  <div className="font-bold text-slate-800 text-xs">{w.user}</div>
                  <div className="text-[11px] text-slate-400">{w.game}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {w.multiplier}
                </div>
                <div className="text-[11px] font-bold text-slate-700 mt-0.5">
                  {w.winAmount}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-center text-slate-500">
          প্রতি ৩০ মিনিটে লিডারবোর্ড আপডেট হয়।
        </div>
      </div>
    </div>
  );
};
