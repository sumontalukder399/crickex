import React from 'react';
import { Play } from 'lucide-react';
import { GameItem, ModalType } from '../types';
import { GAMES_LIST, HERO_BANNERS } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface HomeShowcaseProps {
  onPlayGame: (game: GameItem) => void;
  onOpenModal: (modal: ModalType) => void;
}

const popularIds = [
  'heyvip-super-ace',
  'fortune-garuda-1000',
  'super-ace',
  'fortune-garuda-500',
  'super-ace-deluxe',
  'wild-bounty-showdown',
];

const popularGames = popularIds
  .map((id) => GAMES_LIST.find((game) => game.id === id))
  .filter((game): game is GameItem => Boolean(game));

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="flex items-center gap-1.5 text-base sm:text-lg font-bold text-slate-900">
    <span className="w-[3px] h-5 rounded-full bg-[#0874c4]" />
    {children}
  </h2>
);

const PopularGamesTitle = () => {
  const { language } = useLanguage();
  return <SectionTitle><span translate="no">{language === 'en' ? 'Popular Games' : 'জনপ্রিয় গেমগুলি'}</span></SectionTitle>;
};

export const HomeShowcase: React.FC<HomeShowcaseProps> = ({ onPlayGame, onOpenModal }) => (
  <div className="space-y-7 pt-1">
    <section className="space-y-2.5">
      <SectionTitle>প্রিয়</SectionTitle>
      <div className="flex lg:grid lg:grid-cols-4 gap-3 overflow-x-auto no-scrollbar pb-1">
        {HERO_BANNERS.slice(0, 4).map((banner) => (
          <button
            key={banner.id}
            type="button"
            onClick={() => onOpenModal('promo-popup')}
            className="group relative min-w-[260px] lg:min-w-0 aspect-[16/9] overflow-hidden bg-[#064f34] border border-slate-200 text-left"
          >
            <img src={banner.image} alt={banner.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#02492f]/95 via-[#075f3a]/72 to-transparent" />
            <div className="absolute inset-0 p-3 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black tracking-wide">CRICKEX</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-white/15 border border-white/25">{banner.badge}</span>
              </div>
              <div>
                <p className="text-[10px] text-emerald-200 font-bold">{banner.tag}</p>
                <h3 className="text-sm font-black leading-tight line-clamp-2">{banner.title}</h3>
                <p className="mt-1 text-[10px] text-white/80 truncate">{banner.secondaryText}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>

    <section className="space-y-2.5">
      <PopularGamesTitle />
      <div className="flex lg:grid lg:grid-cols-6 gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {popularGames.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => onPlayGame(game)}
            className="group min-w-[178px] lg:min-w-0 bg-white border border-slate-200 overflow-hidden text-left hover:border-[#0874c4] hover:shadow-md transition-all"
          >
            <div className="relative aspect-[1.48/1] overflow-hidden bg-slate-900">
              <img src={game.image} alt={game.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" referrerPolicy="no-referrer" />
              <span className="absolute top-1 left-1 text-[9px] font-black italic text-white bg-[#0874c4] px-1">CX</span>
              <span className="absolute inset-0 bg-[#075da5]/55 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="w-9 h-9 rounded-full bg-white text-[#0874c4] flex items-center justify-center shadow"><Play className="w-4 h-4 fill-current" /></span>
              </span>
            </div>
            <span className="block h-9 px-2 py-2 text-xs text-slate-800 truncate">{game.name}</span>
          </button>
        ))}
      </div>
    </section>
  </div>
);
