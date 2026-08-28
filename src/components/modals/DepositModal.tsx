import React, { useState } from 'react';
import { 
  X, 
  Wallet, 
  RotateCw, 
  Copy, 
  CheckCircle2, 
  AlertCircle, 
  Gift, 
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserAccount } from '../../types';

interface DepositModalProps {
  initialTab?: 'deposit' | 'withdraw';
  user: UserAccount;
  onClose: () => void;
  onDepositSuccess: (amount: number) => void;
  onWithdrawSuccess: (amount: number) => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({
  initialTab = 'deposit',
  user,
  onClose,
  onDepositSuccess,
  onWithdrawSuccess,
}) => {
  const [tab, setTab] = useState<'deposit' | 'withdraw'>(initialTab);
  const [selectedMethod, setSelectedMethod] = useState('bkash');
  const [amount, setAmount] = useState<number>(1000);
  const [phone, setPhone] = useState('017XXXXXXXX');
  const [trxId, setTrxId] = useState('');
  const [promoCode, setPromoCode] = useState('CPL200');
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');

  const paymentMethods = [
    { id: 'bkash', name: 'বিকাশ', color: 'bg-pink-600', agentNumber: '01928-449102 (Cash Out)' },
    { id: 'nagad', name: 'নগদ', color: 'bg-orange-600', agentNumber: '01833-918273 (Cash Out)' },
    { id: 'rocket', name: 'রকেট', color: 'bg-purple-600', agentNumber: '01711-2948192 (Payment)' },
    { id: 'upay', name: 'উপায়', color: 'bg-blue-600', agentNumber: '01622-839102 (Cash Out)' },
    { id: 'usdt', name: 'USDT (TRC20)', color: 'bg-emerald-600', agentNumber: 'TX9aKp9823hZ... (Auto)' },
  ];

  const quickAmounts = [500, 1000, 2000, 5000, 10000, 25000];

  const currentMethod = paymentMethods.find((m) => m.id === selectedMethod) || paymentMethods[0];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount < 200) {
      setMessage('সর্বনিম্ন ডিপোজিট পরিমাণ ৳ ২০০');
      return;
    }

