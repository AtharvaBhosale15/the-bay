import React, { useState } from 'react';
import { Users, Check, Sparkles, CreditCard, ShieldCheck, Award, Download, CheckCircle2 } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data/clubData';
import { MembershipTier } from '../types';

export const MembershipSection: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<MembershipTier | null>(MEMBERSHIP_TIERS[1]); // Senior default
  
  // Registration Form
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [registeredMember, setRegisteredMember] = useState<{
    memberId: string;
    issueDate: string;
    fullName: string;
    tierName: string;
  } | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTier || !fullName) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/membership', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category: selectedTier.name,
          fee: selectedTier.price
        })
      });
      const data = await res.json();
      setRegisteredMember({
        memberId: data.memberId,
        issueDate: data.issueDate,
        fullName,
        tierName: selectedTier.name
      });
    } catch (err) {
      setRegisteredMember({
        memberId: `BOPISC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        issueDate: new Date().toLocaleDateString(),
        fullName,
        tierName: selectedTier.name
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <Users className="w-4 h-4 text-orange-400" />
          Join The Tigers Family
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Club <span className="text-orange-500">Membership</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
          Select your annual membership tier to register online. Gain official player registration, Smallbone Park facility access, exclusive clubroom privileges, and merchandise discounts.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MEMBERSHIP_TIERS.map((tier) => (
          <div
            key={tier.id}
            onClick={() => setSelectedTier(tier)}
            className={`bg-slate-900/90 border rounded-3xl p-6 flex flex-col justify-between transition-all transform hover:-translate-y-1 cursor-pointer shadow-xl relative ${
              selectedTier?.id === tier.id
                ? 'border-orange-500 ring-2 ring-orange-500/40 bg-slate-900'
                : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            {tier.popular && (
              <span className="absolute top-0 right-0 bg-orange-500 text-slate-950 font-black text-[9px] uppercase tracking-widest px-3 py-1 rounded-bl-xl">
                Most Popular
              </span>
            )}

            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase text-orange-400 bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20 inline-block">
                {tier.targetAudience}
              </span>

              <h3 className="text-xl font-black text-white uppercase">{tier.name}</h3>

              <div>
                <span className="text-3xl font-black text-white">${tier.price}</span>
                <span className="text-xs text-slate-400"> NZD / {tier.period}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed pb-4 border-b border-slate-800">
                {tier.description}
              </p>

              <ul className="space-y-2 text-xs text-slate-200">
                {tier.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-colors ${
                  selectedTier?.id === tier.id
                    ? 'bg-orange-500 text-slate-950'
                    : 'bg-slate-950 text-slate-300 border border-slate-800'
                }`}
              >
                {selectedTier?.id === tier.id ? 'Selected' : 'Select Plan'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* REGISTRATION & DIGITAL CARD PREVIEW */}
      <div className="bg-slate-900/90 border border-orange-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Registration Form */}
          <div className="lg:col-span-7 space-y-6">
            {!registeredMember ? (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-orange-400">Step 2: Member Registration</span>
                  <h3 className="text-2xl font-black text-white uppercase">Register Online for {selectedTier?.name}</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Lovely Sandhu"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Date of Birth *</label>
                    <input
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="member@domain.co.nz"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="027 727 5226"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:from-orange-600 hover:to-amber-600 transition-colors shadow-lg cursor-pointer"
                >
                  {submitting ? 'Registering...' : `Complete Registration & Pay $${selectedTier?.price} NZD`}
                </button>
              </form>
            ) : (
              <div className="space-y-4 text-center sm:text-left">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black text-white uppercase">Registration Successful!</h3>
                <p className="text-xs text-slate-300">
                  Welcome to BOPISC, <strong className="text-white">{registeredMember.fullName}</strong>! Your digital membership pass has been generated.
                </p>
                <button
                  onClick={() => alert(`Downloading Digital Membership Pass: ${registeredMember.memberId}`)}
                  className="px-6 py-2.5 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase cursor-pointer inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Pass PDF</span>
                </button>
              </div>
            )}
          </div>

          {/* Digital Membership Pass Live Preview */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/40 border-2 border-orange-500/40 rounded-3xl p-6 shadow-2xl text-slate-200 relative overflow-hidden space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="block text-[10px] font-black uppercase text-orange-400">Bay of Plenty Indian Sports Club</span>
                  <span className="text-xs font-bold text-white">Digital Member Pass 2026</span>
                </div>
                <ShieldCheck className="w-8 h-8 text-orange-400" />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">Member Name</span>
                <span className="text-lg font-black text-white block uppercase">
                  {registeredMember?.fullName || fullName || 'YOUR NAME HERE'}
                </span>
                <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 inline-block">
                  {selectedTier?.name}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono border-t border-slate-800 pt-3">
                <div>
                  <span className="text-slate-500 block">Member ID:</span>
                  <span className="text-orange-400 font-bold">
                    {registeredMember?.memberId || 'BOPISC-2026-9842'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Home Ground:</span>
                  <span className="text-slate-300 font-bold">Smallbone Park</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
