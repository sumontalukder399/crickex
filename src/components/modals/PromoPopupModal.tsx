import React from 'react';
import { X, Sparkles, Trophy, ArrowRight, ShieldCheck } from 'lucide-react';
import { ModalType } from '../../types';

interface PromoPopupProps {
  onClose: () => void;
  onOpenDeposit: () => void;
}

export const PromoPopupModal: React.FC<PromoPopupProps> = ({ onClose, onOpenDeposit }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in zoom-in-95">
      <div className="bg-gradient-to-b from-[#0c5ba6] via-[#084885] to-[#042852] rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border-2 border-amber-400/40 text-white relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors z-20 border border-white/20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Banner Artwork Area */}
        <div className="p-6 text-center space-y-3 relative overflow-hidden pt-8">
          <div className="inline-flex items-center gap-1 bg-amber-400/20 border border-amber-300/40 text-amber-300 px-3 py-0.5 rounded-full text-xs font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>অফিসিয়াল স্পনসর অফার</span>
          </div>

          <div className="space-y-1">
            <div className="text-5xl font-black font-['Outfit'] text-amber-300 drop-shadow-md">
              ২০০%
            </div>
            <div className="text-xl font-extrabold tracking-tight">
              প্রগ্রেসিভ স্পোর্টস বোনাস
            </div>
            <div className="text-xs text-blue-200 font-semibold">
              ক্যারিবিয়ান প্রিমিয়ার লীগ ২০২৬
            </div>
          </div>

          <div className="py-2">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/15 text-xs text-left space-y-1">
              <div className="flex items-center justify-between text-amber-300 font-bold">
                <span>সর্বোচ্চ বোনাস:</span>
                <span>৳ ২০,০০০</span>
              </div>
              <div className="flex items-center justify-between text-blue-100">
                <span>ন্যূনতম ডিপোজিট:</span>
                <span>৳ ৫০০</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenDeposit();
            }}
            className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black rounded-xl text-base shadow-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all"
          >
            <span>এখনই খেলুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