    onDepositSuccess(amount);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
    setMessage(`৳ ${amount} সফলভাবে জমা হয়েছে!`);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount > user.balance) {
      setMessage('আপনার ব্যালেন্স অপর্যাপ্ত!');
      return;
    }
    if (amount < 500) {
      setMessage('সর্বনিম্ন উত্তোলন পরিমাণ ৳ ৫০০');
      return;
    }

    onWithdrawSuccess(amount);
    setMessage(`৳ ${amount} উত্তোলনের অনুরোধ সফলভাবে জমা হয়েছে! ৫ মিনিটের মধ্যে আপনার অ্যাকাউন্টে পৌঁছে যাবে।`);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-in fade-in overflow-y-auto custom-scrollbar">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-200 my-auto">
        
        {/* Header with Title and Close */}
        <div className="bg-[#0c5ba6] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">ফান্ডস</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher: Deposit / Withdraw */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => { setTab('deposit'); setMessage(''); }}
            className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
              tab === 'deposit'
                ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>ডিপোজিট</span>
          </button>
          <button
            onClick={() => { setTab('withdraw'); setMessage(''); }}
            className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
              tab === 'withdraw'
                ? 'bg-white text-[#0c5ba6] border-b-2 border-[#0c5ba6]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <RotateCw className="w-4 h-4" />
            <span>উত্তোলন</span>
          </button>
        </div>

        {/* User Balance Overview Bar */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 px-6 py-3 text-white flex items-center justify-between">
          <div className="text-xs text-blue-200">
            <span>বর্তমান ব্যালেন্স:</span>
          </div>
          <div className="text-base font-black font-mono text-amber-300">
            ৳ {user.balance.toFixed(2)}
          </div>
        </div>

        {/* Message Alert */}
        {message && (
          <div className="m-4 mb-0 bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {/* Tab Content */}
        {tab === 'deposit' ? (
          <form onSubmit={handleDepositSubmit} className="p-6 space-y-4 text-sm">
            {/* Payment Method Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">পেমেন্ট মেথড নির্বাচন করুন</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${
                      selectedMethod === m.id
                        ? 'border-[#0c5ba6] bg-blue-50 text-[#0c5ba6] shadow-sm ring-2 ring-[#0c5ba6]/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${m.color} mx-auto mb-1`}></div>
                    <span className="truncate block">{m.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Agent Number Copy Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-1.5">
              <div className="text-[11px] font-bold text-amber-900 flex items-center justify-between">
                <span>আমাদের {currentMethod.name} নম্বর:</span>
                <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold">ক্যাশ আউট</span>
              </div>
              <div className="flex items-center justify-between bg-white border border-amber-300 rounded-lg px-3 py-2 font-mono text-sm font-bold text-slate-800">
                <span>{currentMethod.agentNumber}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(currentMethod.agentNumber)}
                  className="text-xs text-[#0c5ba6] hover:text-[#084885] flex items-center gap-1 font-sans font-bold"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'কপি হয়েছে' : 'কপি'}</span>
                </button>
              </div>
            </div>

            {/* Quick Amount Chips */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">ডিপোজিট পরিমাণ (টাকা)</label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmount(amt)}
                    className={`py-2 rounded-lg text-xs font-bold font-mono transition-colors ${
                      amount === amt
                        ? 'bg-[#0c5ba6] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    ৳{amt}
                  </button>
                ))}
              </div>
              <input
                id="deposit-custom-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                min="200"
                max="50000"
                placeholder="পরিমাণ লিখুন (সর্বনিম্ন ২০০ টাকা)"
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            {/* Transaction ID */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">ট্রানজেকশন আইডি (TrxID)</label>
              <input
                id="deposit-trxid"
                type="text"
                value={trxId}
                onChange={(e) => setTrxId(e.target.value)}
                placeholder="যেমন: BK92837192"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 uppercase font-mono text-xs focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            {/* Promo Code selection */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>প্রমোশন বোনাস নির্বাচন করুন</span>
                <Gift className="w-3.5 h-3.5 text-rose-500" />
              </label>
              <select
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-xs font-medium focus:ring-2 focus:ring-[#0c5ba6]"
              >
                <option value="CPL200">CPL 200% প্রথম ডিপোজিট স্পোর্টস বোনাস</option>
                <option value="SLOT100">১০০% স্লট ও ফিশিং ওয়েলকাম বোনাস</option>
                <option value="CASINO50">৫০% লাইভ ক্যাসিনো রিলোড বোনাস</option>
                <option value="NONE">কোনো বোনাস ছাড়াই খেলব</option>
              </select>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full py-3 bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold rounded-xl shadow-md text-base transition-all transform active:scale-98"
            >
              ডিপোজিট নিশ্চিত করুন
            </button>
          </form>
        ) : (
          /* Withdrawal Form */
          <form onSubmit={handleWithdrawSubmit} className="p-6 space-y-4 text-sm">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>উত্তোলনের নিয়মাবলী</span>
              </div>
              <p className="mt-1 text-slate-600">
                উত্তোলনের অনুরোধ প্রক্রিয়া হতে সাধারণত ৩ থেকে ১০ মিনিট সময় লাগে। ২৪/৭ যেকোনো সময় উত্তোলন করা যাবে।
              </p>
            </div>

            {/* Payment Method */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">উত্তোলনের মাধ্যম</label>
              <div className="grid grid-cols-3 gap-2">
                {paymentMethods.slice(0, 3).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${
                      selectedMethod === m.id
                        ? 'border-[#0c5ba6] bg-blue-50 text-[#0c5ba6] shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <span>{m.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Account Phone */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">আপনার {currentMethod.name} ব্যক্তিগত নম্বর</label>
              <input
                id="withdraw-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="০১XXXXXXXXX"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            {/* Withdraw Amount */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">উত্তোলন পরিমাণ (টাকা)</label>
              <div className="grid grid-cols-4 gap-1.5">
                {[500, 1000, 2000, 5000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmount(amt)}
                    className={`py-2 rounded-lg text-xs font-bold font-mono ${
                      amount === amt ? 'bg-[#0c5ba6] text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    ৳{amt}
                  </button>
                ))}
              </div>
              <input
                id="withdraw-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                min="500"
                max={user.balance}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold focus:ring-2 focus:ring-[#0c5ba6]"
              />
            </div>

            {/* Submit Withdraw */}
            <button
              type="submit"
              className="w-full py-3 bg-[#0c5ba6] hover:bg-[#084885] text-white font-extrabold rounded-xl shadow-md text-base transition-all transform active:scale-98"
            >
              উত্তোলন রিকোয়েস্ট পাঠান
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
