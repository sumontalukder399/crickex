import React, { useMemo, useState } from 'react';
import { Clock3 } from 'lucide-react';
import { ModalType } from '../types';

interface PromotionsPageProps {
  onOpenModal: (modal: ModalType) => void;
}

type PromotionCategory = 'all' | 'welcome' | 'slot' | 'casino' | 'sports' | 'fishing' | 'lottery' | 'table' | 'arcade' | 'crash';

const filters: { id: PromotionCategory; label: string }[] = [
  { id: 'all', label: 'অল' },
  { id: 'welcome', label: 'ওয়েলকাম অফার' },
  { id: 'slot', label: 'Slots' },
  { id: 'casino', label: 'Live Casino' },
  { id: 'sports', label: 'Sports' },
  { id: 'fishing', label: 'Fishing' },
  { id: 'lottery', label: 'Lottery' },
  { id: 'table', label: 'Table' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'crash', label: 'Crash' },
];

const promotions = [
  { id: 1, category: 'welcome', kicker: '৬% পর্যন্ত', banner: 'আনলিমিটেড ডিপোজিট বোনাস', title: '৬% পর্যন্ত আনলিমিটেড ডিপোজিট বোনাস', description: 'আজই টপ আপ করুন এবং আনলিমিটেড বোনাস দাবি করুন!', duration: 'প্রতিদিন তিন অফার', position: '12% center' },
  { id: 2, category: 'casino', kicker: 'NEW VEGAS', banner: 'এই মাসের সেরা রিওয়ার্ড', title: 'HEYVIP-এর এই মাসের সেরা রিওয়ার্ড', description: 'লগইন করুন এবং মাসব্যাপী দারুণ অফার উপভোগ করুন', duration: 'বিশেষ মেয়াদি অফার', position: '28% center' },
  { id: 3, category: 'slot', kicker: '৫০০টি পর্যন্ত', banner: 'ফ্রি স্পিন পান', title: 'ডিপোজিট করুন এবং ৫০০টি পর্যন্ত ফ্রি স্পিন পান', description: 'HEYVIP সুপার এস এবং জনপ্রিয় স্লট গেম খেলুন', duration: 'HEYVIP স্পেশাল', position: '42% center' },
  { id: 4, category: 'slot', kicker: 'ফ্রি ৩০০', banner: 'ফ্রি স্পিন বোনাস', title: 'ডিপোজিট করুন এবং ৩০০টি পর্যন্ত ফ্রি স্পিন পান', description: 'JILI HEYVIP Super Ace', duration: 'JILI স্পেশাল', position: '55% center' },
  { id: 5, category: 'slot', kicker: '৩%', banner: 'স্লট দৈনিক রিবেট', title: 'PP স্লট দৈনিক রিবেট', description: 'প্রতিদিন স্পিন করুন এবং ৩% পর্যন্ত রিবেট জিতে নিন', duration: 'দৈনিক অফার', position: '68% center' },
  { id: 6, category: 'slot', kicker: '৩%', banner: 'কম্বো স্লট রিবেট', title: 'COMBO স্লট দৈনিক রিবেট', description: 'COMBO স্লটে ৩% পর্যন্ত ক্যাশব্যাক পান', duration: 'দৈনিক অফার', position: '80% center' },
  { id: 7, category: 'slot', kicker: '১৫০%', banner: 'JILI স্লট বোনাস', title: '১৫০% JILI স্লট বোনাস', description: 'এখনই JILI স্লট খেলুন এবং প্রতিটি স্পিনকে মূল্যবান করে তুলুন!', duration: 'স্বাগত অফার', position: '18% center' },
  { id: 8, category: 'slot', kicker: '৬০%', banner: 'দৈনিক রিলোড বোনাস', title: '৬০% দৈনিক JILI স্লট রিলোড বোনাস', description: 'এখনই ৮৫,০০০ পর্যন্ত JILI স্লট রিলোড বোনাস নিন!', duration: 'দৈনিক অফার', position: '36% center' },
  { id: 9, category: 'casino', kicker: '১৫০%', banner: 'লাইভ ক্যাসিনো বোনাস', title: '১৫০% দৈনিক SEXY ক্যাসিনো বোনাস', description: 'ডিপোজিট অফার', duration: 'দৈনিক অফার', position: '52% center' },
  { id: 10, category: 'welcome', kicker: '১১২৮%', banner: 'স্লট রিলোড বোনাস', title: 'সাপ্তাহিক ১১২৮% স্লট বোনাস', description: 'সাপ্তাহিক রিওয়ার্ড রিলোড বোনাস', duration: 'উদযাপনের অফার', position: '64% center' },
  { id: 11, category: 'table', kicker: '৩০%', banner: 'রেসকিউ বোনাস', title: 'সাপ্তাহিক ৩০% রেসকিউ বোনাস', description: 'সকল গেমে আকর্ষণীয় পুরস্কার', duration: 'নিয়মাবলী', position: '75% center' },
  { id: 12, category: 'slot', kicker: '১.৪৫%', banner: 'দৈনিক ক্যাশব্যাক', title: 'স্লট দৈনিক ১.৪৫% তাৎক্ষণিক রিবেট', description: 'তাৎক্ষণিক রিবেট', duration: 'দীর্ঘমেয়াদি সুবিধা', position: '88% center' },
  { id: 13, category: 'sports', kicker: '১০০%', banner: 'স্পোর্টস ওয়েলকাম বোনাস', title: 'স্পোর্টসে ১০০% ওয়েলকাম বোনাস', description: 'আপনার প্রথম স্পোর্টস ডিপোজিটে বিশেষ বোনাস নিন', duration: 'নতুন সদস্য অফার', position: '22% center' },
  { id: 14, category: 'fishing', kicker: '২০%', banner: 'ফিশিং রিলোড বোনাস', title: 'ফিশিং গেমে ২০% রিলোড বোনাস', description: 'জনপ্রিয় ফিশিং গেমে প্রতিদিন অতিরিক্ত রিওয়ার্ড', duration: 'দৈনিক অফার', position: '45% center' },
  { id: 15, category: 'lottery', kicker: '৫০টি', banner: 'লটারি ফ্রি টিকিট', title: 'লটারিতে ৫০টি পর্যন্ত ফ্রি টিকিট', description: 'ডিপোজিট করে লটারি টিকিট সংগ্রহ করুন', duration: 'সীমিত সময়ের অফার', position: '58% center' },
  { id: 16, category: 'arcade', kicker: '২৫%', banner: 'আর্কেড ক্যাশব্যাক', title: 'আর্কেড গেমে ২৫% সাপ্তাহিক ক্যাশব্যাক', description: 'প্রতি সপ্তাহে আপনার খেলার রিওয়ার্ড নিন', duration: 'সাপ্তাহিক অফার', position: '72% center' },
  { id: 17, category: 'crash', kicker: '৮৮%', banner: 'ক্র্যাশ রিলোড বোনাস', title: 'ক্র্যাশ গেমে ৮৮% রিলোড বোনাস', description: 'ক্র্যাশ গেম খেলুন এবং বাড়তি ব্যালেন্স পান', duration: 'বিশেষ অফার', position: '84% center' },
] as const;

