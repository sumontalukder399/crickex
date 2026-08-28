import React, { useState } from 'react';
import { X, TrendingUp, CheckCircle2, Clock, ShieldCheck, AlertCircle } from 'lucide-react';

interface TurnoverProps {
  onClose: () => void;
}

export const TurnoverModal: React.FC<TurnoverProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'incomplete' | 'completed'>('incomplete');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            <span className="font-bold text-lg">টার্নওভার</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => setTab('incomplete')}
            className={`flex-1 py-3 text-xs font-bold text-center ${
              tab === 'incomplete' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            অসম্পূর্ণ টার্নওভার
          </button>
          <button
            onClick={() => setTab('completed')}
            className={`flex-1 py-3 text-xs font-bold text-center ${
              tab === 'completed' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            সম্পন্ন হয়েছে
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          {tab === 'incomplete' ? (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-xs">CPL ২০০% স্পোর্টস বোনাস</span>
                  <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                    সক্রিয়
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-600 font-medium">
                    <span>প্রয়োজনীয় টার্নওভার</span>
                    <span className="font-mono font-bold text-[#0c5ba6]">৳ ৬,০০০ / ৳ ১০,০০০</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#0c5ba6] h-full rounded-full w-3/5"></div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500">
                  বাকি পরিমাণ: <span className="font-bold text-slate-700">৳ ৪,০০০</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 text-xs">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <p className="font-semibold text-slate-600">সকল পূর্ববর্তী টার্নওভার সফলভাবে সম্পন্ন হয়েছে।</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
