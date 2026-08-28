'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, Coins, Gift, History, RotateCw, Trophy, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../i18n/LanguageContext';

const rewards = [
  { label: '৳১৫,০০০', value: 15000, color: '#0f827f' },
  { label: '৳৭,৫০০', value: 7500, color: '#ffd900' },
  { label: '৳১০৫', value: 105, color: '#35cbb2' },
  { label: '৳৫৫', value: 55, color: '#ffd900' },
  { label: '৳১৩', value: 13, color: '#35cbb2' },
  { label: '২ স্পিন', value: 0, color: '#ffd900' },
  { label: '৯০০০ পয়েন্ট', value: 0, color: '#35cbb2' },
  { label: '৩৬০০ পয়েন্ট', value: 0, color: '#ffd900' },
];

const winners = [
  ['r5671***', '৩৬০০ পয়েন্ট'], ['amanu***', '৯০০০ পয়েন্ট'], ['013311***', '৩৬০০ পয়েন্ট'],
  ['rubelm***', '৯০০০ পয়েন্ট'], ['mizanu***', '৩৬০০ পয়েন্ট'], ['gaeijk***', '৳১০৫'],
];

export default function SpinPage() {
  const { language, toggleLanguage } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [tickets, setTickets] = useState(3);
  const [result, setResult] = useState<string | null>(null);
  const [myWins, setMyWins] = useState<string[]>([]);
  const [tab, setTab] = useState<'winners' | 'mine'>('winners');

  useEffect(() => { const timer = window.setTimeout(() => setLoading(false), 900); return () => window.clearTimeout(timer); }, []);
  const wheel = useMemo(() => `conic-gradient(${rewards.map((reward, index) => `${reward.color} ${index * 45}deg ${(index + 1) * 45}deg`).join(',')})`, []);

  const spin = () => {
    if (spinning || tickets < 1) return;
    setSpinning(true); setResult(null); setTickets(value => value - 1);
    const winner = Math.floor(Math.random() * rewards.length);
    const finalRotation = rotation + 1800 + (360 - (winner * 45 + 22.5));
    setRotation(finalRotation);
    window.setTimeout(() => {
      const prize = rewards[winner].label;
      setResult(prize); setMyWins(value => [prize, ...value]); setSpinning(false);
      confetti({ particleCount: 150, spread: 100, origin: { y: .55 }, colors: ['#ffd600', '#37e5b9', '#ffffff'] });
    }, 4300);
  };

  if (loading) return <div className="fixed inset-0 bg-black text-white grid place-items-center"><div className="text-center"><div className="font-black italic text-4xl">CRICKE<span className="text-red-500">X</span></div><div className="mt-7 tracking-[.4em] text-slate-400">LOADING</div><div className="mt-3 w-40 h-3 rounded-full bg-slate-800 overflow-hidden"><div className="h-full bg-yellow-400 animate-[spinload_.9s_ease-out_forwards]" /></div><div className="mt-2 text-sm">100%</div><style>{`@keyframes spinload{from{width:0}to{width:100%}}`}</style></div></div>;

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_78%_20%,#6d3c00_0,transparent_24%),radial-gradient(circle_at_50%_52%,#063f43_0,#020e10_34%,#000_68%)] text-white px-3 py-4 sm:p-7 font-['Hind_Siliguri',sans-serif]">
      <header className="relative max-w-[1320px] mx-auto text-center">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-yellow-400 to-orange-600 drop-shadow-[0_5px_8px_rgba(255,170,0,.4)]">SPIN &amp; WIN</h1>
        <div className="absolute right-0 top-0 flex gap-2"><button onClick={toggleLanguage} className="w-10 h-10 rounded-full border border-yellow-300 bg-slate-900" title="Change language">{language === 'bn' ? '🇧🇩' : '🇬🇧'}</button><button onClick={() => window.location.assign('/')} className="w-10 h-10 rounded-full bg-red-600 border-2 border-white/70 grid place-items-center shadow-lg"><X /></button></div>
      </header>

      <section className="max-w-[1320px] mx-auto mt-6 grid lg:grid-cols-[250px_1fr_310px] gap-5 items-center">
        <aside className="order-2 lg:order-1 space-y-3">
          <div className="flex items-center gap-3 mb-4"><CalendarDays className="text-yellow-300"/><span className="flex-1 rounded-full border-4 border-yellow-300 bg-red-800 text-yellow-300 text-center py-2 font-black">{tickets} Tickets</span></div>
          {rewards.map((reward, index) => <div key={reward.label} className={`h-14 rounded-full border-2 flex items-center gap-3 px-4 font-black text-lg ${index < 3 ? 'bg-gradient-to-r from-white to-yellow-300 text-amber-900 border-white' : 'bg-slate-900/90 text-yellow-300 border-yellow-400'}`}><span className="w-9 h-9 rounded-full bg-yellow-400 text-amber-800 grid place-items-center">{index === 5 ? <Gift className="w-5"/> : index > 5 ? <Trophy className="w-5"/> : <Coins className="w-5"/>}</span>{reward.label}</div>)}
        </aside>

        <div className="order-1 lg:order-2 flex flex-col items-center">
          <div className="relative w-[min(82vw,520px)] aspect-square rounded-full p-5 bg-gradient-to-br from-yellow-200 via-amber-500 to-yellow-800 shadow-[0_0_42px_rgba(255,191,0,.55)] border-[6px] border-yellow-300">
            <div className="absolute z-20 left-1/2 -translate-x-1/2 -top-5 w-0 h-0 border-l-[25px] border-r-[25px] border-t-[55px] border-l-transparent border-r-transparent border-t-orange-500 drop-shadow-lg" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-yellow-100 transition-transform duration-[4200ms] ease-[cubic-bezier(.12,.75,.15,1)]" style={{ background: wheel, transform: `rotate(${rotation}deg)` }}>
              {rewards.map((reward,index)=><span key={reward.label} className="absolute left-1/2 top-1/2 w-[45%] origin-left text-center font-black text-sm sm:text-lg text-white [text-shadow:1px_2px_2px_#7c2d12]" style={{transform:`rotate(${index*45+22.5}deg) translateX(13%)`}}>{reward.label}</span>)}
            </div>
            <button onClick={spin} disabled={spinning || tickets < 1} className="absolute z-30 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-[7px] border-slate-300 bg-gradient-to-br from-white via-slate-500 to-slate-900 font-black text-xl sm:text-2xl shadow-xl disabled:opacity-70">{spinning ? <RotateCw className="mx-auto animate-spin"/> : 'SPIN'}</button>
          </div>
          <div className="h-16 mt-4 text-center">{result && <div className="rounded-xl border border-yellow-300 bg-yellow-400/15 px-7 py-3 text-xl font-black text-yellow-300 animate-bounce"><Check className="inline w-5 mr-2"/>আপনি জিতেছেন: {result}</div>}{!result && tickets < 1 && <p className="text-red-300 font-bold">আপনার স্পিন টিকিট শেষ হয়েছে</p>}</div>
        </div>

        <aside className="order-3 rounded-3xl border border-yellow-300 bg-[#202020]/95 overflow-hidden min-h-[470px] shadow-2xl">
          <div className="bg-gradient-to-b from-yellow-300 to-red-700 text-center py-5"><Trophy className="mx-auto w-12 h-12"/><div className="font-black text-2xl">WINNERS</div></div>
          <div className="m-4 grid grid-cols-2 rounded-full bg-slate-700 overflow-hidden text-sm"><button onClick={()=>setTab('winners')} className={`py-3 ${tab==='winners'?'bg-yellow-300 text-slate-900 font-bold':''}`}>বিজয়ীদের তালিকা</button><button onClick={()=>setTab('mine')} className={`py-3 ${tab==='mine'?'bg-yellow-300 text-slate-900 font-bold':''}`}>আমার জয়</button></div>
          <div className="px-5 space-y-4 text-sm">{(tab==='winners' ? winners : myWins.map((win,i)=>[`Spin ${i+1}`,win])).map((row,index)=><div key={`${row[0]}-${index}`} className="grid grid-cols-[90px_1fr_auto] gap-2"><span className="text-slate-300">2026-08-23</span><span>{row[0]}</span><b className="text-yellow-300">{row[1]}</b></div>)}{tab==='mine' && myWins.length===0 && <div className="text-center text-slate-400 py-12"><History className="mx-auto mb-2"/>এখনও কোনো পুরস্কার নেই</div>}</div>
        </aside>
      </section>
    </main>
  );
}
