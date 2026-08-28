import { GameItem, CricketMatch, BetRecord, TransactionRecord, NotificationItem, UserAccount } from '../types';

export const PROVIDERS_LIST = [
  { id: 'all', name: 'সব প্রোভাইডার', logo: '🌐' },
  { id: 'jili', name: 'JILI', color: '#ff3366' },
  { id: 'fc', name: 'FC', color: '#00cc88' },
  { id: 'jdb', name: 'JDB', color: '#ffaa00' },
  { id: 'sg', name: 'SG', color: '#3388ff' },
  { id: 'yellowbat', name: 'YELLOWBAT', color: '#eab308' },
  { id: 'cq9', name: 'CQ9', color: '#8b5cf6' },
  { id: 'joker', name: 'JOKER', color: '#ec4899' },
  { id: 'png', name: 'PNG', color: '#06b6d4' },
  { id: 'evo', name: 'EVO', color: '#f43f5e' },
  { id: 'sexy', name: 'SEXY', color: '#d946ef' },
  { id: 'pp', name: 'PP (Pragmatic)', color: '#f97316' },
  { id: 'dg', name: 'DG', color: '#10b981' },
  { id: 'saba', name: 'SABA', color: '#2563eb' },
  { id: 'rich88', name: 'RICH88', color: '#e11d48' },
  { id: 'hacksaw', name: 'HACKSAW', color: '#84cc16' },
  { id: 'fastspin', name: 'FASTSPIN', color: '#a855f7' },
  { id: 'lucky365', name: 'Lucky365', color: '#059669' },
];

export const HERO_BANNERS = [
  {
    id: 'cpl-200',
    title: 'ক্যারিবিয়ান প্রিমিয়ার লীগ ২০২৬',
    highlight: '২০০%',
    subTitle: 'প্রগ্রেসিভ বোনাস',
    ctaText: 'এখনই খেলুন',
    tag: 'HEYVIP স্পেশাল',
    badge: 'CPL 2026',
    bgGradient: 'from-[#0b4b8a] via-[#1062b3] to-[#042852]',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop&q=80',
    accentColor: '#fbbf24',
    secondaryText: '১০০% আনলিমিটেড ক্রিকেট ডিপোজিট রিবেট'
  },
  {
    id: 'tunepay',
    title: 'TUNEPAY গেমিং ই-ওয়ালেট',
    highlight: 'তাৎক্ষণিক ডিপোজিট',
    subTitle: 'দ্রুত তোলা',
    ctaText: 'আরো জানুন',
    tag: 'পেমেন্ট মেথড',
    badge: '০% ফি',
    bgGradient: 'from-[#003d73] via-[#0264b5] to-[#009688]',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80',
    accentColor: '#00df82',
    secondaryText: 'bKash, Nagad, Rocket, USDT তাত্ক্ষণিক ক্যাশব্যাক'
  },
  {
    id: 'spin-win',
    title: 'সীমাহীন ডিপোজিট বোনাস',
    highlight: '৬%',
    subTitle: 'তাৎক্ষণিক ও ফ্রি স্পিন বোনাস',
    ctaText: 'এখনই খেলুন',
    tag: 'লাকি স্পিন',
    badge: 'ডেইলি অফার',
    bgGradient: 'from-[#6b21a8] via-[#86198f] to-[#4a044e]',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&auto=format&fit=crop&q=80',
    accentColor: '#f59e0b',
    secondaryText: 'প্রতিবার ডিপোজিটে নিশ্চিত ফ্রি স্পিন টোকেন'
  },
  {
    id: 'bd-vegas',
    title: 'BD Vegas লাইভ ক্যাসিনো উৎসব',
    highlight: 'মাসের সেরা রাত',
    subTitle: 'লাইভ ব্যাকারাত ও রুলেট টেবিল',
    ctaText: 'টেবিলে যোগ দিন',
    tag: 'লাইভ ডিলার',
    badge: 'HEYVIP',
    bgGradient: 'from-[#1e1b4b] via-[#312e81] to-[#1e3a8a]',
    image: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=800&auto=format&fit=crop&q=80',
    accentColor: '#ec4899',
    secondaryText: 'এক্সক্লুসিভ বাংলাভাষী লাইভ ডিলার ও ভিআইপি লাউঞ্জ'
  },
  {
    id: 'iphone-giveaway',
    title: 'মেগা লাকি ড্র ২০২৬',
    highlight: 'IPHONE 17 PRO MAX',
    subTitle: '১০ আগস্ট ২০২৬ বিজয়ী ঘোষণা',
    ctaText: 'টিকিট সংগ্রহ করুন',
    tag: 'মেগা ড্র',
    badge: '৳৩ কোটি জ্যাকপট',
    bgGradient: 'from-[#064e3b] via-[#047857] to-[#022c22]',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=80',
    accentColor: '#34d399',
    secondaryText: 'টপ উইনারদের জন্য ব্র্যান্ড নিউ আইফোন ও গোল্ড বার'
  }
];

