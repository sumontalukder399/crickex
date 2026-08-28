'use client';

import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { Bot, CalendarDays, ChevronsUp, Download, MessageCircle, Send, X } from 'lucide-react';
import { ModalType } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface FloatingWidgetsProps {
  onOpenModal: (modal: ModalType) => void;
}

interface ChatMessage {
  id: number;
  role: 'bot' | 'user';
  text: string;
}

const botReply = (message: string) => {
  const text = message.toLowerCase();
  if (text.includes('ডিপোজিট') || text.includes('deposit')) return 'ডিপোজিট করতে উপরের ডিপোজিট বাটন ব্যবহার করুন। বিকাশ, নগদ ও অন্যান্য পেমেন্ট পদ্ধতি সেখানে পাবেন।';
  if (text.includes('উত্তোলন') || text.includes('withdraw')) return 'উত্তোলনের জন্য অ্যাকাউন্ট মেনু থেকে ডিপোজিট ও উত্তোলন বিভাগ খুলুন।';
  if (text.includes('বোনাস') || text.includes('bonus')) return 'চলমান বোনাসগুলো প্রমোশন বিভাগে দেখা যাবে। অফারের শর্ত দেখে তারপর অংশ নিন।';
  if (text.includes('গেম') || text.includes('game')) return 'আপনার পছন্দের category নির্বাচন করুন। নিচের game tile অথবা মূল grid থেকে গেম খোলা যাবে।';
  if (text.includes('হ্যালো') || text.includes('hello') || text.includes('hi')) return 'হ্যালো! Crickex সহায়তা কেন্দ্রে স্বাগতম। কী জানতে চান?';
  return 'আপনার প্রশ্নটি পেয়েছি। ডিপোজিট, উত্তোলন, বোনাস বা গেম সম্পর্কে লিখলে আমি দ্রুত সাহায্য করতে পারব।';
};

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({ onOpenModal }) => {
  const { language } = useLanguage();
  const [chatOpen, setChatOpen] = useState(false);
  // Keep the quick-action bar collapsed on first visit. The orange chevron
  // remains visible and expands the full bar when the visitor taps it.
  const [widgetsVisible, setWidgetsVisible] = useState(false);
  const [downloadVisible, setDownloadVisible] = useState(true);
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'ready'>('idle');
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'bot', text: 'হ্যালো! আমি Crickex AI সহকারী। কীভাবে সাহায্য করতে পারি?' },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (event: FormEvent) => {
    event.preventDefault();
    const value = input.trim();
    if (!value || typing) return;
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: value }]);
    setInput('');
    setTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'bot', text: botReply(value) }]);
      setTyping(false);
    }, 650);
  };

  const startDownload = () => {
    setDownloadState('loading');
    window.setTimeout(() => setDownloadState('ready'), 1200);
  };

  const openLink = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

  const toggleWidgets = () => {
    setWidgetsVisible((visible) => {
      if (visible) setChatOpen(false);
      return !visible;
    });
  };

  return (
    <>
      <nav className="fixed right-2 sm:right-4 top-[60%] sm:top-[58%] -translate-y-1/2 z-50 flex flex-col items-center gap-2" aria-label="দ্রুত যোগাযোগ">
        <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${widgetsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`} aria-hidden={!widgetsVisible}>
          <button type="button" onClick={() => window.location.assign('/spin')} className="floating-action bg-[conic-gradient(#ef4444_0_12.5%,#facc15_0_25%,#22c55e_0_37.5%,#38bdf8_0_50%,#ef4444_0_62.5%,#facc15_0_75%,#22c55e_0_87.5%,#38bdf8_0)] hover:rotate-45 transition-transform duration-300" aria-label="লাকি স্পিন" title="লাকি স্পিন" />
          <button type="button" onClick={() => openLink('https://wa.me/')} className="floating-action bg-[#00cf69]" aria-label="WhatsApp" title="WhatsApp"><MessageCircle className="w-6 h-6" /></button>
          <button type="button" onClick={() => openLink('https://facebook.com/')} className="floating-action bg-[#1877f2] font-black text-2xl" aria-label="Facebook" title="Facebook">f</button>
          <button type="button" onClick={() => openLink('https://t.me/')} className="floating-action bg-[#229ed9]" aria-label="Telegram" title="Telegram"><Send className="w-6 h-6 -translate-x-0.5 translate-y-0.5" /></button>
          <button type="button" onClick={() => setChatOpen((value) => !value)} className={`floating-action ${chatOpen ? 'bg-[#063f72]' : 'bg-[#148bd1]'}`} aria-label="AI সহকারী" title="AI সহকারী"><Bot className="w-7 h-7" /><span className="absolute -bottom-1 px-1 bg-white text-[#075d9d] text-[8px] font-black rounded">AI</span></button>
          <button type="button" onClick={() => onOpenModal('daily-streak')} className="floating-action bg-[#ff8b1a]" aria-label="দৈনিক চেক-ইন" title="দৈনিক চেক-ইন"><CalendarDays className="w-6 h-6" /></button>
        </div>
        <button type="button" onClick={toggleWidgets} aria-expanded={widgetsVisible} className="floating-action !w-10 !h-10 bg-[#ff4b13]" aria-label={widgetsVisible ? 'দ্রুত বাটনগুলো লুকান' : 'দ্রুত বাটনগুলো দেখান'} title={widgetsVisible ? 'লুকান' : 'দেখান'}><ChevronsUp className={`w-5 h-5 transition-transform duration-300 ${widgetsVisible ? '' : 'rotate-180'}`} /></button>
      </nav>

      {chatOpen && (
        <section className="fixed z-[60] right-14 sm:right-20 top-[116px] sm:top-auto sm:bottom-24 w-[calc(100vw-4.5rem)] max-w-[360px] h-[470px] max-h-[70vh] bg-white border border-slate-200 shadow-2xl flex flex-col rounded-[6px] overflow-hidden" aria-label="Crickex AI chat">
          <header className="h-14 px-4 bg-[#0868b8] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2"><Bot className="w-6 h-6" /><div><h2 className="text-sm font-bold">Crickex AI সহকারী</h2><p className="text-[10px] text-blue-100">অনলাইন • বাংলা সহায়তা</p></div></div>
            <button type="button" onClick={() => setChatOpen(false)} className="w-8 h-8 flex items-center justify-center hover:bg-white/10" aria-label="চ্যাট বন্ধ করুন"><X className="w-5 h-5" /></button>
          </header>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-[#f3f6f8]" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[84%] px-3 py-2 text-xs leading-relaxed rounded-[6px] ${message.role === 'user' ? 'bg-[#0868b8] text-white' : 'bg-white text-slate-700 border border-slate-200'}`}>{message.text}</p>
              </div>
            ))}
            {typing && <p className="inline-block bg-white border border-slate-200 px-3 py-2 text-xs text-slate-500 rounded-[6px]">লিখছে...</p>}
            <div ref={endRef} />
          </div>
          <form onSubmit={sendMessage} className="h-14 p-2 bg-white border-t border-slate-200 flex gap-2 shrink-0">
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="আপনার প্রশ্ন লিখুন..." className="flex-1 min-w-0 px-3 border border-slate-300 rounded-[4px] text-xs outline-none focus:border-[#0868b8]" />
            <button type="submit" disabled={!input.trim() || typing} className="w-10 bg-[#0868b8] disabled:bg-slate-300 text-white flex items-center justify-center rounded-[4px]" aria-label="মেসেজ পাঠান"><Send className="w-4 h-4" /></button>
          </form>
        </section>
      )}

      {downloadVisible && (
        <aside className="fixed z-40 top-14 sm:top-auto sm:bottom-0 left-0 right-0 bg-[#075da5] text-white shadow-2xl border-y border-blue-300/30">
          <div className="h-12 px-3 sm:px-5 flex items-center justify-between gap-3 max-w-[1920px] mx-auto">
            <div className="flex items-center gap-2 min-w-0"><span className="w-8 h-8 bg-white text-[#0868b8] font-black italic flex items-center justify-center rounded-[4px] shrink-0">CX</span><p className="hidden sm:block text-sm font-bold truncate">Crickex অ্যাপ ডাউনলোড করুন</p></div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button type="button" onClick={startDownload} disabled={downloadState === 'loading'} className="h-8 px-3 sm:px-5 bg-[#25c95a] hover:bg-[#1db34d] disabled:bg-slate-400 text-xs font-bold flex items-center gap-1.5 rounded-[4px]">
                <Download className="w-4 h-4" />
                <span>{downloadState === 'idle'
                  ? (language === 'en' ? 'Download' : 'ডাউনলোড')
                  : downloadState === 'loading'
                    ? (language === 'en' ? 'Preparing...' : 'প্রস্তুত হচ্ছে...')
                    : (language === 'en' ? 'Download Ready' : 'ডাউনলোড প্রস্তুত')}</span>
              </button>
              <button type="button" onClick={() => setDownloadVisible(false)} className="w-8 h-8 flex items-center justify-center hover:bg-white/10" aria-label="ডাউনলোড বার বন্ধ করুন" title="বন্ধ করুন"><X className="w-5 h-5" /></button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
