import React, { useState } from 'react';
import { X, Bell, CheckCheck, Trash2, MailOpen, Mail } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import { NotificationItem } from '../../types';

interface InboxProps {
  onClose: () => void;
}

export const InboxModal: React.FC<InboxProps> = ({ onClose }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            <span className="font-bold text-lg">ইনবক্স</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={markAllRead}
              className="text-xs bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded text-white font-medium flex items-center gap-1"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>সব পড়া</span>
            </button>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications list */}
        <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar space-y-2.5">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3.5 rounded-xl border transition-colors ${
                n.isRead
                  ? 'bg-white border-slate-200 text-slate-700'
                  : 'bg-blue-50/70 border-blue-200 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {n.isRead ? (
                    <MailOpen className="w-4 h-4 text-slate-400" />
                  ) : (
                    <Mail className="w-4 h-4 text-[#0c5ba6]" />
                  )}
                  <span className="font-bold text-xs sm:text-sm">{n.title}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{n.time}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed pl-6">
                {n.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
