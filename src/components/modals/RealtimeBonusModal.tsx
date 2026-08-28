import React, { useState } from 'react';
import { X, Award, CheckCircle2, Coins, Sparkles, Clock, History } from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserAccount } from '../../types';

interface RealtimeBonusProps {
  user: UserAccount;
  onClose: () => void;
  onClaimBonus: (amount: number) => void;
}

export const RealtimeBonusModal: React.FC<RealtimeBonusProps> = ({
  user,
  onClose,
  onClaimBonus,
}) => {
  const [tab, setTab] = useState<'rebate' | 'rescue'>('rebate');
  const [claimed, setClaimed] = useState(false);

  const handleClaim = () => {
    if (claimed || user.realtimeBonus <= 0) return;
    onClaimBonus(user.realtimeBonus);
    setClaimed(true);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <span className="font-bold text-lg">রিয়েল-টাইম বোনাস</span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => setTab('rebate')}
            className={`flex-1 py-3 text-sm font-bold text-center ${
              tab === 'rebate' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            রিবেট
          </button>
          <button
            onClick={() => setTab('rescue')}
            className={`flex-1 py-3 text-sm font-bold text-center ${
              tab === 'rescue' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            উদ্ধার
          </button>
        </div>

        {/* Content Box matching video */}
        <div className="p-6 space-y-4 text-sm">
          {tab === 'rebate' ? (
            <>
              {/* Cash Reward Card */}
              <div className="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-2xl p-6 text-white text-center space-y-3 shadow-lg relative overflow-hidden">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                  উপলব্ধ পরিমাণ
                </div>
                <div className="text-4xl font-black font-mono text-amber-300">
                  ৳ {claimed ? '০.০০' : user.realtimeBonus.toFixed(2)}
                </div>

                <button
                  onClick={handleClaim}
                  disabled={claimed || user.realtimeBonus <= 0}
                  className={`w-full py-2.5 rounded-xl font-extrabold text-sm shadow-md transition-all ${
                    claimed || user.realtimeBonus <= 0
                      ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                      : 'bg-amber-400 hover:bg-amber-300 text-slate-950 transform active:scale-95'
                  }`}
                >
                  {claimed ? 'দাবি সম্পন্ন হয়েছে' : 'দাবি করুন'}
                </button>
              </div>

              {/* Stats Summary */}
              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <div className="text-slate-500">আজ দাবি করা হয়েছে</div>
                  <div className="text-sm font-bold text-slate-800 mt-1 font-mono">
                    {claimed ? `৳ ${user.realtimeBonus.toFixed(2)}` : '৳ ০.০০'}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <div className="text-slate-500">এই মাসে দাবি করা হয়েছে</div>
                  <div className="text-sm font-bold text-slate-800 mt-1 font-mono">৳ ৫০০.০০</div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-[#0c5ba6]">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-800">রেসকিউ বোনাস</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                লসের ক্ষেত্রে আপনি প্রতি সপ্তাহে সর্বোচ্চ ১০% ক্যাশব্যাক রেসকিউ বোনাস পাওয়ার যোগ্য।
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600">
                পরবর্তী উদ্ধার হিসাব: <span className="font-bold text-[#0c5ba6]">রবিবার রাত ১২:০০</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
