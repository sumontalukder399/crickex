import React from 'react';
import { X, User, ShieldCheck, Mail, Phone, Calendar, Crown, CheckCircle2, ChevronRight } from 'lucide-react';
import { UserAccount } from '../../types';

interface PersonalInfoProps {
  user: UserAccount;
  onClose: () => void;
}

export const PersonalInfoModal: React.FC<PersonalInfoProps> = ({ user, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <span className="font-bold text-lg">ব্যক্তিগত তথ্য</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-6 space-y-4 text-xs sm:text-sm">
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-4 text-white flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center font-black text-2xl shadow-lg shrink-0">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-extrabold text-base text-white">{user.username}</div>
              <div className="text-xs text-blue-200 mt-0.5">আইডি: {user.userId}</div>
              <div className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded mt-1">
                <Crown className="w-3 h-3" />
                <span>{user.vipName} (লেভেল {user.vipLevel})</span>
              </div>
            </div>
          </div>

          {/* Details list matching video */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden">
            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                <Phone className="w-4 h-4 text-[#0c5ba6]" />
                <span>ফোন নম্বর</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-slate-800 font-bold">{user.phone}</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> ভেরিফাইড
                </span>
              </div>
            </div>

            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                <Mail className="w-4 h-4 text-[#0c5ba6]" />
                <span>ইমেইল ঠিকানা</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-800 font-medium">{user.email}</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> ভেরিফাইড
                </span>
              </div>
            </div>

            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                <Calendar className="w-4 h-4 text-[#0c5ba6]" />
                <span>রেজিস্ট্রেশন তারিখ</span>
              </div>
              <span className="font-mono text-slate-700">{user.registeredDate}</span>
            </div>

            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>অ্যাকাউন্ট স্ট্যাটাস</span>
              </div>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                সক্রিয় ও সুরক্ষিত
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