export const PromotionsPage: React.FC<PromotionsPageProps> = ({ onOpenModal }) => {
  const [activeFilter, setActiveFilter] = useState<PromotionCategory>('all');
  const visiblePromotions = useMemo(
    () => activeFilter === 'all' ? promotions : promotions.filter((promo) => promo.category === activeFilter),
    [activeFilter],
  );

  return (
    <section className="space-y-3" aria-label="প্রমোশন অফার">
      <div className="bg-white p-2 rounded-[3px] shadow-sm overflow-x-auto custom-scrollbar">
        <div className="grid grid-cols-5 lg:grid-cols-10 min-w-[760px] gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`h-8 px-2 rounded-[3px] text-xs sm:text-sm transition-colors ${activeFilter === filter.id ? 'bg-[#0769b7] text-white' : 'bg-[#f3f3f3] text-slate-700 hover:bg-blue-50'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {visiblePromotions.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {visiblePromotions.map((promo, index) => (
            <article key={promo.id} className="bg-white rounded-[3px] overflow-hidden shadow-sm border border-slate-100 flex flex-col min-h-[290px]">
              <div
                className="relative h-[116px] bg-[#002e68] bg-cover overflow-hidden"
                style={{ backgroundImage: "url('/assets/promotion-casino-banner-v1.png')", backgroundPosition: promo.position }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#003c7b]/15 to-[#00265c]/95" />
                <span className="absolute top-2 left-2 bg-[#00aaf0] text-white text-[10px] leading-5 px-1.5 font-bold">NEW</span>
                <span className="absolute top-1.5 right-2 text-white italic font-black text-xs">CX</span>
                <div className="absolute right-3 inset-y-0 w-[52%] flex flex-col justify-center text-right text-white drop-shadow-md">
                  <b className="text-[#b8ff36] text-base sm:text-lg leading-none">{promo.kicker}</b>
                  <strong className="mt-1 text-sm sm:text-base leading-tight">{promo.banner}</strong>
                </div>
              </div>

              <div className="flex-1 p-3 flex flex-col">
                <h2 className="font-bold text-[15px] sm:text-base text-slate-900 leading-snug line-clamp-1" title={promo.title}>{promo.title}</h2>
                <p className="mt-1 text-xs text-slate-700 line-clamp-1">{promo.description}</p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock3 className="w-4 h-4" />
                  <span>{promo.duration}</span>
                </div>
                <div className="mt-auto pt-5 flex justify-end gap-2">
                  <button type="button" onClick={() => onOpenModal('register')} className="h-9 px-4 bg-[#55d725] hover:bg-[#48c11e] text-white rounded-[3px] text-sm">এখনই নিবন্ধন করুন</button>
                  <button type="button" onClick={() => onOpenModal('promo-popup')} className="h-9 min-w-28 px-4 bg-gradient-to-b from-[#278bd1] to-[#0062a8] hover:brightness-105 text-white rounded-[3px] text-sm">বিস্তারিত</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="min-h-52 bg-white grid place-items-center text-slate-500">এই বিভাগে নতুন অফার শীঘ্রই আসছে।</div>
      )}
    </section>
  );
};
