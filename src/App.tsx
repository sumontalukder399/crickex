'use client';

import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HeroCarousel } from './components/HeroCarousel';
import { NewsMarquee } from './components/NewsMarquee';
import { CategoryNav } from './components/CategoryNav';
import { GameGrid } from './components/GameGrid';
import { HomeShowcase } from './components/HomeShowcase';
import { GamePlayerModal } from './components/GamePlayerModal';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { LoadingScreen } from './components/LoadingScreen';
import { MobileAccountPanel } from './components/MobileAccountPanel';
import { PromotionsPage } from './components/PromotionsPage';
import { Gift as GiftIcon, Home as HomeIcon, RefreshCw, UserRound, WalletCards } from 'lucide-react';

// Modals
import { LoginModal } from './components/modals/LoginModal';
import { RegisterModal } from './components/modals/RegisterModal';
import { DepositModal } from './components/modals/DepositModal';
import { ReferralModal } from './components/modals/ReferralModal';
import { RealtimeBonusModal } from './components/modals/RealtimeBonusModal';
import { DailyStreakModal } from './components/modals/DailyStreakModal';
import { LeaderboardModal } from './components/modals/LeaderboardModal';
import { BettingRecordsModal } from './components/modals/BettingRecordsModal';
import { TurnoverModal } from './components/modals/TurnoverModal';
import { TransactionRecordsModal } from './components/modals/TransactionRecordsModal';
import { PersonalInfoModal } from './components/modals/PersonalInfoModal';
import { ChangePasswordModal } from './components/modals/ChangePasswordModal';
import { InboxModal } from './components/modals/InboxModal';
import { PromoPopupModal } from './components/modals/PromoPopupModal';

import { 
  UserAccount, 
  GameCategory, 
  ModalType, 
  GameItem
} from './types';
import { INITIAL_USER, GAMES_LIST } from './data/mockData';
import { useLanguage } from './i18n/LanguageContext';

const HOT_GAME_IDS = [
  'heyvip-super-ace', 'fortune-garuda-1000', 'queen-of-inca-2', 'super-elements-2',
  'super-ace', 'fortune-garuda-500', 'super-ace-deluxe', 'boxing-king',
  'fortune-gems-500', 'super-ace-ii', 'fortune-gems-3', 'circus-joker-4096',
  'money-coming', 'jackpot-fishing-2', 'aviator', 'heyvip-crash',
  'flyx', 'high-flyer', 'match-odds', 'crazy-time', 'sexy-baccarat', 'bac-bo',
  'wild-bounty-showdown', 'treasures-of-aztec', 'magic-ace-wild-lock',
  'dragon-gems-500', 'heyvip-super-elements', 'heyvip-gates-of-olympus',
  'fortune-ace-super', 'sweet-bonanza',
];

