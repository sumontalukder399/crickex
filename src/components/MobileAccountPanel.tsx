'use client';

import React from 'react';
import { Award, Bot, CalendarCheck, FileText, Gift, History, KeyRound, LogOut, Mail, MessageCircle, RefreshCw, Send, Trophy, User, UserRound, WalletCards, X } from 'lucide-react';
import { ModalType, UserAccount } from '../types';

interface Props { user: UserAccount; onClose: () => void; onOpenModal: (modal: ModalType) => void; onLogout: () => void; }
type Action = { label: string; icon: React.ElementType; modal?: ModalType; badge?: string };

const Group = ({ title, color, actions, onAction }: { title: string; color: string; actions: Action[]; onAction: (item: Action) => void }) => (
  <section className="bg-white rounded-[4px] shadow-md overflow-hidden">
    <h2 className="h-12 px-4 border-b border-slate-200 flex items-center gap-2 text-xl text-slate-700"><span className="w-1 h-8 rounded-full bg-[#0870bd]" />{title}</h2>
    <div className={`grid ${actions.length === 4 ? 'grid-cols-4' : actions.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {actions.map((item) => { const Icon=item.icon; return <button type="button" key={item.label} onClick={()=>onAction(item)} className="relative min-h-[112px] border-r border-slate-200 last:border-r-0 flex flex-col items-center justify-end bg-white">
        <span className={`mb-3 w-11 h-11 rounded-full grid place-items-center text-white shadow-[7px_7px_0_rgba(0,0,0,.12)] ${color}`}><Icon className="w-6 h-6" /></span>
        {item.badge&&<span className="absolute top-2 right-3 w-7 h-7 rounded-full bg-red-500 text-white grid place-items-center font-bold">{item.badge}</span>}
        <span className="w-full min-h-12 px-1 bg-[#f5f5f5] text-[#064c88] text-base leading-5 flex items-center justify-center border-t border-slate-100">{item.label}</span>
      </button> })}
    </div>
  </section>
);

export const MobileAccountPanel: React.FC<Props> = ({ user, onClose, onOpenModal, onLogout }) => {
  const act=(item:Action)=>{ if(item.modal){ onClose(); onOpenModal(item.modal); } };
  return <div className="fixed inset-0 z-[80] lg:hidden bg-[#f3f3f3] overflow-y-auto custom-scrollbar pb-5 text-slate-800">
    <div className="h-16 bg-[#0868b8]" />
    <header className="relative px-5 py-7 flex items-center gap-5 bg-[#f6f6f6]">
      <div className="w-24 h-24 rounded-full bg-gradient-to-b from-white to-slate-200 grid place-items-center overflow-hidden"><UserRound className="w-20 h-20 text-[#aba78d] translate-y-3" /></div>
      <div className="text-lg"><p>ID <span className="ml-3 text-[#2383d5]">{user.username}</span></p><p>ভিআইপি পয়েন্টস (VP) <span className="ml-3 text-[#2383d5]">{user.vipLevel}</span></p></div>
      <button type="button" onClick={onClose} className="absolute top-4 right-4"><X className="w-9 h-9" /></button>
    </header>
    <main className="px-3 space-y-3">
      <section className="bg-white rounded shadow-md p-5 grid grid-cols-2 gap-5 text-[#0670c2] text-lg"><div><p className="flex items-center gap-2">মেইন ওয়ালেট <RefreshCw className="w-5" /></p><b className="mt-4 block text-2xl font-normal text-orange-500">৳ {user.balance.toFixed(0)}</b></div><div><p className="flex items-center gap-2">বোনাস ওয়ালেট <RefreshCw className="w-5" /></p><b className="mt-4 block text-2xl font-normal text-orange-500">৳ ০</b></div></section>
      <Group title="তহবিল" color="bg-gradient-to-br from-pink-200 to-pink-600" onAction={act} actions={[{label:'ডিপোজিট',icon:WalletCards,modal:'deposit'},{label:'উইথড্র',icon:WalletCards,modal:'withdraw'},{label:'বোনাস ওয়ালেট',icon:Gift,modal:'realtime-bonus'},{label:'ফ্রি স্পিন',icon:RefreshCw,modal:'free-spin'}]} />
      <Group title="আমার প্রচার" color="bg-gradient-to-br from-pink-200 to-pink-600" onAction={act} actions={[{label:'রিয়েল-টাইম বোনাস',icon:Gift,modal:'realtime-bonus'},{label:'রেফার বোনাস',icon:UserRound,modal:'referral'},{label:'বিজয়ীদের তালিকা',icon:Trophy,modal:'leaderboard'},{label:'দৈনিক স্ট্রিক চ্যালেঞ্জ',icon:CalendarCheck,modal:'daily-streak',badge:'!'}]} />
      <Group title="হিস্ট্রি" color="bg-gradient-to-br from-blue-200 to-blue-600" onAction={act} actions={[{label:'বাজি রেকর্ডস',icon:History,modal:'bet-records'},{label:'টার্নওভার',icon:Award,modal:'turnover'},{label:'লেনদেনের রেকর্ড',icon:FileText,modal:'transactions'}]} />
      <Group title="প্রোফাইল" color="bg-gradient-to-br from-green-200 to-green-600" onAction={act} actions={[{label:'ব্যক্তিগত তথ্য',icon:User,modal:'personal-info'},{label:'পাসওয়ার্ড পরিবর্তন করুন',icon:KeyRound,modal:'change-password'},{label:'ইনবক্স',icon:Mail,modal:'inbox',badge:'5'}]} />
      <Group title="যোগাযোগ করুন" color="bg-gradient-to-br from-violet-200 to-violet-600" onAction={act} actions={[{label:'লাইভ চ্যাট',icon:MessageCircle,modal:'inbox'},{label:'টেলিগ্রাম চ্যানেল',icon:Send},{label:'টেলিগ্রাম সাপোর্ট',icon:Send},{label:'ফেসবুক',icon:MessageCircle},{label:'ইমেল',icon:Mail}]} />
      <button type="button" onClick={()=>{onLogout();onClose()}} className="w-full h-16 bg-white rounded flex items-center justify-center gap-2 text-[#075b9d] text-xl"><LogOut className="w-7 h-7"/> লগ আউট</button>
    </main>
  </div>;
};
