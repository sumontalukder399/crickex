import React, { useState } from 'react';
import { CircleX, Eye, EyeOff, X } from 'lucide-react';
import { ModalType } from '../../types';

interface LoginModalProps { onClose: () => void; onOpenModal: (modal: ModalType) => void; onLoginSuccess: (username: string) => void; }

export const LoginModal: React.FC<LoginModalProps> = ({ onClose, onOpenModal, onLoginSuccess }) => {
  const [username, setUsername] = useState('hridoymd112233');
  const [password, setPassword] = useState('StrongPass123!');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const submit = (event: React.FormEvent) => { event.preventDefault(); if (!username.trim() || !password) return setError('ব্যবহারকারীর নাম ও পাসওয়ার্ড লিখুন।'); onLoginSuccess(username); onClose(); };

  return <div className="fixed inset-0 z-[70] bg-slate-900/35 backdrop-blur-[5px] flex items-center justify-center p-3">
    <section className="w-full max-w-[338px] min-h-[630px] bg-white rounded-[8px] overflow-hidden shadow-2xl text-slate-800">
      <header className="h-11 bg-[#0768b7] text-white flex items-center justify-center relative"><h2 className="text-lg font-semibold">লগ ইন</h2><button type="button" onClick={onClose} className="absolute right-2 w-9 h-9 grid place-items-center hover:bg-white/10" aria-label="বন্ধ করুন"><X className="w-5 h-5" /></button></header>
      <div className="px-[18px] pt-6"><div className="text-center font-['Outfit',sans-serif] italic font-black text-[25px] text-[#0864ad] tracking-tight">CRICKE<span className="text-[#ef3340]">X</span></div>
        <form onSubmit={submit} className="mt-9 space-y-3.5 text-[13px]">
          {error && <p className="bg-red-50 border border-red-200 p-2 text-red-600 text-xs">{error}</p>}
          <label className="block"><span className="block mb-2">ব্যবহারকারীর নাম</span><div className="relative"><input value={username} onChange={e=>setUsername(e.target.value)} className="w-full h-11 px-3 pr-9 bg-[#f6f6f6] border border-[#d4deea] rounded-[4px] outline-none focus:border-[#1883cf]"/><button type="button" onClick={()=>setUsername('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><CircleX className="w-3.5 h-3.5"/></button></div></label>
          <label className="block"><span className="block mb-2">পাসওয়ার্ড</span><div className="relative"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full h-11 px-3 pr-16 bg-[#f6f6f6] border border-[#d4deea] rounded-[4px] outline-none focus:border-[#1883cf]"/><button type="button" onClick={()=>setPassword('')} className="absolute right-9 top-1/2 -translate-y-1/2 text-slate-400"><CircleX className="w-3.5 h-3.5"/></button><button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPassword?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}</button></div></label>
          <div className="text-right"><button type="button" onClick={()=>onOpenModal('change-password')} className="text-[#0870bd] leading-tight">পাসওয়ার্ড ভুলে গেছেন?</button></div>
          <button type="submit" className="w-full h-11 bg-gradient-to-r from-[#75d649] to-[#4dbd1c] hover:brightness-95 text-white text-base font-semibold rounded-[2px]">লগ ইন</button>
          <p className="pt-1 text-center text-slate-400">একাউন্ট নেই? <button type="button" onClick={()=>{onClose();onOpenModal('register')}} className="text-[#0870bd] font-semibold">নিবন্ধন করুন</button></p>
        </form>
      </div>
    </section>
  </div>;
};
