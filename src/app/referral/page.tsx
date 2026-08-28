'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight, BarChart3, Check, ChevronDown, Copy, Crown, Gift,
  Link2, Menu, Network, QrCode, Share2, ShieldCheck, Smartphone,
  Sparkles, Trophy, UserPlus, Users, Wallet, X,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

const steps = [
  { no: '০১', title: 'আমার অ্যাকাউন্টে যান', text: 'অ্যাকাউন্ট থেকে রেফারেল অপশন বেছে নিন।', icon: UserPlus },
  { no: '০২', title: 'রেফারেল বোনাস খুলুন', text: 'নিজের ইউনিক লিংক ও কোড সংগ্রহ করুন।', icon: Gift },
  { no: '০৩', title: 'শেয়ার করুন', text: 'লিংক, কোড বা QR বন্ধুদের পাঠিয়ে দিন।', icon: Share2 },
  { no: '০৪', title: 'একসাথে আয় করুন', text: 'বন্ধু খেললেই প্রতিদিন কমিশন পান।', icon: Wallet },
];

const commissionRows = [
  ['আপনার বোনাস', '৳১৫০'], ['বন্ধুর বোনাস', '৳১৫০'],
  ['সর্বনিম্ন/ডিপোজিট টার্নওভার', '৳২,০০০ / ৳৬,০০০'],
  ['রেফারার ডিপোজিট/টার্নওভার', '৳৫,০০০ / ৳১০,০০০'],
  ['টার্নওভার', '১০×'], ['বোনাস দাবি', 'আনলিমিটেড'],
];

const leaders = [
  ['০১', '••hasal12••', '৳৩০২৩.৭৫'], ['০২', '••on58••', '৳১৪২০.৭৫'],
  ['০৩', '••ham8••', '৳২২০০.৭৫'], ['০৪', '••Bhag9••', '৳২১৩০.৩০'],
  ['০৫', '••koush5••', '৳১৭৮.৩৬'], ['০৬', '••vasth77••', '৳১০২.৪৫'],
];

const milestones = [['১৫', '৳৩০০'], ['৩০', '৳৭০০'], ['৫০', '৳১,৫০০'], ['৭৫', '৳২,৫০০'], ['১৫০', '৳৫,০০০']];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="relative max-w-[480px] h-11 bg-gradient-to-r from-[#1489df] to-[#0871c6] text-white flex items-center px-4 font-bold text-lg [clip-path:polygon(0_0,100%_0,96%_100%,0_100%)]">
    {children}<span className="absolute bottom-0 left-0 right-5 h-1 bg-[#5cff19]" />
  </div>
);

