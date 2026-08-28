import React, { useState } from 'react';
import { X, Lock, CheckCircle2, Eye, EyeOff } from 'lucide-react';

interface ChangePasswordProps {
  onClose: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordProps> = ({ onClose }) => {
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            <span className="font-bold text-lg">পাসওয়ার্ড পরিবর্তন করুন</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="font-bold text-base text-slate-800">পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!</h4>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">বর্তমান পাসওয়ার্ড</label>
              <input
                id="old-password"
                type="password"
                value={oldPass}
                onChange={(e) => setOldPass(e.target.value)}
                placeholder="বর্তমান পাসওয়ার্ড লিখুন"
                required
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">নতুন পাসওয়ার্ড</label>
              <input
                id="new-password"
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="নতুন পাসওয়ার্ড লিখুন"
                required
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">নতুন পাসওয়ার্ড নিশ্চিত করুন</label>
              <input
                id="confirm-password"
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="পুনরায় নতুন পাসওয়ার্ড দিন"
                required
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#0c5ba6] hover:bg-[#084885] text-white font-extrabold rounded-xl shadow-md text-sm transition-all"
            >
              নিশ্চিত করুন
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