export const GAMES_LIST: GameItem[] = [
  {
    id: 'heyvip-super-ace',
    name: 'HEYVIP Super Ace',
    bnName: 'সুপার এইস ভিআইপি',
    category: 'hot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    jackpotAmount: '৳ ১৫,৪৮,৯২০',
    rtp: '97.2%'
  },
  {
    id: 'fortune-garuda-1000',
    name: 'Fortune Garuda 1000',
    bnName: 'ফরচুন গারুডা ১০০০',
    category: 'slot',
    provider: 'FC',
    image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&auto=format&fit=crop&q=80',
    badge: 'TOP',
    jackpotAmount: '৳ ২০,১২,৪৫০',
    rtp: '96.8%'
  },
  {
    id: 'queen-of-inca-2',
    name: 'Queen of Inca 2',
    bnName: 'কুইন অফ ইনকা ২',
    category: 'slot',
    provider: 'JDB',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80',
    badge: 'NEW',
    rtp: '96.5%'
  },
  {
    id: 'super-elements-2',
    name: 'Super Elements 2',
    bnName: 'সুপার এলিমেন্টস ২',
    category: 'slot',
    provider: 'SG',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80',
    rtp: '97.0%'
  },
  {
    id: 'super-ace',
    name: 'Super Ace',
    bnName: 'সুপার এইস ক্লাসিক',
    category: 'hot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    jackpotAmount: '৳ ৪৩,১২,৯০০',
    rtp: '97.5%'
  },
  {
    id: 'fortune-garuda-500',
    name: 'Fortune Garuda 500',
    bnName: 'ফরচুন গারুডা ৫০০',
    category: 'slot',
    provider: 'FC',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80',
    rtp: '96.4%'
  },
  {
    id: 'super-ace-deluxe',
    name: 'Super Ace Deluxe',
    bnName: 'সুপার এইস ডিলাক্স',
    category: 'slot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?w=400&auto=format&fit=crop&q=80',
    badge: 'JACKPOT',
    jackpotAmount: '৳ ৭৮,৫০,০০০',
    rtp: '97.8%'
  },
  {
    id: 'boxing-king',
    name: 'Boxing King',
    bnName: 'বক্সিং কিং',
    category: 'hot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '97.1%'
  },
  {
    id: 'fortune-gems-500',
    name: 'Fortune Gems 500',
    bnName: 'ফরচুন জেমস ৫০০',
    category: 'slot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80',
    rtp: '97.2%'
  },
  {
    id: 'super-ace-ii',
    name: 'Super Ace II',
    bnName: 'সুপার এইস ২',
    category: 'slot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=400&auto=format&fit=crop&q=80',
    badge: 'NEW',
    rtp: '96.9%'
  },
  {
    id: 'fortune-gems-3',
    name: 'Fortune Gems 3',
    bnName: 'ফরচুন জেমস ৩',
    category: 'slot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '97.3%'
  },
  {
    id: 'circus-joker-4096',
    name: 'Circus Joker 4096',
    bnName: 'সার্কাস জোকার ৪০৯৬',
    category: 'slot',
    provider: 'CQ9',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80',
    rtp: '96.5%'
  },
  {
    id: 'money-coming',
    name: 'Money Coming',
    bnName: 'মানি কামিং',
    category: 'hot',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    jackpotAmount: '৳ ১২,২০,৪০০',
    rtp: '98.2%'
  },
  {
    id: 'jackpot-fishing-2',
    name: 'Jackpot Fishing 2',
    bnName: 'জ্যাকপট ফিশিং ২',
    category: 'fishing',
    provider: 'JDB',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&auto=format&fit=crop&q=80',
    badge: 'JACKPOT',
    rtp: '97.0%'
  },
  {
    id: 'aviator',
    name: 'Aviator',
    bnName: 'এভিয়েটর ক্র্যাশ গেম',
    category: 'crash',
    provider: 'Spribe',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '97.0%'
  },
  {
    id: 'heyvip-crash',
    name: 'HEYVIP Crash',
    bnName: 'ভিআইপি ক্র্যাশ রকেট',
    category: 'crash',
    provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1517976487588-6d8495024446?w=400&auto=format&fit=crop&q=80',
    badge: 'NEW',
    rtp: '97.4%'
  },
  {
    id: 'crazy-time',
    name: 'Crazy Time',
    bnName: 'ক্রেজি টাইম লাইভ',
    category: 'casino',
    provider: 'EVO',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '96.0%'
  },
  {
    id: 'sexy-baccarat',
    name: 'Sexy Baccarat',
    bnName: 'সেক্সি ব্যাকারাত লাইভ',
    category: 'casino',
    provider: 'SEXY',
    image: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '98.9%'
  },
  {
    id: 'bac-bo',
    name: 'Bac Bo Live',
    bnName: 'ব্যাক বো লাইভ ডাইস',
    category: 'casino',
    provider: 'EVO',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    rtp: '98.8%'
  },
  {
    id: 'wild-bounty-showdown',
    name: 'Wild Bounty Showdown',
    bnName: 'ওয়াইল্ড বাউন্টি শোডাউন',
    category: 'slot',
    provider: 'PP',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '96.7%'
  },
  {
    id: 'treasures-of-aztec',
    name: 'Treasures of Aztec',
    bnName: 'ট্রেজার্স অফ আজটেক',
    category: 'slot',
    provider: 'PP',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80',
    badge: 'TOP',
    rtp: '96.7%'
  },
  {
    id: 'sweet-bonanza',
    name: 'Sweet Bonanza',
    bnName: 'সুইট বোনানজা',
    category: 'slot',
    provider: 'PP',
    image: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    jackpotAmount: '৳ ৯৫,০০,০০০',
    rtp: '96.5%'
  },
  {
    id: 'flyx', name: 'FlyX', bnName: 'ফ্লাই এক্স', category: 'crash', provider: 'YellowBat',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&auto=format&fit=crop&q=80', badge: 'HOT', rtp: '97.0%'
  },
  {
    id: 'high-flyer', name: 'High Flyer', bnName: 'হাই ফ্লায়ার', category: 'crash', provider: 'Spribe',
    image: 'https://images.unsplash.com/photo-1483450388369-9ed95738483c?w=400&auto=format&fit=crop&q=80', badge: 'NEW', rtp: '96.8%'
  },
  {
    id: 'match-odds', name: 'Match Odds', bnName: 'ম্যাচ অডস', category: 'sports', provider: 'SABA',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&auto=format&fit=crop&q=80', badge: 'TOP', rtp: '99.0%'
  },
  {
    id: 'magic-ace-wild-lock', name: 'Magic Ace Wild Lock', bnName: 'ম্যাজিক এস ওয়াইল্ড লক', category: 'slot', provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&auto=format&fit=crop&q=80', badge: 'NEW', rtp: '96.9%'
  },
  {
    id: 'dragon-gems-500', name: 'Dragon Gems 500', bnName: 'ড্রাগন জেমস ৫০০', category: 'slot', provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&auto=format&fit=crop&q=80', badge: 'HOT', rtp: '97.1%'
  },
  {
    id: 'heyvip-super-elements', name: 'HEYVIP Super Elements', bnName: 'হেইভিআইপি সুপার এলিমেন্টস', category: 'slot', provider: 'SG',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80', badge: 'VIP', rtp: '97.0%'
  },
  {
    id: 'heyvip-gates-of-olympus', name: 'HEYVIP Gates of Olympus', bnName: 'হেইভিআইপি গেটস অব অলিম্পাস', category: 'slot', provider: 'PP',
    image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&auto=format&fit=crop&q=80', badge: 'VIP', rtp: '96.5%'
  },
  {
    id: 'fortune-ace-super', name: 'Fortune Ace Super', bnName: 'ফরচুন এস সুপার', category: 'slot', provider: 'JILI',
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=400&auto=format&fit=crop&q=80', badge: 'HOT', rtp: '97.4%'
  },
  {
    id: 'cricket-exchange',
    name: 'Crickex Cricket Exchange',
    bnName: 'লাইভ ক্রিকেট এক্সচেঞ্জ',
    category: 'sports',
    provider: 'SABA',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&auto=format&fit=crop&q=80',
    badge: 'TOP',
    rtp: '99.0%'
  },
  {
    id: 'live-roulette',
    name: 'Lightning Roulette Live',
    bnName: 'লাইটেনিং রুলেট',
    category: 'casino',
    provider: 'EVO',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: '97.3%'
  },
  {
    id: 'mega-sic-bo',
    name: 'Mega Sic Bo',
    bnName: 'মেগা সিক বো',
    category: 'table',
    provider: 'PP',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80',
    rtp: '97.2%'
  },
  {
    id: 'keno-lottery',
    name: 'Number Keno 80',
    bnName: 'নাম্বার কেনো ৮০ লটারি',
    category: 'lottery',
    provider: 'JDB',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    badge: 'NEW',
    rtp: '95.5%'
  }
];