export default function ReferralPage() {
  const { language, toggleLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard?.writeText('CXBD2026');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-[#174c97] text-white font-['Hind_Siliguri',sans-serif]">
      <header className="sticky top-0 z-50 h-16 bg-[#1c5a9f]/95 backdrop-blur border-b border-[#4eff23] shadow-lg">
        <div className="max-w-[1140px] mx-auto h-full px-4 flex items-center justify-between">
          <Link href="/" className="font-['Outfit',sans-serif] italic font-black text-3xl tracking-tight">CRICKE<span className="text-[#57f11f]">X</span></Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <Link href="/" className="hover:text-[#68ff2b]">বাড়ি</Link><span className="text-[#68ff2b]">রেফারেল</span>
            <a href="#program" className="hover:text-[#68ff2b]">ভিআইপি প্রোগ্রাম</a>
            <a href="#leaderboard" className="hover:text-[#68ff2b]">ক্রিকেক্স খবর</a>
            <Link href="/" className="px-5 py-2 bg-white text-[#155392] rounded shadow">লগইন</Link>
            <Link href="/" className="px-5 py-2 bg-[#43dc0b] rounded shadow">রেজিস্টার</Link>
            <button type="button" onClick={toggleLanguage} title={language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'} className="w-9 h-9 rounded-full bg-[#167a4a] grid place-items-center text-sm">{language === 'bn' ? '🇧🇩' : '🇬🇧'}</button>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-10 h-10 grid place-items-center" aria-label="মেনু">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="md:hidden bg-[#124a87] border-t border-white/10 p-4 grid gap-3 text-center"><Link href="/">বাড়ি</Link><a href="#program">ভিআইপি প্রোগ্রাম</a><a href="#leaderboard">লিডারবোর্ড</a></div>}
      </header>

      <main className="overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#2474bf_0,#174c97_38%,#123f7e_100%)]">
        <section className="relative min-h-[430px] border-b border-white/10">
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(120deg,transparent_35%,#3db8ff_35%,transparent_36%),radial-gradient(circle_at_80%_30%,#39d8ff_0,transparent_30%)]" />
          <div className="relative max-w-[1140px] mx-auto px-5 py-14 grid md:grid-cols-[1fr_1.15fr] gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#42dc10]/15 border border-[#68ff2b]/50 text-[#8aff5e] text-sm"><Sparkles className="w-4 h-4" /> আনলিমিটেড রেফারেল প্রোগ্রাম</span>
              <h1 className="mt-5 text-4xl sm:text-6xl font-black leading-[1.05]">বন্ধু আনুন,<br/><span className="text-[#68ff2b]">প্রতিদিন আয় করুন</span></h1>
              <p className="mt-5 max-w-xl text-blue-100 text-lg">আপনার নেটওয়ার্ককে আয়ের সুযোগে পরিণত করুন। বন্ধুদের সঙ্গে Crickex শেয়ার করুন এবং ৩ স্তর পর্যন্ত কমিশন উপভোগ করুন।</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={copyCode} className="h-12 px-5 rounded bg-[#ffe23c] text-[#073d76] font-black flex items-center gap-2 shadow-lg shadow-yellow-400/20">{copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}{copied ? 'কপি হয়েছে' : 'CXBD2026 কপি করুন'}</button>
                <a href="#steps" className="h-12 px-5 rounded border border-white/40 flex items-center gap-2 font-bold hover:bg-white/10">কীভাবে কাজ করে <ArrowRight className="w-4 h-4" /></a>
              </div>
            </div>
            <div className="relative h-[310px] flex items-center justify-center">
              <div className="absolute w-64 h-64 rounded-full bg-[#24bffc]/20 border border-cyan-300/30 animate-pulse" />
              <div className="relative w-44 h-72 rounded-[28px] border-[7px] border-[#dff8ff] bg-gradient-to-b from-[#0d84cc] to-[#063b76] shadow-2xl rotate-[8deg] p-3">
                <div className="h-full rounded-[18px] bg-[#eaf8ff] text-[#0a477d] p-3 grid content-start gap-3"><div className="text-center font-black text-lg">CX</div><div className="grid grid-cols-2 gap-2">{[Link2,QrCode,Gift,Users,BarChart3,Wallet].map((Icon,i)=><span key={i} className="h-14 rounded bg-white shadow grid place-items-center"><Icon className="w-6 h-6 text-[#168ad2]" /></span>)}</div></div>
              </div>
              <div className="absolute left-2 sm:left-10 bottom-8 w-28 h-28 rounded-full bg-[#45e516] grid place-items-center border-8 border-white/20 shadow-xl"><Network className="w-14 h-14" /></div>
            </div>
          </div>
        </section>

        <div className="max-w-[1140px] mx-auto px-4 py-10 space-y-8">
          <section id="steps" className="rounded-2xl border-4 border-[#38a8ff] bg-[#073b70]/90 overflow-hidden shadow-2xl">
            <SectionTitle>রেফার করার ধাপ</SectionTitle>
            <div className="p-5"><p className="mb-5 text-blue-100">ক্রিকেক্সে আপনার বন্ধুদের কীভাবে রেফার করবেন?</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{steps.map(({no,title,text,icon:Icon})=><article key={no} className="relative bg-white text-[#0b4f91] rounded-2xl p-5 pt-8 min-h-48 shadow-xl hover:-translate-y-1 transition-transform"><span className="absolute -top-4 left-5 bg-[#ff5b2f] text-white px-4 py-1 rounded-full font-black">ধাপ {no}</span><Icon className="w-12 h-12 text-[#158cdb]"/><h3 className="mt-4 font-black text-lg">{title}</h3><p className="mt-2 text-sm text-slate-600">{text}</p></article>)}</div>
            </div>
          </section>

          <section id="program" className="rounded-2xl border-4 border-[#38a8ff] bg-[#073b70]/90 overflow-hidden">
            <SectionTitle>দৈনিক আনলিমিটেড রিবেট কীভাবে পাবেন?</SectionTitle>
            <div className="p-5"><p className="text-blue-100 mb-6">আমাদের ৩-স্তরের রেফারেল প্রোগ্রাম আপনাকে বন্ধু এবং তাদের বন্ধুদের কার্যক্রম থেকেও আয় করার সুযোগ দেয়।</p>
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div><h3 className="text-[#53ff21] text-xl font-black mb-5">আপনার উপার্জন বৃক্ষ</h3><div className="flex flex-col items-center gap-4">
                  <div className="w-28 py-3 rounded-xl bg-[#ff9d17] text-center font-black"><Users className="mx-auto mb-1"/>আপনি</div><div className="w-px h-6 bg-blue-300"/><div className="grid grid-cols-3 gap-3 w-full">{['TIER 1','TIER 2','TIER 3'].map((tier,i)=><div key={tier} className={`p-3 rounded-xl text-center font-bold ${i===0?'bg-[#ff3970]':i===1?'bg-[#20d56b]':'bg-[#d8c713]'}`}><UserPlus className="mx-auto mb-1"/>{tier}<p className="text-[10px] mt-1 text-white/80">কমিশন {10-i*2}%</p></div>)}</div>
                </div></div>
                <div className="overflow-x-auto"><table className="w-full border-collapse text-sm"><tbody>{commissionRows.map(([a,b])=><tr key={a}><th className="border border-blue-300 p-3 bg-[#1769a8] text-left">{a}</th><td className="border border-blue-300 p-3 text-center font-bold">{b}</td></tr>)}</tbody></table></div>
              </div>
            </div>
          </section>

          <section id="leaderboard" className="space-y-6"><SectionTitle>Referral Daily Leaderboard</SectionTitle>
            <div className="grid lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-[#40ff9a] bg-[#073b70]/90 p-6 flex items-end justify-center gap-3 min-h-72">{[2,1,3].map((rank)=><div key={rank} className={`w-1/3 text-center rounded-t-2xl p-3 ${rank===1?'h-52 bg-gradient-to-b from-[#ffd83b] to-[#d29300]':'h-40 bg-gradient-to-b from-[#50a8ff] to-[#2546ac]'}`}><Crown className="w-12 h-12 mx-auto"/><p className="mt-4 font-black">#{rank}</p><p className="text-xs mt-2">৳{rank===1?'৩০২৩.৭৫':'১৪২০.৭৫'}</p></div>)}</div>
              <div className="rounded-2xl border border-[#40ff9a] overflow-hidden"><table className="w-full h-full text-sm"><thead className="bg-[#1f71b3] text-[#5dff37]"><tr><th className="p-3">অবস্থান</th><th>ব্যবহারকারীর নাম</th><th>উপার্জন</th></tr></thead><tbody>{leaders.map(row=><tr key={row[0]} className="odd:bg-[#175d9d] even:bg-[#1e68aa] text-center">{row.map(cell=><td key={cell} className="p-3 border border-blue-300 font-semibold">{cell}</td>)}</tr>)}</tbody></table></div>
            </div>
          </section>

          <section className="rounded-2xl border-4 border-[#38a8ff] bg-[#073b70]/90 overflow-hidden"><SectionTitle>অর্জনের সারণী</SectionTitle><div className="p-5 overflow-x-auto"><table className="w-full text-center border-collapse"><thead className="bg-[#08e934] text-[#06457c]"><tr><th className="p-3">কার্যকরী ডিপোজিট ব্যবহারকারী</th><th>বোনাস</th></tr></thead><tbody>{milestones.map(row=><tr key={row[0]} className="bg-[#1b66a7]"><td className="border border-blue-200 p-3 font-bold">{row[0]}</td><td className="border border-blue-200 p-3 font-bold">{row[1]}</td></tr>)}</tbody></table>
              <div className="mt-6"><h3 className="text-xl font-bold mb-3">নিয়ম ও শর্তাবলী</h3><ul className="list-disc pl-5 text-blue-100 space-y-1"><li>মাসিক অর্জন বোনাস প্রতি মাসের ৩ তারিখে রিসেট হয়।</li><li>যোগ্য সক্রিয় রেফারেল সদস্যদের হিসাব স্বয়ংক্রিয়ভাবে আপডেট হয়।</li><li>অস্বাভাবিক কার্যক্রম শনাক্ত হলে পুরস্কার যাচাই করা হতে পারে।</li></ul></div>
            </div></section>

          <div className="text-center"><Link href="/" className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#ffe23c] text-[#073e76] font-black shadow-xl">এখনই আপনার বন্ধুদের রেফার করুন <ArrowRight className="w-5 h-5" /></Link></div>
        </div>
      </main>

      <footer className="bg-[#06375f] border-t border-white/10"><div className="max-w-[1140px] mx-auto px-5 py-10 grid sm:grid-cols-3 gap-8"><div><div className="font-black italic text-2xl">CX | CRICKEX</div><p className="mt-2 text-xs text-blue-200">© ২০২৬ Crickex সর্বস্বত্ব সংরক্ষিত</p></div><div className="grid grid-cols-2 gap-2 text-sm text-blue-100"><a>আমাদের সম্পর্কে</a><a>দায়িত্বশীল গেমিং</a><a>যোগাযোগ করুন</a><a>গোপনীয়তা নীতি</a></div><div className="flex sm:justify-end items-center gap-3"><ShieldCheck className="text-[#53ff21]"/><span className="text-sm">নিরাপদ ও বিশ্বস্ত প্ল্যাটফর্ম</span></div></div></footer>
    </div>
  );
}
