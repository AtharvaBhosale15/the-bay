import React, { useState } from 'react';
import {
  Heart,
  QrCode,
  Users,
  Calendar,
  CheckCircle2,
  Sparkles,
  Award,
  DollarSign,
  User,
  Mail,
  X,
  CreditCard
} from 'lucide-react';
import { FUNDRAISING_CAMPAIGN, DONATION_TIERS } from '../data/clubData';
import { Donor } from '../types';

export const FundraisingSection: React.FC = () => {
  const [raised, setRaised] = useState(FUNDRAISING_CAMPAIGN.raisedAmount);
  const [donors, setDonors] = useState<Donor[]>(FUNDRAISING_CAMPAIGN.donorWall);
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isMonthly, setIsMonthly] = useState<boolean>(false);

  // Form State
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [showQrModal, setShowQrModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const percentage = Math.min(Math.round((raised / FUNDRAISING_CAMPAIGN.targetAmount) * 100), 100);

  const handleDonateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount;
    if (!finalAmount || finalAmount <= 0) return;

    setSubmitting(true);
    try {
      await fetch('/api/donation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName: donorName || 'Generous Supporter',
          email,
          amount: finalAmount,
          isMonthly,
          tierName: `$${finalAmount} Supporter`
        })
      });

      const newDonor: Donor = {
        id: `d-${Date.now()}`,
        name: donorName || 'Generous Supporter',
        amount: finalAmount,
        date: new Date().toLocaleDateString(),
        message: message || 'Go BOPISC Tigers!',
        tierName: `$${finalAmount} Donor`,
        isMonthly
      };

      setDonors([newDonor, ...donors]);
      setRaised((prev) => prev + finalAmount);
      setShowSuccessToast(true);
      setDonorName('');
      setEmail('');
      setMessage('');
      setCustomAmount('');
    } catch (err) {
      setShowSuccessToast(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-black uppercase tracking-widest">
          <Heart className="w-4 h-4 text-rose-400" />
          Givealittle Community Campaign
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Support Our <span className="text-orange-500">Cricket Journey</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
          {FUNDRAISING_CAMPAIGN.description}
        </p>
      </div>

      {/* Main Campaign Progress Card */}
      <div className="bg-slate-900/90 border border-orange-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
        
        {/* Top Progress Bar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">Total Funds Raised So Far</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-white">${raised.toLocaleString()}</span>
                <span className="text-xs text-slate-400 font-bold">NZD of ${FUNDRAISING_CAMPAIGN.targetAmount.toLocaleString()} Goal</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold text-slate-300">
              <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-orange-400" />
                {donors.length} Donors
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-orange-400" />
                {FUNDRAISING_CAMPAIGN.daysRemaining} Days Left
              </span>
            </div>
          </div>

          {/* Glowing Animated Progress Bar */}
          <div className="w-full h-5 bg-slate-950 rounded-full overflow-hidden p-1 border border-slate-800 relative">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 transition-all duration-1000 shadow-lg shadow-orange-500/50"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-extrabold text-orange-400">
            <span>{percentage}% Target Completed</span>
            <span>${(FUNDRAISING_CAMPAIGN.targetAmount - raised).toLocaleString()} NZD Remaining</span>
          </div>
        </div>

        {/* Donation Form Grid */}
        <form onSubmit={handleDonateSubmit} className="space-y-6 pt-4 border-t border-slate-800">
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-300">
                Choose Donation Amount:
              </label>

              {/* Monthly Recurring Toggle */}
              <button
                type="button"
                onClick={() => setIsMonthly(!isMonthly)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  isMonthly
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800'
                }`}
              >
                {isMonthly ? '♥ Recurring Monthly' : 'One-Off Donation'}
              </button>
            </div>

            {/* Donation Preset Amount Chips */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[20, 50, 100, 250, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`py-3 rounded-xl font-black text-sm transition-all cursor-pointer ${
                    selectedAmount === amt && !customAmount
                      ? 'bg-orange-500 text-slate-950 shadow-lg'
                      : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>

            {/* Custom Amount Input */}
            <div className="relative pt-2">
              <DollarSign className="w-4 h-4 text-slate-500 absolute left-3 top-[21px]" />
              <input
                type="number"
                min="5"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(0);
                }}
                placeholder="Or enter custom amount in NZD..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          {/* Supporter Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-300 mb-1">Your Name (Optional)</label>
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="e.g. Gurpreet & Family"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1">Email Address (For Tax Receipt)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.co.nz"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Public Supporter Message</label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Leave a word of encouragement for our Premier players..."
              className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:from-orange-600 hover:to-amber-600 transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4" />
              <span>
                {submitting
                  ? 'Processing Donation...'
                  : `Donate $${customAmount || selectedAmount} NZD Now`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              className="px-6 py-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-orange-400 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <QrCode className="w-4 h-4" />
              <span>Instant QR Donation</span>
            </button>
          </div>

        </form>

      </div>

      {/* DONOR RECOGNITION WALL */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-orange-400">Community Wall</span>
            <h2 className="text-2xl font-black text-white uppercase">Recent Donor Wall</h2>
          </div>
          <span className="text-xs text-slate-400 font-bold">{donors.length} Supporter Messages</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {donors.map((d) => (
            <div key={d.id} className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">{d.name}</span>
                <span className="font-black text-orange-400 text-sm">${d.amount} NZD</span>
              </div>
              {d.message && (
                <p className="text-xs text-slate-300 italic">"{d.message}"</p>
              )}
              <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800">
                <span>{d.tierName}</span>
                <span>{d.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QR CODE MODAL */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-orange-500/40 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center space-y-4 relative text-slate-200">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-950 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-white uppercase">QR Code Donation</h3>
            <p className="text-xs text-slate-400">
              Scan with your New Zealand Banking App to make a direct bank transfer to Bay of Plenty Indian Sports Club.
            </p>

            <div className="p-4 rounded-2xl bg-white border border-orange-500/40 w-48 h-48 mx-auto flex items-center justify-center">
              {/* Simulated QR Code Visual */}
              <QrCode className="w-36 h-36 text-slate-950" />
            </div>

            <div className="text-xs text-slate-400 font-mono space-y-1">
              <p>Account: <strong className="text-white">12-3151-0498231-00</strong></p>
              <p>Ref: <strong className="text-orange-400">BOPISC-DONATION</strong></p>
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase"
            >
              Close QR Code
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS TOAST */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-3 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Thank you for supporting BOPISC cricket!</span>
          <button onClick={() => setShowSuccessToast(false)} className="ml-2 font-bold cursor-pointer">✕</button>
        </div>
      )}

    </div>
  );
};
