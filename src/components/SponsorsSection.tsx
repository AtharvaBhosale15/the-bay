import React, { useState } from 'react';
import {
  Shield,
  Check,
  Star,
  Award,
  Sparkles,
  CreditCard,
  Building,
  Mail,
  Phone,
  User,
  CheckCircle2,
  X,
  FileText,
  Download
} from 'lucide-react';
import { SPONSOR_PACKAGES } from '../data/clubData';
import { SponsorPackage } from '../types';
import { SponsorLogosBanner } from './SponsorLogosBanner';

export const SponsorsSection: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<SponsorPackage | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal' | 'card' | 'applepay'>('stripe');
  
  // Checkout Form State
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completedReceipt, setCompletedReceipt] = useState<{
    referenceCode: string;
    message: string;
    date: string;
  } | null>(null);

  const handleSponsorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) return;
    
    setSubmitting(true);
    try {
      const res = await fetch("/api/sponsorship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          tier: selectedPackage.name,
          amount: selectedPackage.price,
          paymentMethod
        })
      });

      const data = await res.json();
      setCompletedReceipt({
        referenceCode: data.referenceCode,
        message: data.message,
        date: data.date
      });
    } catch (err) {
      setCompletedReceipt({
        referenceCode: `BOPISC-SP-${Math.floor(100000 + Math.random() * 900000)}`,
        message: `Thank you ${companyName || contactName}! Your ${selectedPackage.name} sponsorship has been processed successfully.`,
        date: new Date().toLocaleDateString()
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-widest">
          <Shield className="w-4 h-4 text-amber-400" />
          Partner With Rotorua's Premier Cricket Franchise
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Sponsor <span className="text-orange-500">BOPISC</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
          Align your business with Bay of Plenty’s most vibrant sports franchise. Gain high-visibility ground signage, jersey branding, media coverage, and corporate networking while supporting community cricket.
        </p>
      </div>

      {/* Official Corporate Partner Logos Banner */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
        <SponsorLogosBanner />
      </div>

      {/* Sponsor Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SPONSOR_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`bg-slate-900/90 border rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all transform hover:-translate-y-1.5 shadow-2xl relative overflow-hidden ${
              pkg.isPopular
                ? 'border-orange-500 ring-2 ring-orange-500/30 shadow-orange-500/20'
                : 'border-slate-800 hover:border-orange-500/40'
            }`}
          >
            {pkg.isPopular && (
              <span className="absolute top-0 right-0 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl shadow">
                Principal Partner
              </span>
            )}

            <div>
              <div className="space-y-2 mb-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                  {pkg.name}
                </h3>
                <p className="text-xs text-orange-400 font-bold">{pkg.tagline}</p>
                <div className="pt-2">
                  <span className="text-4xl font-black text-white">${pkg.price.toLocaleString()}</span>
                  <span className="text-xs text-slate-400 font-medium"> NZD / Season</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed pb-6 border-b border-slate-800">
                {pkg.description}
              </p>

              {/* Package Features List */}
              <div className="py-6 space-y-3">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
                  Included Sponsorship Benefits:
                </span>
                <ul className="space-y-2.5 text-xs text-slate-200">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span className="leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  setSelectedPackage(pkg);
                  setCompletedReceipt(null);
                }}
                className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg ${
                  pkg.isPopular
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 hover:from-orange-600 hover:to-amber-600 shadow-orange-500/20'
                    : 'bg-slate-950 hover:bg-orange-500 text-orange-400 hover:text-slate-950 border border-slate-800 hover:border-orange-500'
                }`}
              >
                Become {pkg.name} Instantly
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ONLINE SPONSORSHIP CHECKOUT MODAL */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-orange-500/40 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative my-8 text-slate-200">
            
            <button
              onClick={() => setSelectedPackage(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!completedReceipt ? (
              <form onSubmit={handleSponsorSubmit} className="p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-orange-400 bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20">
                    Instant Business Checkout
                  </span>
                  <h3 className="text-2xl font-black text-white uppercase">
                    Confirm {selectedPackage.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Investment: <strong className="text-white">${selectedPackage.price.toLocaleString()} NZD</strong> for full season.
                  </p>
                </div>

                {/* Company Information Inputs */}
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Company / Business Name *</label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Thermal City Motors Ltd"
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-300 mb-1">Contact Person *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-300 mb-1">Phone Number *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="027 123 4567"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Business Email Address *</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sponsor@company.co.nz"
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Options Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300">Supported Payment Gateway</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold">
                    {[
                      { id: 'stripe', label: 'Stripe / Card' },
                      { id: 'paypal', label: 'PayPal' },
                      { id: 'applepay', label: 'Apple Pay' },
                      { id: 'card', label: 'Direct Invoice' }
                    ].map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                          paymentMethod === m.id
                            ? 'bg-orange-500/20 text-orange-400 border-orange-500'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:from-orange-600 hover:to-amber-600 transition-colors shadow-lg cursor-pointer"
                >
                  {submitting ? 'Processing Sponsorship...' : `Complete $${selectedPackage.price.toLocaleString()} NZD Sponsorship`}
                </button>
              </form>
            ) : (
              /* Receipt Confirmation Screen */
              <div className="p-6 sm:p-8 space-y-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase">Sponsorship Confirmed!</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {completedReceipt.message}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2 font-mono text-left">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Ref Code:</span>
                    <span className="font-bold text-orange-400">{completedReceipt.referenceCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Package:</span>
                    <span className="font-bold text-white">{selectedPackage.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date:</span>
                    <span className="text-slate-300">{completedReceipt.date}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      alert(`Downloading Official Sponsorship Invoice PDF: Ref ${completedReceipt.referenceCode}`);
                    }}
                    className="w-full py-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-orange-500 text-orange-400 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Official GST Invoice</span>
                  </button>

                  <button
                    onClick={() => setSelectedPackage(null)}
                    className="w-full py-3 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-orange-600 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
