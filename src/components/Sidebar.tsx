import React, { useState } from 'react';
import { 
  Home, 
  Flame, 
  Trophy, 
  Dices, 
  Gamepad2, 
  Layers, 
  Rocket, 
  Fish, 
  Sparkles, 
  Ticket, 
  Gift, 
  Crown, 
  Radio, 
  Headphones, 
  ChevronDown,
  ChevronRight,
  Handshake,
  Users,
  Award,
  Download,
  ShieldCheck,
  Network,
  MessageCircle,
  Newspaper,
  Info,
  FileText
  ,RotateCw
} from 'lucide-react';
import { GameCategory, ModalType } from '../types';
import { GAMES_LIST } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface SidebarProps {
  isOpen: boolean;
  activeCategory: GameCategory | 'home' | 'promotions' | 'vip' | 'news';
  onSelectCategory: (cat: GameCategory | 'home' | 'promotions' | 'vip' | 'news') => void;
  onOpenModal: (modal: ModalType) => void;
  onCloseMobileSidebar?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  activeCategory,
  onSelectCategory,
  onOpenModal,
  onCloseMobileSidebar,
}) => {
  const { language } = useLanguage();
  const [mobilePreview, setMobilePreview] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    hot: false,
    sports: false,
    casino: false,
    slot: false,
    crash: false,
    table: false,
    fishing: false,
    arcade: false,
    lottery: false,
  });

  const sportsProviders = [
    { name: 'CRICKET', mark: '🏏', color: '#22a06b' },
    { name: 'SABA', mark: 'S', color: '#d7a92f' },
    { name: 'BTi', mark: 'B', color: '#d93661' },
    { name: 'SBO', mark: 'S', color: '#24508d' },
    { name: 'HORSE', mark: '♞', color: '#d97706' },
    { name: 'CMD', mark: 'C', color: '#e6b93f' },
    { name: 'PINNACLE', mark: 'P', color: '#8594ad' },
  ];

  const getCategoryGames = (category: string) => {
    if (category === 'hot') return GAMES_LIST.slice(0, 15);
    const exact = GAMES_LIST.filter((game) => game.category === category);
    if (exact.length >= 3) return exact.slice(0, 12);
    const fallbacks: Record<string, string[]> = {
      table: ['mega-sic-bo', 'sexy-baccarat', 'bac-bo'],
      arcade: ['circus-joker-4096', 'crazy-time', 'flyx'],
      lottery: ['keno-lottery', 'treasures-of-aztec', 'money-coming'],
      fishing: ['jackpot-fishing-2', 'treasures-of-aztec', 'wild-bounty-showdown'],
      crash: ['aviator', 'heyvip-crash', 'cricket-exchange'],
    };
    const extra = (fallbacks[category] || [])
      .map((id) => GAMES_LIST.find((game) => game.id === id))
      .filter((game): game is (typeof GAMES_LIST)[number] => Boolean(game));
    return Array.from(new Map([...exact, ...extra].map((game) => [game.id, game])).values()).slice(0, 12);
  };

  const toggleSection = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const navItems = [
    { id: 'home', label: 'হোম', icon: Home, hasSubmenu: false },
    { id: 'hot', label: 'হট গেম', icon: Flame, hasSubmenu: true },
    { id: 'sports', label: 'স্পোর্ট', icon: Trophy, hasSubmenu: true },
    { id: 'casino', label: 'ক্যাসিনো', icon: Dices, hasSubmenu: true },
    { id: 'slot', label: 'স্লট', icon: Gamepad2, hasSubmenu: true },
    { id: 'crash', label: 'ক্র্যাশ', icon: Rocket, hasSubmenu: true },
    { id: 'table', label: 'টেবিল', icon: Layers, hasSubmenu: true },
    { id: 'fishing', label: 'ফিশিং', icon: Fish, hasSubmenu: true },
    { id: 'arcade', label: 'আর্কেড', icon: Sparkles, hasSubmenu: true },
    { id: 'lottery', label: 'লটারি', icon: Ticket, hasSubmenu: true },
    { id: 'promotions', label: 'প্রমোশন', icon: Gift, hasSubmenu: false },
    { id: 'spinner', label: 'স্পিনার', icon: RotateCw, hasSubmenu: false, spinPage: true },
    { id: 'winners', label: 'বিজয়ীদের তালিকা', icon: Award, hasSubmenu: false, modal: 'leaderboard' },
    { id: 'sponsorship', label: 'স্পনসরশিপ', icon: Handshake, hasSubmenu: false, modal: 'promo-popup' },
    { id: 'leaderboard', label: 'লিডারবোর্ড', icon: Trophy, hasSubmenu: false, modal: 'leaderboard' },
    { id: 'referral', label: 'রেফারেল', icon: Users, hasSubmenu: false, modal: 'referral' },
    { id: 'download', label: 'ডাউনলোড', icon: Download, hasSubmenu: false, modal: 'promo-popup' },
    { id: 'responsible-gaming', label: 'দায়িত্বশীল গেমিং', icon: ShieldCheck, hasSubmenu: false, footerLink: true },
    { id: 'affiliate', label: 'এফিলিয়েট', icon: Network, hasSubmenu: false, footerLink: true, page: '/affiliate' },
    { id: 'contact', label: 'যোগাযোগ করুন', icon: MessageCircle, hasSubmenu: false, footerLink: true },
    { id: 'blog', label: 'ক্রিকেক্স ব্লগ', icon: Newspaper, hasSubmenu: false, footerLink: true, page: '/crickex-blog' },
    { id: 'about', label: 'আমাদের সম্পর্কে', icon: Info, hasSubmenu: false, footerLink: true, page: '/about-us' },
    { id: 'terms', label: 'সাধারণ নিয়মাবলি', icon: FileText, hasSubmenu: false, footerLink: true },
  ];

  const englishLabels: Record<string, string> = {
    home: 'Home',
    hot: 'HOT',
    sports: 'Sports',
    casino: 'Casino',
    slot: 'Slots',
    crash: 'Crash',
    table: 'Table',
    fishing: 'Fishing',
    arcade: 'Arcade',
    lottery: 'Lottery',
    promotions: 'Promotions',
    winners: 'Winner Board',
    sponsorship: 'Sponsorship',
    leaderboard: 'Leaderboard',
    referral: 'Referral',
    download: 'Download',
    'responsible-gaming': 'Responsible Gaming',
    affiliate: 'Affiliate',
    contact: 'Contact Us',
    blog: 'Crickex Blog',
    about: 'About Us',
    terms: 'FAQ',
  };

  const visibleNavItems = language === 'en'
    ? navItems.filter((item) => item.id !== 'spinner')
    : navItems;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-xs"
          onClick={onCloseMobileSidebar}
        />
      )}

      <aside
        key={`sidebar-${language}`}
        aria-label="প্রধান নেভিগেশন"
        className={`fixed top-14 sm:top-[60px] lg:top-0 left-0 z-[32] h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-60px)] lg:h-screen bg-white text-slate-800 lg:bg-[#0868b8] lg:text-white flex flex-col transition-[width,transform] duration-300 ease-in-out shadow-xl overflow-x-hidden overflow-y-auto custom-scrollbar select-none shrink-0 ${
          isOpen ? 'w-[min(56vw,250px)] translate-x-0 lg:w-[250px]' : '-translate-x-full lg:translate-x-0 lg:w-14'
        }`}
      >
        {/* Navigation List matching exact screenshot */}
        <div className="py-1 px-1 space-y-0">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeCategory === item.id;
            const isExpanded = expandedSections[item.id];
            const itemLabel = language === 'en' ? (englishLabels[item.id] ?? item.label) : item.label;

            return (
              <div key={item.id} className="space-y-0.5">
                <button
                  id={`sidebar-btn-${item.id}`}
                  onClick={(e) => {
                    const isMobile = window.innerWidth < 1024;
                    if (item.page) {
                      window.location.assign(item.page);
                    } else if (item.spinPage) {
                      window.location.assign('/spin');
                    } else if (item.modal) {
                      onOpenModal(item.modal as ModalType);
                    } else if (item.footerLink) {
                      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
                    } else {
                      onSelectCategory(item.id as any);
                      if (item.hasSubmenu) {
                        if (isMobile) setMobilePreview(item.id);
                        setExpandedSections((prev) => ({
                          ...Object.fromEntries(Object.keys(prev).map((key) => [key, false])),
                          [item.id]: !prev[item.id],
                        }));
                      }
                    }
                    if (onCloseMobileSidebar && isMobile && !item.hasSubmenu) {
                      onCloseMobileSidebar();
                    }
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  aria-expanded={item.hasSubmenu ? isExpanded : undefined}
                  className={`w-full h-[58px] lg:h-[50px] flex items-center transition-all text-left group text-base lg:text-sm font-semibold border-l-4 lg:border-l-0 ${
                    isOpen ? 'justify-between px-5' : 'justify-center px-0'
                  } ${
                    isActive
                      ? 'bg-blue-50 text-slate-800 border-[#0871bd] lg:bg-[#2582d2] lg:text-white lg:shadow-sm'
                      : 'border-transparent text-slate-700 hover:bg-slate-50 lg:text-white/90 lg:hover:bg-white/10 lg:hover:text-white'
                  }`}
                  title={itemLabel}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 lg:w-auto lg:h-auto rounded-full bg-[#0871bd] lg:bg-transparent text-white grid place-items-center shrink-0"><Icon className="w-5 h-5" /></span>
                    {isOpen && (
                      <span className="truncate">{itemLabel}</span>
                    )}
                  </div>

                  {isOpen && item.hasSubmenu && (
                    <div 
                      onClick={(e) => toggleSection(item.id, e)}
                      className="hidden lg:block p-1 hover:bg-white/20 rounded transition-colors text-slate-400 lg:text-white/80 hover:text-white"
                    >
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  )}
                </button>

                {/* Expanded category games/providers */}
                {isOpen && item.hasSubmenu && isExpanded && (
                  <div className="hidden lg:block bg-[#f4f4f4] text-slate-900 animate-in fade-in border-r border-slate-200">
                    {item.id === 'sports' ? sportsProviders.map((provider) => (
                      <button
                        key={provider.name}
                        onClick={() => {
                          onSelectCategory(item.id as any);
                        }}
                        className="w-full h-[46px] px-10 flex items-center gap-3 border-b border-slate-200 bg-[#f7f7f7] hover:bg-white text-[13px] text-slate-800 transition-colors"
                      >
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white" style={{ backgroundColor: provider.color }}>{provider.mark}</span>
                        <span>{provider.name}</span>
                      </button>
                    )) : getCategoryGames(item.id).map((game) => (
                      <button
                        key={game.id}
                        onClick={() => onSelectCategory(item.id as GameCategory)}
                        className="w-full h-[46px] px-9 flex items-center gap-3 border-b border-slate-200 bg-[#f7f7f7] hover:bg-white text-[13px] text-slate-800 transition-colors"
                        title={game.name}
                      >
                        <img src={game.image} alt="" className="w-5 h-5 rounded-[3px] object-cover bg-white" loading="lazy" referrerPolicy="no-referrer" />
                        <span className="truncate">{game.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {isOpen && mobilePreview && (
        <aside className="fixed z-[31] lg:hidden top-14 sm:top-[60px] left-[min(56vw,250px)] w-[min(34vw,150px)] h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-60px)] bg-[#f7fbff] shadow-xl overflow-y-auto custom-scrollbar animate-in slide-in-from-left duration-300">
          {getCategoryGames(mobilePreview).map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                onSelectCategory(mobilePreview as GameCategory);
                onCloseMobileSidebar?.();
              }}
              className="w-full h-[76px] px-1.5 border-b border-slate-200 flex flex-col items-center justify-center gap-1 bg-[#f8fbfe] hover:bg-white text-slate-800"
              title={game.name}
            >
              <img src={game.image} alt="" className="w-9 h-9 rounded-[4px] object-cover bg-white" loading="lazy" referrerPolicy="no-referrer" />
              <span className="w-full truncate text-[11px] leading-tight text-center">{game.name}</span>
            </button>
          ))}
        </aside>
      )}
    </>
  );
};
