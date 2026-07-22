import React from 'react';
import {
  Car,
  Sprout,
  Utensils,
  Wrench,
  Flame,
  Building2,
  ExternalLink,
  ShieldCheck,
  Award,
  Sparkles,
  Droplets,
  Zap,
  Coffee,
  CheckCircle2
} from 'lucide-react';
import { SPONSOR_LOGOS } from '../data/clubData';
import { SponsorLogo } from '../types';

interface SponsorLogosBannerProps {
  onNavigate?: (tab: any) => void;
  compact?: boolean;
}

/**
 * Renders realistic custom demo visual logos with high-resolution photo backgrounds
 * for each partner industry: Restaurant & Bar, Plumbing & Gas, Automotive, Agriculture, Sweets & Spices, Energy Trust
 */
const DemoLogoGraphic: React.FC<{ sponsor: SponsorLogo }> = ({ sponsor }) => {
  return (
    <div className="w-full h-28 rounded-xl bg-slate-950 border border-slate-800 p-2 flex flex-col justify-end relative overflow-hidden group-hover:border-orange-500/50 transition-all duration-300 shadow-inner">
      {/* Photo Image Layer */}
      {sponsor.logoUrl && (
        <img
          src={sponsor.logoUrl}
          alt={sponsor.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
        />
      )}
      
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

      {/* Top Left Icon Pill */}
      <div className="absolute top-2 left-2 z-10">
        <div className="p-1.5 rounded-lg bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-orange-400 shadow-lg">
          {sponsor.id === 'sp-1' && <Car className="w-4 h-4 text-amber-400" />}
          {sponsor.id === 'sp-2' && <Sprout className="w-4 h-4 text-emerald-400" />}
          {sponsor.id === 'sp-3' && <Utensils className="w-4 h-4 text-orange-400" />}
          {sponsor.id === 'sp-4' && <Wrench className="w-4 h-4 text-sky-400" />}
          {sponsor.id === 'sp-5' && <Flame className="w-4 h-4 text-rose-400" />}
          {sponsor.id === 'sp-6' && <Zap className="w-4 h-4 text-indigo-400" />}
        </div>
      </div>

      {/* Bottom Content Badge */}
      <div className="relative z-10 space-y-0.5">
        <span className="block text-[10px] font-black text-white uppercase tracking-wider truncate drop-shadow-md">
          {sponsor.shortName}
        </span>
        <span className="inline-block text-[8px] font-extrabold text-orange-300 uppercase tracking-widest bg-slate-900/90 px-2 py-0.5 rounded-full border border-orange-500/30 backdrop-blur-md">
          {sponsor.category}
        </span>
      </div>
    </div>
  );
};

export const SponsorLogosBanner: React.FC<SponsorLogosBannerProps> = ({ onNavigate, compact = false }) => {
  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'Diamond Partner':
        return 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border-amber-500/40';
      case 'Platinum Partner':
        return 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/40';
      case 'Gold Partner':
      case 'Gold Sponsor':
        return 'bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-300 border-orange-500/40';
      case 'Silver Partner':
      case 'Silver Sponsor':
        return 'bg-gradient-to-r from-slate-500/20 to-slate-400/20 text-slate-300 border-slate-500/40';
      default:
        return 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border-indigo-500/40';
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 max-w-full overflow-hidden">
      {/* Banner Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div className="text-center sm:text-left space-y-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] sm:text-xs font-black uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            Official Franchise Corporate Supporters
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tight break-words">
            Backed By Our Proud <span className="text-orange-500">Corporate Partners</span>
          </h2>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate('sponsors')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-orange-500/30 text-orange-400 hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Become a Sponsor</span>
          </button>
        )}
      </div>

      {/* Corporate Partner Demo Logos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {SPONSOR_LOGOS.map((sponsor) => (
          <div
            key={sponsor.id}
            className="group relative bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 hover:border-orange-500/50 rounded-2xl p-3.5 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-orange-500/10 flex flex-col justify-between space-y-3 min-w-0 overflow-hidden"
          >
            {/* Top Badge: Tier */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider truncate">
                {sponsor.category}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border shrink-0 ${getTierBadge(
                  sponsor.tier
                )}`}
              >
                {sponsor.tier.replace(' Partner', '').replace(' Sponsor', '')}
              </span>
            </div>

            {/* Custom Designed Demo Brand Logo Box */}
            <DemoLogoGraphic sponsor={sponsor} />

            {/* Middle: Description & Tagline */}
            <div className="space-y-1 min-w-0">
              <h3 className="text-xs font-black text-white group-hover:text-orange-400 transition-colors uppercase leading-tight truncate">
                {sponsor.name}
              </h3>
              <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                {sponsor.tagline}
              </p>
            </div>

            {/* Bottom: Official Link Badge */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-bold text-slate-400 group-hover:text-orange-400 transition-colors">
              <span className="uppercase tracking-wider">Official Partner</span>
              <ExternalLink className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
