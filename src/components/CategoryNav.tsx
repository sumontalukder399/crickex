import React from 'react';
import { Dices, Fish, Flame, Gamepad2, Layers, Rocket, Sparkles, Ticket, Trophy } from 'lucide-react';
import { GameCategory, ModalType } from '../types';
import { GAMES_LIST } from '../data/mockData';

interface CategoryNavProps {
  activeCategory: GameCategory;
  onSelectCategory: (cat: GameCategory) => void;
  selectedProvider: string;
  onSelectProvider: (provider: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenModal?: (modal: ModalType) => void;
}

const categories = [
  { id: 'hot', label: 'হট গেম', icon: Flame },
  { id: 'sports', label: 'স্পোর্ট', icon: Trophy },
  { id: 'casino', label: 'ক্যাসিনো', icon: Dices },
  { id: 'slot', label: 'স্লট', icon: Gamepad2 },
  { id: 'crash', label: 'ক্র্যাশ', icon: Rocket },
  { id: 'table', label: 'টেবিল', icon: Layers },
  { id: 'fishing', label: 'ফিশিং', icon: Fish },
  { id: 'arcade', label: 'আর্কেড', icon: Sparkles },
  { id: 'lottery', label: 'লটারি', icon: Ticket },
] as const;

const sportsProviders = [
  { id: 'all', name: 'CRICKET', mark: '🏏', color: '#159b70' },
  { id: 'saba', name: 'SABA', mark: 'SA', color: '#d9ad49' },
  { id: 'bti', name: 'BTi', mark: '•••', color: '#ca244b' },
  { id: 'sbo', name: 'SBO', mark: '⚡', color: '#183f75' },
  { id: 'horse', name: 'HORSE', mark: '♞', color: '#d97706' },
  { id: 'cmd', name: 'CMD', mark: 'CMD', color: '#cfae52' },
  { id: 'pinnacle', name: 'PINNACLE', mark: 'P', color: '#4f6da1' },
];

const casinoProviders = [
  { id: 'evo', name: 'EVO', mark: '◒', color: '#161b22' },
  { id: 'sexy', name: 'SEXY', mark: '♨', color: '#f05b91' },
  { id: 'pp', name: 'PP', mark: 'PLAY', color: '#ef7d00' },
  { id: 'dg', name: 'DG', mark: 'DG', color: '#a88b45' },
  { id: 'hotroad', name: 'HOTROAD', mark: 'HR', color: '#f05a24' },
  { id: 'pt', name: 'PT', mark: 'PT', color: '#082f68' },
  { id: 'via', name: 'VIA', mark: 'VIA', color: '#db3f78' },
  { id: 'winfinity', name: 'WINFINITY', mark: '∞', color: '#64748b' },
  { id: 'mg', name: 'MG', mark: 'M', color: '#20c878' },
];

const slotProviders = [
  { id: 'jili', name: 'JILI', mark: 'JILI', color: '#d99b00' },
  { id: 'jdb', name: 'JDB', mark: 'JDB', color: '#ef6c00' },
  { id: 'pp', name: 'PP', mark: 'PLAY', color: '#ef7d00' },
  { id: 'pg', name: 'PG', mark: 'PG', color: '#20242b' },
  { id: 'fc', name: 'FC', mark: 'FC', color: '#283593' },
  { id: 'combo', name: 'COMBO', mark: 'CMD', color: '#9b741c' },
  { id: 'letsgo', name: "LET'SGO", mark: 'GO!', color: '#111827' },
  { id: 'yellowbat', name: 'YELLOWBAT', mark: 'YB', color: '#f0b900' },
  { id: 'mg', name: 'MG', mark: 'M', color: '#20c878' },
  { id: 'fastspin', name: 'FASTSPIN', mark: 'FS', color: '#e53935' },
  { id: 'sg', name: 'SG', mark: 'SG', color: '#c2183a' },
  { id: 'nextspin', name: 'NEXTSPIN', mark: 'X', color: '#f97316' },
  { id: 'lucky365', name: 'Lucky365', mark: '365', color: '#eab308' },
  { id: 'acewin', name: 'ACEWIN', mark: 'AW', color: '#facc15' },
  { id: 'btg', name: 'BTG', mark: 'BIG', color: '#ef233c' },
  { id: 'cg', name: 'CG', mark: 'CG', color: '#111827' },
  { id: 'dragoonsoft', name: 'DRAGOONSOFT', mark: 'DS', color: '#aa7b31' },
  { id: 'fiveg', name: 'FIVEG', mark: '5G', color: '#e879f9' },
  { id: 'gtf', name: 'GTF', mark: 'GTF', color: '#4f46e5' },
  { id: 'hacksaw', name: 'HACKSAW', mark: 'HS', color: '#202020' },
  { id: 'km', name: 'KM', mark: 'KM', color: '#b58b31' },
  { id: 'microslot', name: 'MICROSLOT', mark: 'ϟ', color: '#4f46e5' },
  { id: 'mimi', name: 'MIMI', mark: 'MAG', color: '#a855f7' },
  { id: 'netent', name: 'NETENT', mark: 'NET', color: '#138a42' },
  { id: 'nlc', name: 'NLC', mark: 'NLC', color: '#2f2f2f' },
  { id: 'octoplay', name: 'OCTOPLAY', mark: 'OCT', color: '#7c3aed' },
  { id: 'p8', name: 'P8', mark: 'PLAY8', color: '#b69245' },
  { id: 'playstar', name: 'PLAYSTAR', mark: 'PS', color: '#5b55e8' },
  { id: 'pt', name: 'PT', mark: 'PT', color: '#082f68' },
  { id: 'relax', name: 'RELAX', mark: 'RELAX', color: '#252525' },
  { id: 'rt', name: 'RT', mark: 'RT', color: '#ef233c' },
  { id: 'yggdrasil', name: 'YGGDRASIL', mark: 'YGG', color: '#ef5b2a' },
  { id: 'yl', name: 'YL', mark: 'YL', color: '#1261a0' },
  { id: 'cq9', name: 'CQ9', mark: 'CQ9', color: '#f0a000' },
  { id: 'injoy', name: 'INJOY', mark: 'IN', color: '#a855f7' },
  { id: 'joker', name: 'JOKER', mark: 'JOKER', color: '#343434' },
  { id: 'ka', name: 'KA', mark: 'KA', color: '#b91c1c' },
  { id: 'maha', name: 'MAHA', mark: 'MAHA', color: '#f59e0b' },
  { id: 'monopoly', name: 'MONOPOLY', mark: 'MONO', color: '#e879f9' },
  { id: 'png', name: 'PNG', mark: 'PNG', color: '#2795d2' },
  { id: 'rich88', name: 'RICH88', mark: 'R88', color: '#c084fc' },
  { id: 'worldmatch', name: 'WORLDMATCH', mark: 'WM', color: '#c49a35' },
];

const crashProviders = [
  { id: 'spribe', name: 'AVIATOR', mark: 'SPRIBE', color: '#161616' },
  { id: 'jili', name: 'JILI', mark: 'JILI', color: '#d99b00' },
  { id: 'pp', name: 'PP', mark: 'PLAY', color: '#ef7d00' },
  { id: 'mg', name: 'MG', mark: 'M', color: '#20c878' },
  { id: 'jdb', name: 'JDB', mark: 'JDB', color: '#ef6c00' },
  { id: 'crash88', name: 'CRASH88', mark: 'C88', color: '#9ca3af' },
  { id: 'fc', name: 'FC', mark: 'FC', color: '#283593' },
  { id: 'km', name: 'KM', mark: 'KM', color: '#b58b31' },
  { id: 'relax', name: 'RELAX', mark: 'RELAX', color: '#252525' },
  { id: 'smartsoft', name: 'SMARTSOFT', mark: 'S', color: '#e11d48' },
  { id: 'yl', name: 'YL', mark: 'YL', color: '#1261a0' },
  { id: 'cq9', name: 'CQ9', mark: 'CQ9', color: '#f0a000' },
  { id: 'joker', name: 'Joker', mark: 'JOKER', color: '#343434' },
  { id: 'ka', name: 'KA', mark: 'KA', color: '#b91c1c' },
  { id: 'rich88', name: 'RICH88', mark: 'R88', color: '#c084fc' },
  { id: 'letsgo', name: 'LETSGO', mark: 'GO!', color: '#111827' },
];

const tableProviders = [
  { id: 'jili', name: 'JILI', mark: 'JILI', color: '#d99b00' },
  { id: 'monopoly', name: 'MONOPOLY', mark: 'MONO', color: '#e879f9' },
  { id: 'km', name: 'KM', mark: 'KM', color: '#b58b31' },
  { id: 'coolgame', name: 'COOLGAME', mark: 'CG', color: '#5067f5' },
  { id: 'hacksaw', name: 'HACKSAW', mark: 'HS', color: '#202020' },
  { id: 'jdb', name: 'JDB', mark: 'JDB', color: '#ef6c00' },
  { id: 'netent', name: 'NETENT', mark: 'NET', color: '#138a42' },
  { id: 'pg', name: 'PG', mark: 'PG', color: '#20242b' },
  { id: 'pp', name: 'PP', mark: 'PLAY', color: '#ef7d00' },
  { id: 'pt', name: 'PT', mark: 'PT', color: '#082f68' },
  { id: 'relax', name: 'RELAX', mark: 'RELAX', color: '#252525' },
  { id: 'spribe', name: 'SPRIBE', mark: 'SPRIBE', color: '#161616' },
  { id: 'yl', name: 'YL', mark: 'YL', color: '#1261a0' },
  { id: 'cq9', name: 'CQ9', mark: 'CQ9', color: '#f0a000' },
  { id: 'injoy', name: 'INJOY', mark: 'IN', color: '#a855f7' },
  { id: 'joker', name: 'Joker', mark: 'JOKER', color: '#343434' },
  { id: 'ka', name: 'KA', mark: 'KA', color: '#b91c1c' },
  { id: 'rich88', name: 'RICH88', mark: 'R88', color: '#c084fc' },
  { id: 'sbo', name: 'SBO', mark: 'SBO', color: '#193d68' },
  { id: 'worldmatch', name: 'WORLDMATCH', mark: 'WM', color: '#c49a35' },
];

const fishingProviders = [
  { id: 'jili', name: 'JILI', mark: 'JILI', color: '#d99b00' },
  { id: 'fc', name: 'FC', mark: 'FC', color: '#283593' },
  { id: 'gtf', name: 'GTF', mark: 'GTF', color: '#4f46e5' },
  { id: 'jdb', name: 'JDB', mark: 'JDB', color: '#ef6c00' },
  { id: 'sg', name: 'SG', mark: 'SG', color: '#c2183a' },
  { id: 'yellowbat', name: 'YELLOWBAT', mark: 'YB', color: '#f0b900' },
  { id: 'cq9', name: 'CQ9', mark: 'CQ9', color: '#f0a000' },
  { id: 'joker', name: 'JOKER', mark: 'JOKER', color: '#343434' },
  { id: 'ka', name: 'KA', mark: 'KA', color: '#b91c1c' },
  { id: 'lucky365', name: 'Lucky365', mark: '365', color: '#eab308' },
];

const arcadeProviders = [
  { id: 'jili', name: 'JILI', mark: 'JILI', color: '#d99b00' },
  { id: 'cg', name: 'CG', mark: 'CG', color: '#111827' },
  { id: 'fc', name: 'FC', mark: 'FC', color: '#283593' },
  { id: 'hacksaw', name: 'HACKSAW', mark: 'HS', color: '#202020' },
  { id: 'km', name: 'KM', mark: 'KM', color: '#b58b31' },
  { id: 'mimi', name: 'MIMI', mark: 'MAG', color: '#a855f7' },
  { id: 'pg', name: 'PG', mark: 'PG', color: '#20242b' },
  { id: 'pp', name: 'PP', mark: 'PLAY', color: '#ef7d00' },
  { id: 'relax', name: 'RELAX', mark: 'RELAX', color: '#252525' },
  { id: 'yl', name: 'YL', mark: 'YL', color: '#1261a0' },
  { id: 'cq9', name: 'CQ9', mark: 'CQ9', color: '#f0a000' },
  { id: 'injoy', name: 'INJOY', mark: 'IN', color: '#a855f7' },
  { id: 'ka', name: 'KA', mark: 'KA', color: '#b91c1c' },
  { id: 'lucky365', name: 'Lucky365', mark: '365', color: '#eab308' },
  { id: 'nextspin', name: 'NEXTSPIN', mark: 'X', color: '#f97316' },
  { id: 'rich88', name: 'RICH88', mark: 'R88', color: '#c084fc' },
  { id: 'jdb', name: 'JDB', mark: 'JDB', color: '#ef6c00' },
];

const lotteryProviders = [
  { id: 'jili', name: 'JILI', mark: 'JILI', color: '#d99b00' },
  { id: 'monopoly', name: 'MONOPOLY', mark: 'MONO', color: '#e879f9' },
  { id: 'hacksaw', name: 'HACKSAW', mark: 'HS', color: '#202020' },
  { id: 'km', name: 'KM', mark: 'KM', color: '#b58b31' },
  { id: 'yellowbat', name: 'YELLOWBAT', mark: 'YB', color: '#f0b900' },
  { id: 'cq9', name: 'CQ9', mark: 'CQ9', color: '#f0a000' },
  { id: 'joker', name: 'JOKER', mark: 'JOKER', color: '#343434' },
  { id: 'png', name: 'PNG', mark: 'PNG', color: '#2795d2' },
  { id: 'rich88', name: 'RICH88', mark: 'R88', color: '#c084fc' },
  { id: 'saba', name: 'SABA', mark: 'SABA', color: '#d3ad54' },
];

const fallbackIds: Partial<Record<GameCategory, string[]>> = {
  table: ['mega-sic-bo', 'sexy-baccarat', 'bac-bo'],
  arcade: ['circus-joker-4096', 'crazy-time', 'super-elements-2'],
  lottery: ['keno-lottery', 'treasures-of-aztec', 'money-coming'],
  fishing: ['jackpot-fishing-2', 'treasures-of-aztec', 'wild-bounty-showdown'],
  crash: ['aviator', 'heyvip-crash', 'cricket-exchange'],
};

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  selectedProvider,
  onSelectProvider,
}) => {
  const activeLabel = categories.find((item) => item.id === activeCategory)?.label || 'গেম';
  const exactGames = activeCategory === 'hot'
    ? GAMES_LIST.slice(0, 8)
    : GAMES_LIST.filter((game) => game.category === activeCategory);
  const fallbackGames = (fallbackIds[activeCategory] || [])
    .map((id) => GAMES_LIST.find((game) => game.id === id))
    .filter((game): game is (typeof GAMES_LIST)[number] => Boolean(game));
  const categoryGames = Array.from(new Map([...exactGames, ...fallbackGames].map((game) => [game.id, game])).values()).slice(0, 8);

  return (
    <section>
      <div className="relative bg-[#034b84] rounded-[4px] shadow-sm">
        <div className="flex items-center overflow-x-auto no-scrollbar">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                id={`cat-nav-${category.id}`}
                type="button"
                onClick={() => {
                  onSelectProvider('all');
                  onSelectCategory(category.id);
                }}
                className={`relative flex-1 min-w-[86px] h-[76px] flex flex-col items-center justify-center px-1 text-xs font-bold shrink-0 transition-colors ${isActive ? 'bg-[#0868b8] text-white' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}
              >
                <Icon className="w-6 h-6 mb-1 text-white" />
                <span className="whitespace-nowrap">{category.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-b-[10px] border-l-transparent border-r-transparent border-b-[#f2f4f8]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeCategory !== 'hot' && (
      <div className="pt-2">
        <h3 className="h-7 flex items-center gap-1.5 text-[15px] font-bold text-slate-800">
          <span className="w-[3px] h-4 bg-[#0874c4] rounded-full" />
          {activeLabel}
        </h3>

        <div className={activeCategory === 'casino' || activeCategory === 'slot' || activeCategory === 'crash' || activeCategory === 'table' || activeCategory === 'fishing' || activeCategory === 'arcade' || activeCategory === 'lottery'
          ? 'grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-2 pb-1'
          : 'flex gap-2 overflow-x-auto no-scrollbar pb-1'}>
          {activeCategory === 'sports' ? sportsProviders.map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => onSelectProvider(provider.id)}
              className={`h-[78px] min-w-[132px] bg-white border flex flex-col items-center justify-center gap-1 transition-colors ${selectedProvider === provider.id ? 'border-[#0874c4]' : 'border-slate-100 hover:border-slate-300'}`}
            >
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black text-white" style={{ backgroundColor: provider.color }}>{provider.mark}</span>
              <span className="text-[13px] text-slate-900">{provider.name}</span>
            </button>
          )) : activeCategory === 'casino' || activeCategory === 'slot' || activeCategory === 'crash' || activeCategory === 'table' || activeCategory === 'fishing' || activeCategory === 'arcade' || activeCategory === 'lottery' ? (
            activeCategory === 'casino' ? casinoProviders
              : activeCategory === 'slot' ? slotProviders
              : activeCategory === 'crash' ? crashProviders
              : activeCategory === 'table' ? tableProviders
              : activeCategory === 'fishing' ? fishingProviders
              : activeCategory === 'arcade' ? arcadeProviders
              : lotteryProviders
          ).map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => onSelectProvider(provider.id)}
              className={`h-[78px] min-w-0 bg-white border flex flex-col items-center justify-center gap-1 transition-colors ${selectedProvider === provider.id ? 'border-[#0874c4] shadow-sm' : 'border-slate-100 hover:border-slate-300'}`}
            >
              <span className="h-8 min-w-8 px-1 flex items-center justify-center text-[12px] font-black" style={{ color: provider.color }}>{provider.mark}</span>
              <span className="text-[13px] text-slate-900">{provider.name}</span>
            </button>
          )) : categoryGames.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => onSelectProvider(game.provider.toLowerCase())}
              className={`h-[78px] min-w-[132px] bg-white border flex flex-col items-center justify-center gap-1 transition-colors ${selectedProvider === game.provider.toLowerCase() ? 'border-[#0874c4]' : 'border-slate-100 hover:border-slate-300'}`}
              title={game.name}
            >
              <img src={game.image} alt="" className="w-9 h-9 object-cover rounded-[3px]" loading="lazy" referrerPolicy="no-referrer" />
              <span className="max-w-[120px] truncate text-[13px] text-slate-900">{game.name}</span>
            </button>
          ))}
        </div>
      </div>
      )}
    </section>
  );
};