export const CRICKET_MATCHES: CricketMatch[] = [
  {
    id: 'cpl-match-1',
    tournament: 'ক্যারিবিয়ান প্রিমিয়ার লীগ, ২০২৬',
    teamA: {
      name: 'গায়ানা আমাজন ওয়ারিয়র্স',
      flag: '🇬🇾',
      score: '১৮৪/৪',
      overs: '১৮.২ ওভার'
    },
    teamB: {
      name: 'ত্রিনবাগো নাইট রাইডার্স',
      flag: '🇹🇹',
      score: '১৭৯/৭',
      overs: '২০.০ ওভার'
    },
    status: 'LIVE',
    liveStatusText: 'গায়ানা ৪ উইকেটে জয়ী হতে প্রয়োজন ৬ বলে ৫ রান',
    market: {
      backA: 1.45,
      layA: 1.48,
      backB: 2.85,
      layB: 2.95
    },
    bannerBg: 'from-amber-700 via-blue-900 to-emerald-950'
  },
  {
    id: 'ban-pak-t20',
    tournament: 'আন্তর্জাতিক টি২০ দ্বিপাক্ষিক সিরিজ',
    teamA: {
      name: 'বাংলাদেশ',
      flag: '🇧🇩',
      score: '১৫৮/৩',
      overs: '১৫.৪ ওভার'
    },
    teamB: {
      name: 'পাকিস্তান',
      flag: '🇵🇰',
      score: '১৯২/৬',
      overs: '২০.০ ওভার'
    },
    status: 'LIVE',
    liveStatusText: 'বাংলাদেশ জয়ের পথে • শান্ত ৭২*(৪৫)',
    market: {
      backA: 1.82,
      layA: 1.86,
      backB: 2.10,
      layB: 2.16
    },
    bannerBg: 'from-green-800 via-teal-900 to-emerald-900'
  },
  {
    id: 'ind-aus-odi',
    tournament: 'ভারত বনাম অস্ট্রেলিয়া ওয়ানডে সিরিজ',
    teamA: {
      name: 'ভারত',
      flag: '🇮🇳',
      score: '৩১২/৫',
      overs: '৫০.০ ওভার'
    },
    teamB: {
      name: 'অস্ট্রেলিয়া',
      flag: '🇦🇺',
      score: '১১০/২',
      overs: '১৮.১ ওভার'
    },
    status: 'LIVE',
    liveStatusText: 'অস্ট্রেলিয়াকে জিততে আরও ২০৩ রান করতে হবে',
    market: {
      backA: 1.55,
      layA: 1.59,
      backB: 2.60,
      layB: 2.70
    },
    bannerBg: 'from-blue-800 via-indigo-950 to-orange-950'
  }
];

