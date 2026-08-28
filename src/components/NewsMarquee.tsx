import React from 'react';
import { Volume2, Megaphone, ChevronRight } from 'lucide-react';
import { ModalType } from '../types';

interface NewsMarqueeProps {
  onOpenModal?: (modal: ModalType) => void;
}

export const NewsMarquee: React.FC<NewsMarqueeProps> = ({ onOpenModal }) => {
  const marqueeContent = 
    "ইলি রিলোড 🎁 ৬% পর্যন্ত আনলিমিটেড ডিপোজিট বোনাস + JILI ফ্রি স্পিন – সুযোগটি হাতছাড়া করবেন না! • ক্যারিবিয়ান প্রিমিয়ার লীগ ২০২৬ এ বিশেষ ২০০% স্পোর্টস বোনাস সক্রিয় • বিকাশ, নগদ ও রকেটে ৫ মিনিটে তাত্ক্ষণিক উত্তোলন • ভিআইপি সদস্যরা পাবেন আনলিমিটেড ০.৮% সাপ্তাহিক রিবেট বোনাস!";

  return (
    <div className="bg-transparent px-0 pt-3 flex items-center gap-2.5 overflow-hidden text-xs sm:text-sm">
      {/* Blue Speaker Icon matching exact screenshot */}
      <div className="flex items-center text-[#0054a6] shrink-0">
        <Megaphone className="w-5 h-5 text-slate-700" />
      </div>

      {/* Marquee Content */}
      <div className="flex-1 overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap text-slate-800 font-semibold text-xs sm:text-sm">
          {marqueeContent}
        </div>
      </div>

      {/* Action to view details */}
      <button
        onClick={() => onOpenModal && onOpenModal('inbox')}
        className="hidden md:flex items-center gap-1 text-[#0054a6] hover:underline font-bold text-xs shrink-0 ml-1"
      >
        <span>নোটিশ দেখুন</span>
        <ChevronRight className="w-3 h-3" />
      </button>
    </div>
  );
};
