import React, { useState } from 'react';
import { X, FileText, Filter, Calendar, TrendingUp, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { MOCK_BET_RECORDS } from '../../data/mockData';

interface BettingRecordsProps {
  onClose: () => void;
}

export const BettingRecordsModal: React.FC<BettingRecordsProps> = ({ onClose }) => {
  const [filter, setFilter] = useState<'all' | 'sports' | 'casino' | 'slots'>('all');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <span className="font-bold text-lg">বাজি রেকর্ডস</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          {['all', 'sports', 'casino', 'slots'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-colors ${
                filter === cat
                  ? 'bg-[#0c5ba6] text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
              }`}
            >
              {cat === 'all' ? 'সব বাজি' : cat === 'sports' ? 'স্পোর্টস' : cat === 'casino' ? 'ক্যাসিনো' : 'স্লটস'}
            </button>
          ))}
        </div>

        {/* Records Table */}
        <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar space-y-2">
          {MOCK_BET_RECORDS.map((bet) => (
            <div
              key={bet.id}
              className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:border-[#0c5ba6]/30 transition-colors flex items-center justify-between text-xs"
            >
              <div className="space-y-1">
                <div className="font-bold text-slate-800 text-sm">{bet.gameTitle}</div>
                <div className="text-[11px] text-slate-400 flex items-center gap-2">
                  <span>{bet.gameType}</span>
                  <span>•</span>
                  <span>{bet.time}</span>
                </div>
              </div>

              <div className="text-right space-y-1">
                <div className="font-mono font-bold text-slate-700">
                  বাজি: ৳ {bet.betAmount}
                </div>
                <div className="flex items-center justify-end gap-1 font-bold">
                  {bet.status === 'WON' ? (
                    <span className="text-emerald-600 font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      + ৳ {bet.payout} (জয়ী)
                    </span>
                  ) : (
                    <span className="text-rose-600 font-mono bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                      - ৳ {bet.betAmount} (হার)
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
