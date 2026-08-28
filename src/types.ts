export type GameCategory = 
  | 'hot'
  | 'sports'
  | 'casino'
  | 'slot'
  | 'table'
  | 'crash'
  | 'fishing'
  | 'arcade'
  | 'lottery';

export interface GameItem {
  id: string;
  name: string;
  bnName: string;
  category: GameCategory;
  provider: string;
  image: string;
  badge?: 'HOT' | 'NEW' | 'JACKPOT' | 'VIP' | 'TOP';
  rating?: number;
  jackpotAmount?: string;
  rtp?: string;
}

export interface CricketMatch {
  id: string;
  tournament: string;
  teamA: {
    name: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  teamB: {
    name: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  liveStatusText: string;
  time?: string;
  market: {
    backA: number;
    layA: number;
    backB: number;
    layB: number;
  };
  bannerBg: string;
}

export interface UserAccount {
  isLoggedIn: boolean;
  username: string;
  userId: string;
  balance: number;
  unsettledBalance: number;
  currency: string;
  vipLevel: number;
  vipName: string;
  phone: string;
  email: string;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  registeredDate: string;
  referralCode: string;
  dailyStreak: number;
  dailyCheckedInToday: boolean;
  realtimeBonus: number;
}

export type ModalType = 
  | null
  | 'login'
  | 'register'
  | 'deposit'
  | 'withdraw'
  | 'referral'
  | 'free-spin'
  | 'realtime-bonus'
  | 'daily-streak'
  | 'leaderboard'
  | 'bet-records'
  | 'turnover'
  | 'transactions'
  | 'personal-info'
  | 'change-password'
  | 'inbox'
  | 'promo-popup'
  | 'game-play';

export interface BetRecord {
  id: string;
  gameTitle: string;
  gameType: string;
  time: string;
  betAmount: number;
  payout: number;
  status: 'WON' | 'LOST' | 'PENDING';
  odds?: number;
}

export interface TransactionRecord {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'BONUS' | 'CASHBACK';
  method: string;
  amount: number;
  date: string;
  status: 'SUCCESS' | 'PROCESSING' | 'FAILED';
  trxId: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  time: string;
  isRead: boolean;
  type: 'PROMO' | 'SYSTEM' | 'VIP';
}
// gg 