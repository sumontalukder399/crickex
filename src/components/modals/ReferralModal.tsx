import React, { useState } from 'react';
import { X, Copy, QrCode, Share2, Users, Gift, TrendingUp, CheckCircle2 } from 'lucide-react';
import { UserAccount } from '../../types';

interface ReferralModalProps {
  user: UserAccount;
  onClose: () => void;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({ user, onClose }) => {
  const [tab, setTab] = useState<'invite' | 'rules'>('invite');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const inviteLink = `https://playicc1.com/bd/bn/register?ref=${user.referralCode}`;

  const copyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <span className="font-bold text-lg">রেফার বোনাস</span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => setTab('invite')}
            className={`flex-1 py-3 text-sm font-bold text-center ${
              tab === 'invite' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            ইনভাইট
          </button>
          <button
            onClick={() => setTab('rules')}
            className={`flex-1 py-3 text-sm font-bold text-center ${
              tab === 'rules' ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]' : 'text-slate-500'
            }`}
          >
            নিয়মাবলী
          </button>
        </div>

        {tab === 'invite' ? (
          <div className="p-6 space-y-4 text-sm">
            {/* Promo Card matching video */}
            <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-blue-900 rounded-2xl p-4 text-white text-center space-y-2 shadow-md">
              <div className="text-xs text-blue-200 font-bold uppercase tracking-wider">
                আপনার বন্ধুদের রেফার করুন ও উপার্জন করুন
              </div>
              <div className="text-2xl font-black text-amber-300 font-['Outfit']">
                বন্ধুকে রেফার করুন
              </div>
              <p className="text-xs text-blue-100">
                প্রতিটি সফল রেফারে আপনি পাবেন ৳ ১,০০০ নগদ বোনাস এবং আজীবন কমিশন!
              </p>
            </div>

            {/* Referral Code Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>আপনার আমন্ত্রণ কোড</span>
                <span className="text-[10px] text-emerald-600 font-bold">সক্রিয়</span>
              </div>
              <div className="flex items-center justify-between bg-white border border-slate-300 rounded-lg px-3 py-2">
                <span className="font-mono text-base font-extrabold text-[#0c5ba6] tracking-wider">
                  {user.referralCode}
                </span>
                <button
                  onClick={copyCode}
                  className="px-3 py-1 bg-[#0c5ba6] hover:bg-[#084885] text-white text-xs font-bold rounded-md flex items-center gap-1 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedCode ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                </button>
              </div>
            </div>

            {/* Referral Link Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-bold text-slate-700">আমন্ত্রণ লিঙ্ক</div>
              <div className="flex items-center justify-between bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs">
                <span className="truncate text-slate-600 mr-2">{inviteLink}</span>
                <button
                  onClick={copyLink}
                  className="px-3 py-1 bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-bold rounded-md shrink-0 transition-colors"
                >
                  {copiedLink ? 'কপি হয়েছে' : 'শেয়ার করুন'}
                </button>
              </div>
            </div>

            {/* Referral Dashboard Stats */}
            <div className="space-y-1.5 pt-1">
              <div className="text-xs font-bold text-slate-700">তাত্পর্যপূর্ণ পরিসংখ্যান</div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                  <div className="text-xs text-slate-500">টোটাল রেফার</div>
                  <div className="text-lg font-black text-[#0c5ba6] font-mono">০</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  <div className="text-xs text-slate-500">টোটাল জয় করা বোনাস</div>
                  <div className="text-lg font-black text-emerald-600 font-mono">৳ ০.০০</div>
                </div>
              </div>
            </div>

            {/* Bottom Bookie Rebate info */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-700">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-amber-900">বুকির রিবেট কমিশন</div>
                <div className="text-amber-800/80">বন্ধুর প্রতিটি বাজির ওপর আজীবন ০.২% কমিশন পান</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-3 text-xs text-slate-700 leading-relaxed">
            <h4 className="font-bold text-sm text-slate-900">রেফারেল নিয়মাবলী:</h4>
            <p>১. আপনার আমন্ত্রিত বন্ধুকে অবশ্যই আপনার রেফারেল লিঙ্ক বা কোড দিয়ে সাইন-আপ করতে হবে।</p>
            <p>২. বন্ধু প্রথম ডিপোজিট সম্পন্ন করলে আপনি তাৎক্ষণিক ১,০০০ টাকা রেফারেল বোনাস পাবেন।</p>
            <p>৩. বোনাসের টাকা সরাসরি ক্রিকেট এক্সচেঞ্জ ও স্লট খেলায় ব্যবহার করা যাবে।</p>
            <p>৪. কোনো অনিয়ম বা একাধিক ফেক অ্যাকাউন্ট তৈরি করলে রেফারেল কমিশন বাতিল হবে।</p>
          </div>
        )}
      </div>
    </div>
  );
};
