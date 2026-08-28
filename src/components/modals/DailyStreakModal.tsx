import React, { useState } from 'react';
import { X, Calendar, Gift, CheckCircle2, Zap, Lock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserAccount } from '../../types';

interface DailyStreakProps {
  user: UserAccount;
  onClose: () => void;
  onCheckInSuccess: () => void;
}

export const DailyStreakModal: React.FC<DailyStreakProps> = ({
  user,
  onClose,
  onCheckInSuccess,
}) => {
  const [checkedIn, setCheckedIn] = useState(user.dailyCheckedInToday);

  const streakDays = [
    { day: 1, reward: '৳৫০ ক্যাশ', spins: '১ স্পিন', icon: '🎁', unlocked: true },
    { day: 2, reward: '৳১০০ ক্যাশ', spins: '২ স্পিন', icon: '🎁', unlocked: true },
    { day: 3, reward: '৳১৫০ ক্যাশ', spins: '৩ স্পিন', icon: '🎁', unlocked: true },
    { day: 4, reward: '৳২০০ ক্যাশ', spins: '৫ স্পিন', icon: '🎁', unlocked: false },
    { day: 5, reward: '৳৩০০ ক্যাশ', spins: '৭ স্পিন', icon: '🎁', unlocked: false },
    { day: 6, reward: '৳৫০০ ক্যাশ', spins: '১০ স্পিন', icon: '🎁', unlocked: false },
    { day: 7, reward: '৳১০০০ মেগা', spins: '২০ স্পিন', icon: '👑', unlocked: false },
  ];

  const handleCheckIn = () => {
    if (checkedIn) return;
    setCheckedIn(true);
    onCheckInSuccess();

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <span className="font-bold text-lg">দৈনিক স্ট্রিক চ্যালেঞ্জ</span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Banner with 7 Day Grid */}
        <div className="p-6 space-y-4 text-sm">
          
          {/* Days Ribbon */}
          <div className="grid grid-cols-7 gap-1">
            {streakDays.map((d) => {
              const isCurrentDay = d.day === user.dailyStreak;
              const isPassed = d.day < user.dailyStreak;

              return (
                <div
                  key={d.day}
                  className={`flex flex-col items-center p-2 rounded-xl text-center border transition-all ${
                    isPassed
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : isCurrentDay
                      ? 'bg-[#0c5ba6] border-[#0c5ba6] text-white shadow-md transform scale-105'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span className="text-[10px] font-bold">দিন {d.day}</span>
                  <span className="text-base my-0.5">{d.icon}</span>
                  {isPassed ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 mt-0.5" />
                  ) : isCurrentDay ? (
                    <span className="text-[9px] font-bold text-amber-300">আজ</span>
                  ) : (
                    <Lock className="w-3 h-3 text-slate-300 mt-0.5" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Reward Feature Card matching video */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-rose-500" />
                <span>আজকের পুরস্কার</span>
              </span>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[11px]">
                দিন ৩ বোনাস
              </span>
            </div>

            <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
              <div>
                <div className="text-xs text-slate-500">দৈনিক রিওয়ার্ড</div>
                <div className="text-base font-black text-[#0c5ba6]">৳ ১৫০ ক্যাশ + ৩টি ফ্রি স্পিন</div>
              </div>
              <span className="text-2xl">🎁</span>
            </div>
          </div>

          {/* Deposit Goal Tracker */}
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between text-slate-600 font-medium">
              <span>দৈনিক ডিপোজিট টার্গেট</span>
              <span className="font-bold text-emerald-600">১০০% সম্পন্ন</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-[#22c55e] h-full rounded-full w-full"></div>
            </div>
          </div>

          {/* Check-in Action Button */}
          <button
            onClick={handleCheckIn}
            disabled={checkedIn}
            className={`w-full py-3 rounded-xl font-extrabold text-base shadow-md transition-all ${
              checkedIn
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-[#22c55e] hover:bg-[#16a34a] text-white transform active:scale-98'
            }`}
          >
            {checkedIn ? 'আজকের চেক-ইন সম্পন্ন' : 'চেক-ইন করুন'}
          </button>
        </div>
      </div>
    </div>
  );
};
