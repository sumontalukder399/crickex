import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft,
  ChevronRight,
  User, 
  Wallet, 
  Gift, 
  RotateCw, 
  Award, 
  Calendar, 
  Trophy, 
  FileText, 
  TrendingUp, 
  Receipt, 
  Lock, 
  Bell, 
  LogOut, 
  ShieldCheck,
  Zap,
  Sparkles,
  Smartphone,
  Menu,
  Headphones,
  X as CloseIcon
} from 'lucide-react';
import { UserAccount, ModalType } from '../types';

interface HeaderProps {
  user: UserAccount;
  onOpenModal: (modal: ModalType) => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
  selectedLanguage: 'bn' | 'en';
  onToggleLanguage: (lang: 'bn' | 'en') => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onOpenModal,
  onToggleSidebar,
  isSidebarOpen,
  selectedLanguage,
  onToggleLanguage,
  onLogout,
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isBalanceRefreshing, setIsBalanceRefreshing] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleRefreshBalance = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBalanceRefreshing(true);
    setTimeout(() => setIsBalanceRefreshing(false), 800);
  };

  return (
    <header className={`sticky top-0 z-40 bg-[#0868b8] text-white shadow-md border-b border-[#07579a] transition-[margin] duration-300 ${isSidebarOpen ? 'lg:ml-[250px]' : 'lg:ml-14'}`}>
      <div className="relative px-3 sm:px-7 h-14 sm:h-[60px] flex items-center justify-between">
        
        {/* Left Side: Collapse Button (<) & CRICKEX Logo matching video & screenshot */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="sidebar-toggle-btn"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation"
            className="w-10 h-10 sm:w-8 sm:h-8 rounded lg:rounded-full bg-transparent lg:bg-[#003875] lg:hover:bg-[#002f63] text-white transition-colors duration-150 flex items-center justify-center focus:outline-none lg:shadow-inner"
          >
            <Menu className="w-7 h-7 lg:hidden" />
            {isSidebarOpen ? <ChevronLeft className="hidden lg:block w-5 h-5" /> : <ChevronRight className="hidden lg:block w-5 h-5" />}
          </button>

          {/* Crickex Wordmark Logo matching exact screenshot */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 flex items-center cursor-pointer select-none group py-1"
          >
            <div className="flex items-center tracking-tighter">
              <span className="text-white font-black text-2xl sm:text-3xl font-['Outfit',sans-serif] italic tracking-tight">
                CRICKE
              </span>
              <span className="text-white font-black text-2xl sm:text-3xl font-['Outfit',sans-serif] italic tracking-tight">
                X
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Sign Up, Log In, Flag OR User Profile when logged in */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {user.isLoggedIn ? (
            <>
              {/* Deposit Quick Button */}
              <button
                id="header-deposit-btn"
                onClick={() => onOpenModal('deposit')}
                className="hidden lg:flex h-8 bg-[#087bd0] hover:bg-[#006fbe] text-white px-3 rounded-[4px] font-bold text-xs items-center gap-1.5 shadow-sm transition-transform active:scale-95"
              >
                <Wallet className="w-4 h-4 fill-white" />
                <span>ডিপোজিট</span>
              </button>

              {/* Balance Box with Refresh */}
              <div 
                onClick={() => onOpenModal('deposit')}
                className="hidden lg:flex h-8 bg-[#62c817] hover:bg-[#55b510] cursor-pointer px-3 rounded-[4px] items-center gap-1.5 text-xs shadow-sm"
              >
                <RotateCw className={`w-3.5 h-3.5 ${isBalanceRefreshing ? 'animate-spin' : ''}`} />
                <span className="font-bold whitespace-nowrap">
                  মেইন ওয়ালেট&nbsp; ৳{user.balance.toFixed(0)}
                </span>
                <button
                  onClick={handleRefreshBalance}
                  className="sr-only"
                  aria-label="Refresh balance"
                >
                  Refresh
                </button>
              </div>

              {/* User Profile Dropdown */}
              <div className="hidden lg:block relative" ref={profileMenuRef}>
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="w-7 h-7 rounded-full border-2 border-white bg-[#0871bd] hover:bg-[#075da5] text-white transition-all shadow-sm grid place-items-center"
                  aria-label="User account"
                >
                  <User className="w-4 h-4 fill-white" />
                </button>

                {/* Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
                    {/* User Summary Header */}
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                      <div>
                        <div className="font-extrabold text-sm text-slate-900">{user.username}</div>
                        <div className="text-[11px] text-slate-500 font-mono">আইডি: {user.userId}</div>
                      </div>
                      <span className="bg-amber-100 text-amber-900 font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                        {user.vipName}
                      </span>
                    </div>

                    {/* Menu Actions */}
                    <div className="py-1 text-xs divide-y divide-slate-100 max-h-[60vh] overflow-y-auto custom-scrollbar">
                      <div className="py-1">
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('deposit'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Wallet className="w-4 h-4 text-emerald-600" />
                          <span>ডিপোজিট ও উত্তোলন</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('referral'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Gift className="w-4 h-4 text-purple-600" />
                          <span>রেফার বোনাস</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('daily-streak'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Calendar className="w-4 h-4 text-amber-600" />
                          <span>দৈনিক স্ট্রিক চ্যালেঞ্জ</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('realtime-bonus'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Award className="w-4 h-4 text-rose-600" />
                          <span>রিয়েল-টাইম বোনাস</span>
                        </button>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('bet-records'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <FileText className="w-4 h-4 text-[#0054a6]" />
                          <span>বাজি রেকর্ডস</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('turnover'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <TrendingUp className="w-4 h-4 text-teal-600" />
                          <span>টার্নওভার</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('transactions'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Receipt className="w-4 h-4 text-indigo-600" />
                          <span>লেনদেনের রেকর্ড</span>
                        </button>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('personal-info'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <User className="w-4 h-4 text-slate-600" />
                          <span>ব্যক্তিগত তথ্য</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('change-password'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Lock className="w-4 h-4 text-slate-600" />
                          <span>পাসওয়ার্ড পরিবর্তন</span>
                        </button>
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onOpenModal('inbox'); }}
                          className="w-full px-4 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-slate-700 font-medium"
                        >
                          <Bell className="w-4 h-4 text-slate-600" />
                          <span>ইনবক্স নোটিফিকেশন</span>
                        </button>
                      </div>

                      <div className="pt-1">
                        <button
                          onClick={() => { setIsProfileMenuOpen(false); onLogout(); }}
                          className="w-full px-4 py-2.5 flex items-center gap-2.5 text-rose-600 hover:bg-rose-50 font-bold"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>লগ আউট</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Sign Up Button matching screenshot: Bright Lime Green */}
              <button
                id="header-signup-btn"
                onClick={() => onOpenModal('register')}
                className="hidden lg:block bg-[#74bf1a] hover:bg-[#66a916] text-white font-bold px-4 sm:px-6 py-1.5 sm:py-2 rounded text-xs sm:text-sm shadow-sm transition-transform active:scale-95 tracking-wide"
              >
                সাইন আপ
              </button>

              {/* Log In Button matching screenshot: Primary Blue */}
              <button
                id="header-login-btn"
                onClick={() => onOpenModal('login')}
                className="hidden lg:block bg-[#0073ce] hover:bg-[#0062b3] text-white font-bold px-4 sm:px-6 py-1.5 sm:py-2 rounded text-xs sm:text-sm shadow-sm transition-transform active:scale-95 tracking-wide"
              >
                লগ ইন
              </button>
            </>
          )}

          {/* Bangladesh Flag Round Circle matching screenshot */}
          {user.isLoggedIn && <button type="button" onClick={() => onOpenModal('promo-popup')} className="lg:hidden flex flex-col items-center text-[10px] font-bold leading-none"><Smartphone className="w-6 h-6 mb-0.5"/><span>App</span></button>}
          <button type="button" onClick={() => onOpenModal('inbox')} className="lg:hidden flex flex-col items-center text-[10px] font-bold leading-none"><Headphones className="w-6 h-6 mb-0.5"/><span>Live Chat</span></button>
          <button type="button" onClick={() => setIsLangMenuOpen(true)} className={`hidden lg:flex w-8 h-8 rounded-full items-center justify-center shrink-0 border border-white/30 shadow-xs cursor-pointer overflow-hidden ${selectedLanguage === 'bn' ? 'bg-[#006a4e]' : 'bg-[#012169]'}`} title="Currency and Language" aria-label="Currency and Language">
            {selectedLanguage === 'bn' ? <div className="w-4 h-4 rounded-full bg-[#f42a41]" /> : <span className="text-base" aria-hidden="true">🇬🇧</span>}
          </button>

        </div>

      </div>

      {isLangMenuOpen && (
        <div className="fixed inset-0 z-[80] bg-slate-950/70 flex items-center justify-center p-4" role="presentation">
          <section ref={langMenuRef} className="w-full max-w-[338px] overflow-hidden rounded-[8px] bg-white text-slate-700 shadow-2xl" role="dialog" aria-modal="true" aria-label="Currency and Language">
            <div className="h-[52px] px-3 bg-[#0871bd] text-white flex items-center justify-between">
              <h2 className="text-base font-semibold">{selectedLanguage === 'bn' ? 'কারেন্সি এবং ভাষা' : 'Currency and Language'}</h2>
              <button type="button" onClick={() => setIsLangMenuOpen(false)} className="w-9 h-9 grid place-items-center hover:bg-white/10" aria-label="Close"><CloseIcon className="w-5 h-5" /></button>
            </div>
            <div className="h-[70px] px-3 flex items-center gap-3 bg-white">
              <div className="flex items-center gap-2 min-w-[102px]"><span className="w-7 h-7 rounded-full bg-[#006a4e] grid place-items-center"><span className="w-3 h-3 rounded-full bg-[#f42a41]" /></span><span className="text-sm text-slate-500">৳ BDT</span></div>
              <div className="grid grid-cols-2 flex-1 border border-slate-200">
                <button type="button" onClick={() => { onToggleLanguage('bn'); setIsLangMenuOpen(false); }} className={`h-9 text-sm ${selectedLanguage === 'bn' ? 'border border-[#1680cf] text-[#0871bd]' : 'hover:bg-slate-50'}`}>বাংলা</button>
                <button type="button" onClick={() => { onToggleLanguage('en'); setIsLangMenuOpen(false); }} className={`h-9 text-sm ${selectedLanguage === 'en' ? 'border border-[#1680cf] text-[#0871bd]' : 'hover:bg-slate-50'}`}>English</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </header>
  );
};
