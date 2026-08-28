import React, { useState } from 'react';
import { X, Receipt, CheckCircle2, ArrowDownLeft, ArrowUpRight, Gift } from 'lucide-react';
import { MOCK_TRANSACTIONS } from '../../data/mockData';

interface TransactionsProps {
  onClose: () => void;
}

export const TransactionRecordsModal: React.FC<TransactionsProps> = ({ onClose }) => {
  const [filter, setFilter] = useState<'all' | 'deposit' | 'withdraw' | 'bonus'>('all');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            <span className="font-bold text-lg">লেনদেনের রেকর্ড</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center gap-1 text-xs">
          {[
            { id: 'all', label: 'সব' },
            { id: 'deposit', label: 'ডিপোজিট' },
            { id: 'withdraw', label: 'উত্তোলন' },
            { id: 'bonus', label: 'বোনাস' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id as any)}
              className={`flex-1 py-1.5 rounded-lg font-bold text-center transition-colors ${
                filter === t.id
                  ? 'bg-[#0c5ba6] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar space-y-2">
          {MOCK_TRANSACTIONS.map((trx) => (
            <div
              key={trx.id}
              className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:border-[#0c5ba6]/30 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl ${
                  trx.type === 'DEPOSIT'
                    ? 'bg-emerald-100 text-emerald-700'
                    : trx.type === 'WITHDRAWAL'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-purple-100 text-purple-700'
                }`}>
                  {trx.type === 'DEPOSIT' ? <ArrowDownLeft className="w-4 h-4" /> : trx.type === 'WITHDRAWAL' ? <ArrowUpRight className="w-4 h-4" /> : <Gift className="w-4 h-4" />}
                </div>
                <div>
                  <div className="font-bold text-slate-800">{trx.method}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{trx.trxId} • {trx.date}</div>
                </div>
              </div>

              <div className="text-right">
                <div className={`font-mono font-bold text-sm ${
                  trx.type === 'DEPOSIT' || trx.type === 'BONUS' ? 'text-emerald-600' : 'text-slate-800'
                }`}>
                  {trx.type === 'DEPOSIT' || trx.type === 'BONUS' ? '+' : '-'} ৳ {trx.amount.toFixed(2)}
                </div>
                <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.2 rounded">
                  সফল
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
