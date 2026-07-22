import React, { useState } from 'react';
import {
  Shield,
  Heart,
  MapPin,
  Phone,
  Mail,
  Send,
  Award,
  ExternalLink,
  Instagram,
  Facebook,
  Youtube,
  CheckCircle2,
  Trophy
} from 'lucide-react';
import { BopiscLogo } from './BopiscLogo';
import { TabType } from '../types';

interface FooterProps {
  onNavigate: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setSubscribed(true);
    }
  };

  const sponsorLogos = [
    { name: "Thermal City Motors", tier: "Diamond Partner" },
    { name: "Bay Gold Kiwifruit", tier: "Platinum Partner" },
    { name: "Rotorua Indian Sweets & Spices", tier: "Gold Partner" },
    { name: "Geothermal Plumbing NZ", tier: "Silver Partner" },
    { name: "Spice World Rotorua", tier: "Community Partner" }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-orange-500/20 relative overflow-hidden">
      {/* Glow Backdrops */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Sponsors Logo Carousel */}
      <div className="border-b border-slate-800 bg-slate-900/60 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-black uppercase tracking-widest text-orange-400 flex items-center gap-2 shrink-0">
            <Shield className="w-4 h-4 text-orange-500" />
            Official Club Partners & Sponsors:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {sponsorLogos.map((sp, idx) => (
              <div key={idx} className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                <span className="text-xs font-bold text-white tracking-tight">{sp.name}</span>
                <span className="text-[10px] font-semibold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                  {sp.tier}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Follow Us on Digital Media Banner */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 flex items-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5 text-orange-400" />
                Stay Connected • Official Club Digital Media
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">
                Follow <span className="text-orange-500">BOPISC</span> On Social Media
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Follow our official Instagram, Facebook, and YouTube channels for live match reels, ball-by-ball commentary, player interviews, and photo highlights!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-pink-500/50 hover:bg-slate-900 transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md group-hover:scale-105 transition-transform">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-black text-white group-hover:text-pink-400 transition-colors">Instagram</span>
                  <span className="text-[10px] text-slate-400 font-medium">@bopisc_cricket</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-300 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700/60 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                Follow
              </span>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md group-hover:scale-105 transition-transform">
                  <Facebook className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-black text-white group-hover:text-blue-400 transition-colors">Facebook</span>
                  <span className="text-[10px] text-slate-400 font-medium">@BOPIndianSportsClub</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-300 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700/60 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                Like & Follow
              </span>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-red-500/50 hover:bg-slate-900 transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shadow-md group-hover:scale-105 transition-transform">
                  <Youtube className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-black text-white group-hover:text-red-400 transition-colors">YouTube</span>
                  <span className="text-[10px] text-slate-400 font-medium">@BOPISCTigers</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-300 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700/60 group-hover:bg-red-600 group-hover:text-white transition-colors">
                Subscribe
              </span>
            </a>

            {/* WhatsApp Updates Channel */}
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-md group-hover:scale-105 transition-transform">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-black text-white group-hover:text-emerald-400 transition-colors">WhatsApp Channel</span>
                  <span className="text-[10px] text-slate-400 font-medium">Live Score Alerts</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-300 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700/60 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                Join
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <BopiscLogo size="lg" showSubtitle={true} />
          <p className="text-sm text-slate-300 leading-relaxed max-w-md">
            Bay of Plenty Indian Sports Club (BOPISC) is Rotorua’s premier cricket franchise. Established in 1958, we compete in the BOPCA Premier Grade at Smallbone Park and foster community excellence, youth development, and sportsmanship.
          </p>
          
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
            <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="block font-bold text-white">Affiliated with Rotorua Cricket Association (RCA)</span>
              <span className="text-slate-400">Bay of Plenty Cricket Association (BOPCA) Premier Grade</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest text-orange-400">Club Navigation</h4>
          <ul className="space-y-2 text-sm font-medium">
            {[
              { id: 'about', label: 'Club History (1958+)' },
              { id: 'teams', label: 'Premier & Junior Teams' },
              { id: 'players', label: 'Player Profiles & Stats' },
              { id: 'fixtures', label: 'Fixtures & Standings' },
              { id: 'gallery', label: 'Photo & Video Gallery' },
              { id: 'news', label: 'Match Reports & News' }
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onNavigate(link.id as TabType)}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="text-orange-500 text-xs">›</span>
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Get Involved */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest text-orange-400">Get Involved</h4>
          <ul className="space-y-2 text-sm font-medium">
            {[
              { id: 'sponsors', label: 'Sponsor Us (Packages)' },
              { id: 'fundraising', label: 'Overseas Pro Campaign' },
              { id: 'membership', label: 'Online Membership' },
              { id: 'shop', label: 'Club Shop' },
              { id: 'contact', label: 'Contact Executive' },
              { id: 'admin', label: 'Admin Portal' }
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onNavigate(link.id as TabType)}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="text-amber-500 text-xs">›</span>
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Location & Newsletter */}
        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-orange-400">Club Headquarters</h4>
          <div className="space-y-2.5 text-xs text-slate-300 font-medium">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <span>Smallbone Park, Devon Street, Rotorua, New Zealand</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange-400 shrink-0" />
              <a href="tel:0277275226" className="hover:text-orange-400">027 727 5226</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-400 shrink-0" />
              <a href="mailto:info@bopisc.co.nz" className="hover:text-orange-400">info@bopisc.co.nz</a>
            </div>
          </div>

          <div className="pt-2">
            <h5 className="text-xs font-bold text-white mb-2">Subscribe to Tiger News</h5>
            {subscribed ? (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed to BOPISC updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address..."
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-orange-500 text-slate-950 hover:bg-orange-600 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Bottom Copyright bar */}
      <div className="border-t border-slate-900 py-6 px-4 bg-slate-950 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 1958 - {new Date().getFullYear()} Bay of Plenty Indian Sports Club (BOPISC). All rights reserved.</span>
          <span className="text-slate-400 font-medium">
            Designed for <span className="text-orange-400">Rotorua & Bay of Plenty Cricket</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