export const INITIAL_USER: UserAccount = {
  isLoggedIn: false,
  username: 'hridoymd112233',
  userId: 'CX-8849201',
  balance: 2450.00,
  unsettledBalance: 500.00,
  currency: 'BDT',
  vipLevel: 3,
  vipName: 'HEYVIP Silver Pro',
  phone: '01712***456',
  email: 'hridoy***@gmail.com',
  isPhoneVerified: true,
  isEmailVerified: true,
  registeredDate: '2026/08/20',
  referralCode: 'a713LY',
  dailyStreak: 3,
  dailyCheckedInToday: false,
  realtimeBonus: 50.00
};

export const LEADERBOARD_WINNERS = [
  { rank: 1, user: 'ra***77', game: 'Aviator', multiplier: 'x1,053', winAmount: '৳ ১,০৫,৩০০', avatar: '🥇' },
  { rank: 2, user: 'mr***22', game: 'Super Ace', multiplier: 'x1,039', winAmount: '৳ ৯৮,৫০০', avatar: '🥈' },
  { rank: 3, user: 'sa***05', game: 'Aviator', multiplier: 'x1,005', winAmount: '৳ ৮৫,০০০', avatar: '🥉' },
  { rank: 4, user: 'ta***11', game: 'Crazy Time', multiplier: 'x728', winAmount: '৳ ৭২,৮০০', avatar: '🎖️' },
  { rank: 5, user: 'sh***88', game: 'Boxing King', multiplier: 'x642', winAmount: '৳ ৬৪,২০০', avatar: '🎖️' },
  { rank: 6, user: 'kb***99', game: 'Aviator', multiplier: 'x550', winAmount: '৳ ৫৫,০০০', avatar: '🎖️' },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'স্বাগত স্পেশাল বোনাস',
    message: 'অভিনন্দন! আপনার একাউন্টে ২০০% প্রথম ডিপোজিট বোনাস সক্রিয় হয়েছে। শুভ গেমিং!',
    date: '2026/08/20',
    time: '23:24:30',
    isRead: false,
    type: 'PROMO'
  },
  {
    id: 'n2',
    title: 'দৈনিক স্ট্রিক ক্যাশব্যাক প্রস্তুত',
    message: 'আজকের দৈনিক চেক-ইন সম্পন্ন করে লুফে নিন ফ্রি স্পিন ও ক্যাশ পুরস্কার!',
    date: '2026/08/20',
    time: '18:10:15',
    isRead: false,
    type: 'SYSTEM'
  },
  {
    id: 'n3',
    title: 'CPL লাইভ ম্যাচ এক্সচেঞ্জ শুরু',
    message: 'গায়ানা আমাজন বনাম ত্রিনবাগো নাইট রাইডার্স লাইভ বেটিং বাজারে সর্বোচ্চ অডস উপভোগ করুন।',
    date: '2026/08/20',
    time: '12:00:00',
    isRead: true,
    type: 'PROMO'
  }
];