export default function App() {
  const { language: selectedLanguage, setLanguage: setSelectedLanguage } = useLanguage();
  const [user, setUser] = useState<UserAccount>(INITIAL_USER);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'home' | 'promotions' | 'vip' | 'news'>('home');
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [activeGame, setActiveGame] = useState<GameItem | null>(null);
  const [isLoadingScreenActive, setIsLoadingScreenActive] = useState(true);
  const [isMobileAccountOpen, setIsMobileAccountOpen] = useState(false);

  // Filtered games computation
  const filteredGames = useMemo(() => {
    const games = activeCategory === 'home' || activeCategory === 'hot'
      ? HOT_GAME_IDS
          .map((id) => GAMES_LIST.find((game) => game.id === id))
          .filter((game): game is GameItem => Boolean(game))
      : GAMES_LIST;

    return games.filter((game) => {
      // Category filter
      if (activeCategory !== 'home' && activeCategory !== 'hot' && activeCategory !== 'promotions' && activeCategory !== 'vip' && activeCategory !== 'news') {
        if (game.category !== activeCategory) return false;
      }
      // Provider filter
      if (selectedProvider !== 'all') {
        if (game.provider.toLowerCase() !== selectedProvider.toLowerCase()) return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = game.name.toLowerCase().includes(q);
        const matchBn = game.bnName?.toLowerCase().includes(q);
        const matchProvider = game.provider.toLowerCase().includes(q);
        if (!matchName && !matchBn && !matchProvider) return false;
      }
      return true;
    });
  }, [activeCategory, selectedProvider, searchQuery]);

  // Handlers
  const handleOpenModal = (modal: ModalType) => {
    if (modal === 'referral') {
      window.location.assign('/referral');
      return;
    }
    setActiveModal(modal);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handlePlayGame = (game: GameItem) => {
    setActiveGame(game);
  };

  const handleCloseGame = () => {
    setActiveGame(null);
  };

  const handleUpdateBalance = (delta: number) => {
    setUser((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance + delta),
    }));
  };

  const handleDepositSuccess = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      balance: prev.balance + amount,
    }));
  };

  const handleWithdrawSuccess = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - amount),
    }));
  };

  const handleCheckInSuccess = () => {
    setUser((prev) => ({
      ...prev,
      balance: prev.balance + 150,
      dailyCheckedInToday: true,
      dailyStreak: prev.dailyStreak + 1,
    }));
  };

  const handleClaimBonus = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      balance: prev.balance + amount,
      realtimeBonus: 0,
    }));
  };

  const handleLoginSuccess = (username: string) => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: true,
      username: username || 'hridoymd112233',
    }));
  };

  const handleRegisterSuccess = (newUser: { username: string; currency: string; phone: string }) => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: true,
      username: newUser.username,
      currency: newUser.currency,
      phone: newUser.phone,
      balance: 500, // Welcome credit
    }));
  };

  const handleLogout = () => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
  };

  const getCategoryTitle = () => {
    switch (activeCategory) {
      case 'home':
      case 'hot':
        return 'হট গেম';
      case 'sports':
        return 'স্পোর্টস';
      case 'casino':
        return 'প্রিয়';
      case 'slot':
        return 'প্রিয়';
      case 'crash':
        return 'প্রিয়';
      case 'table':
        return 'প্রিয়';
      case 'fishing':
        return 'প্রিয়';
      case 'arcade':
        return 'প্রিয়';
      case 'lottery':
        return 'প্রিয়';
      default:
        return 'সকল গেম';
    }
  };

  return (
    <div className="min-h-screen bg-[#f2f4f8] text-[#1e293b] flex flex-col font-['Hind_Siliguri',sans-serif]">
      
      {/* Exact Crickex Initial Load Splash Screen */}
      {isLoadingScreenActive && (
        <LoadingScreen onLoaded={() => setIsLoadingScreenActive(false)} />
      )}

      {/* Top Header matching exact screenshot with Sign Up, Log In, BD Flag */}
      <Header
        user={user}
        onOpenModal={handleOpenModal}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
        selectedLanguage={selectedLanguage}
        onToggleLanguage={(lang) => setSelectedLanguage(lang)}
        onLogout={handleLogout}
      />

      {user.isLoggedIn && (
        <div className="lg:hidden h-[74px] bg-[#0868b8] text-white grid grid-cols-[1fr_auto_auto] items-center px-5 gap-4 border-t border-white/10">
          <div className="flex items-center justify-between pr-4 border-r border-white/25"><span className="font-black text-xl">৳ {user.balance.toFixed(0)}</span><button type="button" className="text-blue-200"><RefreshCw className="w-6 h-6" /></button></div>
          <button type="button" onClick={() => handleOpenModal('promo-popup')} className="flex flex-col items-center text-sm"><GiftIcon className="w-8 h-8 mb-1" />প্রমোশন</button>
          <button type="button" onClick={() => handleOpenModal('deposit')} className="flex flex-col items-center text-sm"><WalletCards className="w-8 h-8 mb-1" />ডিপোজিট</button>
        </div>
      )}

      {/* Main Layout Container with Sidebar and Content Area */}
      <div className={`flex-1 transition-[margin] duration-300 ${isSidebarOpen ? 'lg:ml-[250px]' : 'lg:ml-14'}`}>
        
        {/* Left Navigation Sidebar matching exact screenshot */}
        <Sidebar
          isOpen={isSidebarOpen}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setSelectedProvider('all');
            if (cat === 'home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onOpenModal={handleOpenModal}
          onCloseMobileSidebar={() => setIsSidebarOpen(false)}
        />

        {/* Primary Main Content Area */}
        <main className="w-full max-w-[1180px] mx-auto min-w-0 px-3 sm:px-5 pt-4 pb-6 space-y-3">
          
          {activeCategory === 'promotions' ? (
            <PromotionsPage onOpenModal={handleOpenModal} />
          ) : (
            <>
              {/* Hero Banner Carousel matching exact screenshot */}
              <HeroCarousel 
                onOpenModal={handleOpenModal} 
                onSelectCategory={(cat) => setActiveCategory(cat as any)}
              />

              {/* Bengali Scrolling Notice Marquee matching exact text */}
              <NewsMarquee onOpenModal={handleOpenModal} />

              {/* Exact Horizontal Category Navigation Bar with Spin Wheel & Daily Checkin */}
              <CategoryNav
                activeCategory={activeCategory === 'home' || activeCategory === 'vip' || activeCategory === 'news' ? 'hot' : activeCategory}
                onSelectCategory={(cat) => setActiveCategory(cat)}
                selectedProvider={selectedProvider}
                onSelectProvider={(prov) => setSelectedProvider(prov)}
                searchQuery={searchQuery}
                onSearchChange={(q) => setSearchQuery(q)}
                onOpenModal={handleOpenModal}
              />

              {/* Games Grid Matrix matching 8-column layout and cards */}
              {!['sports', 'casino', 'slot', 'crash', 'table', 'fishing', 'lottery'].includes(activeCategory) && filteredGames.length > 0 && (
                <GameGrid
                  games={filteredGames}
                  title={getCategoryTitle()}
                  onPlayGame={handlePlayGame}
                  onOpenModal={handleOpenModal}
                />
              )}

              {(['home', 'hot', 'sports', 'casino', 'slot', 'crash', 'table', 'fishing', 'arcade', 'lottery'] as const).includes(activeCategory as any) && (
                <HomeShowcase
                  onPlayGame={handlePlayGame}
                  onOpenModal={handleOpenModal}
                />
              )}
            </>
          )}

        </main>
      </div>

      {/* Official Footer with Bengali SEO Content & Payment Partners */}
      <div className={`transition-[margin] duration-300 ${isSidebarOpen ? 'lg:ml-[250px]' : 'lg:ml-14'}`}>
        <Footer onOpenModal={handleOpenModal} />
      </div>

      {/* Floating Support and App Download Banner */}
      <FloatingWidgets onOpenModal={handleOpenModal} />

      {!user.isLoggedIn ? (
        <nav className="fixed lg:hidden bottom-0 inset-x-0 z-[46] h-16 bg-white shadow-[0_-3px_14px_rgba(0,0,0,.18)] grid grid-cols-3 text-sm font-bold">
          <button type="button" onClick={() => setSelectedLanguage(selectedLanguage === 'bn' ? 'en' : 'bn')} className="bg-[#e7f1fa] text-slate-700 flex items-center justify-center gap-2"><span className={`w-8 h-8 rounded-full grid place-items-center ${selectedLanguage === 'bn' ? 'bg-[#287a35]' : 'bg-[#012169]'}`}>{selectedLanguage === 'bn' ? <span className="w-3 h-3 rounded-full bg-[#ef3340]" /> : <span>🇬🇧</span>}</span><span className="leading-tight text-left">BDT<br/>{selectedLanguage === 'bn' ? 'বাংলা' : 'English'}</span></button>
          <button type="button" onClick={() => handleOpenModal('register')} className="text-slate-700 bg-white text-lg">সাইন আপ</button>
          <button type="button" onClick={() => handleOpenModal('login')} className="bg-[#0870bd] text-white text-lg">লগ ইন</button>
        </nav>
      ) : (
        <nav className="fixed lg:hidden bottom-0 inset-x-0 z-[46] h-16 bg-[#111] text-white shadow-[0_-3px_14px_rgba(0,0,0,.2)] grid grid-cols-4 text-sm">
          <button type="button" onClick={() => window.scrollTo({top:0,behavior:'smooth'})} className="flex flex-col items-center justify-center bg-white/10"><HomeIcon className="w-6 h-6 mb-1"/>হোম</button>
          <button type="button" onClick={() => handleOpenModal('promo-popup')} className="flex flex-col items-center justify-center"><GiftIcon className="w-6 h-6 mb-1"/>প্রমোশন</button>
          <button type="button" onClick={() => handleOpenModal('deposit')} className="flex flex-col items-center justify-center"><WalletCards className="w-6 h-6 mb-1"/>ডিপোজিট</button>
          <button type="button" onClick={() => setIsMobileAccountOpen(true)} className="flex flex-col items-center justify-center"><UserRound className="w-6 h-6 mb-1"/>মাই একাউন্ট</button>
        </nav>
      )}

      {isMobileAccountOpen && (
        <MobileAccountPanel user={user} onClose={() => setIsMobileAccountOpen(false)} onOpenModal={handleOpenModal} onLogout={handleLogout} />
      )}

      {/* Active Game Player Playground */}
      {activeGame && (
        <GamePlayerModal
          game={activeGame}
          user={user}
          onClose={handleCloseGame}
          onUpdateBalance={handleUpdateBalance}
        />
      )}

      {/* All User and System Modals */}
      {activeModal === 'login' && (
        <LoginModal
          onClose={handleCloseModal}
          onOpenModal={handleOpenModal}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {activeModal === 'register' && (
        <RegisterModal
          onClose={handleCloseModal}
          onOpenModal={handleOpenModal}
          onRegisterSuccess={handleRegisterSuccess}
        />
      )}

      {activeModal === 'deposit' && (
        <DepositModal
          initialTab="deposit"
          user={user}
          onClose={handleCloseModal}
          onDepositSuccess={handleDepositSuccess}
          onWithdrawSuccess={handleWithdrawSuccess}
        />
      )}

      {activeModal === 'withdraw' && (
        <DepositModal
          initialTab="withdraw"
          user={user}
          onClose={handleCloseModal}
          onDepositSuccess={handleDepositSuccess}
          onWithdrawSuccess={handleWithdrawSuccess}
        />
      )}

      {activeModal === 'referral' && (
        <ReferralModal
          user={user}
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'realtime-bonus' && (
        <RealtimeBonusModal
          user={user}
          onClose={handleCloseModal}
          onClaimBonus={handleClaimBonus}
        />
      )}

      {(activeModal === 'daily-streak' || activeModal === 'free-spin') && (
        <DailyStreakModal
          user={user}
          onClose={handleCloseModal}
          onCheckInSuccess={handleCheckInSuccess}
        />
      )}

      {activeModal === 'leaderboard' && (
        <LeaderboardModal
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'bet-records' && (
        <BettingRecordsModal
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'turnover' && (
        <TurnoverModal
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'transactions' && (
        <TransactionRecordsModal
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'personal-info' && (
        <PersonalInfoModal
          user={user}
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'change-password' && (
        <ChangePasswordModal
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'inbox' && (
        <InboxModal
          onClose={handleCloseModal}
        />
      )}

      {activeModal === 'promo-popup' && (
        <PromoPopupModal
          onClose={handleCloseModal}
          onOpenDeposit={() => handleOpenModal('deposit')}
        />
      )}

    </div>
  );
}
