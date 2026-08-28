import React, { useState } from 'react';
import { 
  Play, 
  Eye, 
  Heart, 
  Sparkles, 
  Flame, 
  Trophy, 
  Zap,
  Star
} from 'lucide-react';
import { GameItem, ModalType } from '../types';

interface GameGridProps {
  games: GameItem[];
  title: string;
  onPlayGame: (game: GameItem) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const GameGrid: React.FC<GameGridProps> = ({
  games,
  title,
  onPlayGame,
  onOpenModal,
}) => {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'HOT':
        return 'bg-gradient-to-r from-red-600 to-rose-500 text-white';
      case 'NEW':
        return 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white';
      case 'JACKPOT':
        return 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-900 font-black';
      case 'TOP':
        return 'bg-gradient-to-r from-indigo-600 to-blue-500 text-white';
      case 'VIP':
        return 'bg-gradient-to-r from-purple-600 to-pink-500 text-white';
      default:
        return 'bg-blue-600 text-white';
    }
  };

  return (
    <div className="space-y-2.5">
      {/* Section Header matching exact screenshot: | হট গেম */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          {/* Vertical Blue Bar matching screenshot */}
          <div className="w-1.5 h-5 bg-[#0054a6] rounded-full" />
          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
            {title}
          </h3>
        </div>

      </div>

      {/* Grid of Game Cards matching 8-column layout in screenshot */}
      {games.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center border border-slate-200 shadow-xs text-slate-500">
          <p className="text-sm font-medium">কোনো গেম পাওয়া যায়নি। অন্য ক্যাটাগরি বা প্রোভাইডার নির্বাচন করুন।</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2">
          {games.map((game) => (
            <div
              key={game.id}
              onClick={() => onPlayGame(game)}
              className="group relative h-[78px] bg-white overflow-hidden hover:shadow-md border border-slate-100 hover:border-[#0868b8]/60 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center"
            >
              {/* Image Container with Hover Overlay */}
              <div className="relative w-11 h-11 overflow-hidden bg-white">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover rounded-sm transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Top Badge */}
                {false && game.badge && (
                  <div className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider shadow-sm ${getBadgeStyle(game.badge)}`}>
                    {game.badge}
                  </div>
                )}

                {/* Provider Tag */}
                <div className="hidden absolute bottom-1 left-1 bg-black/75 backdrop-blur-xs text-white px-1 py-0.5 rounded text-[9px] font-bold font-mono">
                  {game.provider}
                </div>

                {/* Favorite Heart Button */}
                <button
                  onClick={(e) => toggleFavorite(e, game.id)}
                  className={`hidden absolute top-1 right-1 p-1 rounded-full backdrop-blur-xs transition-colors ${
                    favorites[game.id]
                      ? 'bg-rose-500 text-white'
                      : 'bg-black/40 text-white/80 hover:text-white hover:bg-black/60'
                  }`}
                >
                  <Heart className="w-3 h-3 fill-current" />
                </button>

                {/* Play Button Overlay on Hover */}
                <div className="absolute inset-0 bg-[#0054a6]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-white">
                  <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Game Title & Information underneath matching screenshot */}
              <div className="w-full px-1 bg-white text-center">
                <div className="font-bold text-[11px] sm:text-xs text-slate-800 truncate group-hover:text-[#0054a6] transition-colors" title={game.name}>
                  {game.name}
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