export const MOCK_BET_RECORDS: BetRecord[] = [
  {
    id: 'BET-98214',
    gameTitle: 'বাংলাদেশ বনাম পাকিস্তান টি২০',
    gameType: 'Sports Exchange',
    time: '2026-08-20 22:15',
    betAmount: 500,
    payout: 910,
    status: 'WON',
    odds: 1.82
  },
  {
    id: 'BET-98213',
    gameTitle: 'Super Ace Deluxe',
    gameType: 'Slots',
    time: '2026-08-20 21:40',
    betAmount: 100,
    payout: 350,
    status: 'WON',
    odds: 3.50
  },
  {
    id: 'BET-98212',
    gameTitle: 'Aviator Crash',
    gameType: 'Crash Game',
    time: '2026-08-20 20:05',
    betAmount: 200,
    payout: 0,
    status: 'LOST',
    odds: 2.10
  }
];

export const MOCK_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TRX-109283',
    type: 'DEPOSIT',
    method: 'bKash Auto Agent',
    amount: 2000,
    date: '2026-08-20 19:30',
    status: 'SUCCESS',
    trxId: 'BK892019482X'
  },
  {
    id: 'TRX-109282',
    type: 'BONUS',
    method: 'Real-Time Rebate',
    amount: 50,
    date: '2026-08-20 18:00',
    status: 'SUCCESS',
    trxId: 'BONUS-REBATE-88'
  },
  {
    id: 'TRX-109281',
    type: 'WITHDRAWAL',
    method: 'Nagad Express',
    amount: 1500,
    date: '2026-08-19 14:12',
    status: 'SUCCESS',
    trxId: 'NG771928401Y'
  }
];
