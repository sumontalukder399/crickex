import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, CircleX, Eye, EyeOff, X } from 'lucide-react';
import { ModalType } from '../../types';

interface RegisterModalProps { onClose: () => void; onOpenModal: (modal: ModalType) => void; onRegisterSuccess: (user: { username: string; currency: string; phone: string }) => void; }
const promos = [{title:'০.১৫% প্রতিদিন',sub:'আনলিমিটেড রিবেট',position:'left'},{title:'১০০% বোনাস',sub:'নতুন সদস্য অফার',position:'center'},{title:'৫০ ফ্রি স্পিন',sub:'এখনই নিবন্ধন করুন',position:'right'}];
const countries = [
  { code: 'BD', name: 'Bangladesh', currency: 'BDT', dialCode: '+880', flag: '🇧🇩' },
  { code: 'PK', name: 'Pakistan', currency: 'PKR', dialCode: '+92', flag: '🇵🇰' },
  { code: 'IN', name: 'India', currency: 'INR', dialCode: '+91', flag: '🇮🇳' },
];

export const RegisterModal: React.FC<RegisterModalProps> = ({ onClose, onOpenModal, onRegisterSuccess }) => {
  const [activePromo,setActivePromo]=useState(0), [currency,setCurrency]=useState('BDT'), [currencyOpen,setCurrencyOpen]=useState(false);
  const [username,setUsername]=useState('hridoymd112233'), [password,setPassword]=useState('StrongPass123!'), [showPassword,setShowPassword]=useState(false), [phone,setPhone]=useState(''), [error,setError]=useState('');
  const selectedCountry = countries.find(country => country.currency === currency) ?? countries[0];
  useEffect(()=>{const timer=window.setInterval(()=>setActivePromo(v=>(v+1)%promos.length),3000);return()=>window.clearInterval(timer)},[]);
  const submit=(event:React.FormEvent)=>{event.preventDefault();if(!username.trim())return setError('ব্যবহারকারীর নাম লিখুন।');if(password.length<6)return setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');if(!phone)return setError('ফোন নম্বর লিখুন।');onRegisterSuccess({username,currency,phone:`${selectedCountry.dialCode}${phone}`});onClose()};

  return <div className="fixed inset-0 z-[70] bg-slate-900/35 backdrop-blur-[5px] flex items-center justify-center p-3 overflow-y-auto custom-scrollbar">
    <section className="w-full max-w-[338px] max-h-[calc(100vh-24px)] bg-white rounded-[8px] overflow-hidden shadow-2xl text-slate-800 flex flex-col">
      <header className="h-11 shrink-0 bg-[#0768b7] text-white flex items-center justify-center relative"><h2 className="text-lg font-semibold">সাইন আপ</h2><button type="button" onClick={onClose} className="absolute right-2 w-9 h-9 grid place-items-center hover:bg-white/10"><X className="w-5 h-5"/></button></header>
      <div className="overflow-y-auto custom-scrollbar"><div className="pt-4 text-center font-['Outfit',sans-serif] italic font-black text-[25px] text-[#0864ad]">CRICKE<span className="text-[#ef3340]">X</span></div>
        <div className="mt-4 overflow-hidden"><div className="flex items-center justify-center gap-2 h-[94px]">{[-1,0,1].map(offset=>{const index=(activePromo+offset+promos.length)%promos.length,promo=promos[index];return <button type="button" key={`${index}-${offset}`} onClick={()=>setActivePromo(index)} className={`${offset===0?'w-[220px] opacity-100':'w-[68px] opacity-90'} h-[92px] shrink-0 rounded-[4px] overflow-hidden relative border border-[#0b6db4] transition-all duration-500 bg-[#073b72] text-white`}><img src="/assets/crickex-bonus-hero.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-55" style={{objectPosition:promo.position}}/><span className="absolute inset-0 bg-gradient-to-r from-[#06396d]/80 to-transparent"/><span className="relative h-full flex flex-col items-center justify-center font-black"><b className="text-xl text-[#72ef29]">{promo.title}</b><small>{promo.sub}</small></span></button>})}</div><div className="mt-3 flex justify-center gap-1.5">{promos.map((_,i)=><button type="button" key={i} onClick={()=>setActivePromo(i)} className={`h-[2px] w-5 ${i===activePromo?'bg-[#0871bd]':'bg-[#9ec7df]'}`}/>)}</div></div>
        <form onSubmit={submit} className="px-[18px] py-5 space-y-3 text-[13px]">
          {error&&<p className="bg-red-50 border border-red-200 p-2 text-red-600 text-xs">{error}</p>}
          <label className="block relative"><span className="block mb-2">মুদ্রা বেছে নিন</span><button type="button" onClick={()=>setCurrencyOpen(!currencyOpen)} className="w-full h-11 px-3 bg-[#f1f1f1] border border-[#d7d7d7] rounded-[4px] flex items-center justify-between"><span className="flex items-center gap-2"><span className="text-lg leading-none">{selectedCountry.flag}</span><b>{selectedCountry.code}</b><span>{selectedCountry.name}</span></span><ChevronDown className="w-3 h-3"/></button>{currencyOpen&&<div className="absolute top-full z-20 w-full overflow-hidden bg-white border shadow-lg">{countries.map(country=><button type="button" key={country.code} onClick={()=>{setCurrency(country.currency);setCurrencyOpen(false)}} className="w-full px-3 py-2.5 text-left hover:bg-blue-50 flex items-center gap-2"><span className="text-lg">{country.flag}</span><b>{country.code}</b><span>{country.name}</span></button>)}</div>}</label>
          <label className="block"><span className="block mb-2">ব্যবহারকারীর নাম</span><div className="relative"><input value={username} onChange={e=>setUsername(e.target.value)} className="w-full h-11 px-3 pr-9 bg-[#f6f6f6] border border-[#d4deea] rounded-[4px] outline-none focus:border-[#1883cf]"/><button type="button" onClick={()=>setUsername('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><CircleX className="w-3.5 h-3.5"/></button></div></label>
          <label className="block"><span className="block mb-2">পাসওয়ার্ড</span><div className="relative"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full h-11 px-3 pr-16 bg-[#f6f6f6] border border-[#d4deea] rounded-[4px] outline-none focus:border-[#1883cf]"/><button type="button" onClick={()=>setPassword('')} className="absolute right-9 top-1/2 -translate-y-1/2 text-slate-400"><CircleX className="w-3.5 h-3.5"/></button><button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPassword?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}</button></div></label>
          <div className="space-y-1 text-[12px] text-[#58af55]">{['৬–২০ অক্ষরের মধ্যে।','অন্তত একটি বড় হাতের বর্ণমালা।','কমপক্ষে একটি সংখ্যা বা বিশেষ অক্ষর।'].map(rule=><p key={rule} className="flex gap-1.5"><CheckCircle2 className="w-4 h-4 shrink-0 fill-[#67bd63] text-white"/>{rule}</p>)}</div>
          <label className="block"><span className="block mb-2">ফোন নম্বর</span><div className="flex h-11 bg-[#f1f1f1] border border-[#d7d7d7] rounded-[4px] overflow-hidden"><span className="w-[92px] border-r flex items-center justify-center gap-1">{selectedCountry.flag} {selectedCountry.dialCode}</span><input value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="আপনার ফোন নম্বর লিখুন" className="flex-1 min-w-0 px-3 bg-transparent outline-none"/></div></label>
          <button type="submit" className="w-full h-10 bg-[#55bd22] hover:bg-[#48aa18] text-white font-semibold">সাবমিট</button>
          <p className="text-center text-slate-400">ইতোমধ্যে একজন সদস্য? <button type="button" onClick={()=>{onClose();onOpenModal('login')}} className="text-[#0870bd] font-semibold">প্রবেশ করুন</button></p>
          <p className="text-[11px] text-slate-400 text-center leading-tight">নিবন্ধন করার অর্থ হল আপনার বয়স ১৮ বছরের বেশি এবং আপনি আমাদের <button type="button" className="text-[#0870bd] font-semibold">শর্তাবলী</button> মেনে নিয়েছেন।</p>
        </form>
      </div>
    </section>
  </div>;
};
