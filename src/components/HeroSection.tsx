import React from 'react';
import {
  Trophy,
  Users,
  Shield,
  Heart,
  ArrowRight,
  Sparkles,
  MapPin,
  Calendar,
  Star,
  Activity,
  CheckCircle2,
  Award
} from 'lucide-react';
import { TabType, Player, NewsArticle, Fixture } from '../types';
import { PLAYERS_DATA, NEWS_ARTICLES, FIXTURES_DATA } from '../data/clubData';
import { NextMatchCountdown } from './NextMatchCountdown';
import { WeatherWidget } from './WeatherWidget';

interface HeroSectionProps {
  onNavigate: (tab: TabType) => void;
  onOpenPreview?: (fixtureId?: string) => void;
  featuredPlayers?: Player[];
  latestNews?: NewsArticle[];
  upcomingFixtures?: Fixture[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenPreview,
  featuredPlayers = PLAYERS_DATA.filter((p) => p.isFeatured),
  latestNews = NEWS_ARTICLES,
  upcomingFixtures = FIXTURES_DATA.filter((f) => f.status === 'Upcoming')
}) => {
  return (
    <div className="space-y-16 pb-12">
      
      {/* FULL-SCREEN LUXURY HERO BANNER */}
      <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-950 border-b border-orange-500/20">
        
        {/* Background Action Image with Dark Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=2000"
            alt="BOPISC Cricket Match at Smallbone Park"
            className="w-full h-full object-cover object-center opacity-30 scale-105 transform hover:scale-100 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
          
          {/* Radial Glow Filters */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-500/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & Action CTAs */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/40 text-orange-400 text-[10px] sm:text-xs font-black uppercase tracking-wider sm:tracking-widest shadow-lg max-w-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
                <span className="truncate">Bay of Plenty Premier Grade • Estd. 1958</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-2">
                <span className="block text-base sm:text-2xl lg:text-3xl font-black text-orange-400 tracking-wider uppercase break-words">
                  Bay of Plenty Indian Sports Club
                </span>
                <h1 className="text-2xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight uppercase leading-[1.05] break-words">
                  THE UNSTOPPABLE <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
                    TIGERS OF ROTORUA
                  </span>
                </h1>
              </div>

              {/* Sub-description */}
              <p className="text-slate-300 text-sm sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Welcome to the official website of the <strong className="text-white">Bay of Plenty Indian Sports Club (BOPISC)</strong>. Affiliated with the Rotorua Cricket Association (RCA) & BOPCA Premier Grade, developing world-class cricketers, community pathways, and sporting excellence since 1958.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => onNavigate('membership')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Join Our Club</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  onClick={() => onNavigate('sponsors')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/40 text-amber-300 hover:text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Sponsor Us</span>
                </button>

                <button
                  onClick={() => onNavigate('fundraising')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 hover:text-rose-200 font-black text-xs sm:text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Donate Now</span>
                </button>
              </div>

              {/* Quick Key Metrics Strip */}
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800/80">
                {[
                  { value: "1958", label: "Estd. Year" },
                  { value: "6x", label: "Premier Titles" },
                  { value: "120+", label: "Junior Players" },
                  { value: "6,200+", label: "Popli FC Runs" }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center lg:text-left">
                    <span className="block text-xl sm:text-3xl font-black text-orange-400 tracking-tight">
                      {stat.value}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Live Match Countdown & Weather Card */}
            <div className="lg:col-span-5 space-y-4 max-w-full min-w-0">
              <NextMatchCountdown onNavigate={onNavigate} onOpenPreview={onOpenPreview} />
              <WeatherWidget />
            </div>

          </div>
        </div>
      </div>

      {/* CLUB INTRODUCTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-orange-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-orange-500" />
                Legacy of Excellence
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
                Developing Talented Cricketers <br />
                <span className="text-orange-500">& Community Leaders</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Founded in 1958 by pioneer Indian immigrants in Rotorua, the <strong className="text-white">Bay of Plenty Indian Sports Club (BOPISC)</strong> has grown into a cornerstone of regional sport. Competing in the top-tier Bay of Plenty Cricket Association (BOPCA) Premier Grade, our club provides pathways from junior grassroots to high-performance First-Class and international level.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Produced NZ Representative Bharat Popli</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Dedicated Smallbone Park Turf Nets</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Free Junior Coaching & Subsidized Gear</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Active Women's & Youth Pathways</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 rounded-xl bg-slate-900 border border-orange-500/30 text-orange-400 hover:text-white hover:bg-orange-500/20 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Read Full Club History (1958 - Present)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-orange-500/30 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800"
                  alt="BOPISC Smallbone Park Pitch"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/90 border border-slate-800 backdrop-blur-md">
                  <span className="block text-xs font-black text-orange-400 uppercase">Home Ground</span>
                  <span className="block text-sm font-bold text-white">Smallbone Park, Devon Street, Rotorua</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE CLUB OFFERINGS & MAIN PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-orange-400">Official BOPISC Pillars</span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">Our Core Products & Offerings</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Get involved with Bay of Plenty Indian Sports Club through player memberships, corporate partnership packages, and community ground development initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Product 1: Club Membership */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-orange-500/30 hover:border-orange-500 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative flex flex-col justify-between group transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                  <Users className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-orange-500/20 text-orange-300 border border-orange-500/30">
                  2026 Season
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase group-hover:text-orange-400 transition-colors">
                  Club Membership
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Official registration for Senior Premier, Division 1, Junior Academy, and Supporter Social Fan Passes with legal NZ identity verification.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Senior Premier Player Pass ($180/yr)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Junior & Youth Academy Pass ($90/yr)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Social Fan & Non-Playing Pass ($50/yr)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('membership')}
              className="w-full py-3.5 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-500/20 transition-all"
            >
              <span>Register & Join Membership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Product 2: Corporate Sponsorship */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-500/30 hover:border-amber-500 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative flex flex-col justify-between group transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Award className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Corporate Tiers
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase group-hover:text-amber-400 transition-colors">
                  Sponsorship Packages
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Promote your business across Rotorua & BOP region with custom kit branding, ground boundary banners, and player endorsements.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Principal Gold Title Sponsor ($5,000)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Kit & Equipment Silver Partner ($2,500)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Individual Player Sponsorship ($500)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('sponsors')}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all"
            >
              <span>View Sponsorship Tiers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Product 3: Ground & Pavilion Fundraising */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-rose-500/30 hover:border-rose-500 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative flex flex-col justify-between group transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <Heart className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Community Fund
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase group-hover:text-rose-400 transition-colors">
                  Pavilion & Turf Fund
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Support our $150,000 Smallbone Park oval turf resurfacing and player pavilion upgrades to empower Rotorua cricket for generations.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Oval 1 Grass Pitch Resurfacing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Youth Gear & Matting Grant Drive</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Tax Deductible NZ Donation Receipt</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('fundraising')}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-rose-500/20 transition-all"
            >
              <span>Donate to Ground Fund</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* LATEST NEWS & MATCH REPORTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
              <Activity className="w-4 h-4 text-orange-500" />
              Tiger Newsdesk
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Latest Match Reports & <span className="text-orange-500">Club News</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate('news')}
            className="text-xs font-extrabold uppercase text-orange-400 hover:text-orange-300 flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All News Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(latestNews || []).slice(0, 3).map((article) => (
            <div
              key={article.id}
              onClick={() => onNavigate('news')}
              className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-2xl overflow-hidden transition-all transform hover:-translate-y-1 cursor-pointer group shadow-xl flex flex-col"
            >
              <div className="aspect-[16/9] relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-orange-400 text-[10px] font-black uppercase border border-orange-500/30">
                  {article.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 block mb-1">
                    {article.date} • {article.readTime}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-orange-400">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLAYER OF THE MONTH SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              Featured Club Stars
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Player of the Month & <span className="text-orange-500">Club Legend</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate('players')}
            className="text-xs font-extrabold uppercase text-orange-400 hover:text-orange-300 flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All Player Roster</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {(featuredPlayers || []).slice(0, 2).map((player) => (
            <div
              key={player.id}
              onClick={() => onNavigate('players')}
              className="bg-slate-900/90 border border-orange-500/20 hover:border-orange-500/60 rounded-2xl p-6 transition-all transform hover:-translate-y-1 cursor-pointer group shadow-xl relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-orange-500/40 shrink-0 relative">
                  <img
                    src={player.photoUrl}
                    alt={player.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-1 left-1 px-2 py-0.5 rounded bg-orange-500 text-slate-950 text-[10px] font-black">
                    #{player.jerseyNumber}
                  </div>
                </div>

                <div className="space-y-2 flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      {player.role}
                    </span>
                    {player.isCaptain && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Premier Captain
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-white group-hover:text-orange-400 transition-colors">
                    {player.name}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {player.bio}
                  </p>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center">
                    <div>
                      <span className="block text-xs font-black text-white">{player.runs}</span>
                      <span className="text-[9px] text-slate-500 uppercase font-bold">Runs</span>
                    </div>
                    <div>
                      <span className="block text-xs font-black text-orange-400">{player.battingAvg}</span>
                      <span className="text-[9px] text-slate-500 uppercase font-bold">Avg</span>
                    </div>
                    <div>
                      <span className="block text-xs font-black text-amber-400">{player.wickets}</span>
                      <span className="text-[9px] text-slate-500 uppercase font-bold">Wkts</span>
                    </div>
                  </div>

                  <div className="pt-2 text-center sm:text-left">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-400 group-hover:text-orange-300">
                      <span>View Full Career Profile & Stats</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PROMINENT VIEW ALL PLAYER ROSTER OPTION BELOW BHARAT POPLI & LOVELY SANDHU */}
        <div className="mt-6 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-orange-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 shrink-0 hidden sm:block">
              <Users className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white uppercase tracking-wider">
                Explore The Complete BOPISC Squad Roster
              </h4>
              <p className="text-xs text-slate-400">
                View stats, batting styles, bowling figures & career honours for all 15+ Premier Grade squad members.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('players')}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer shrink-0"
          >
            <Users className="w-4 h-4 text-slate-950" />
            <span>View All Player Roster</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </section>

      {/* ROTORUA SMALLBONE PARK LOCATION MAP PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/90 border border-orange-500/20 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                Visit Home Ground
              </span>
              <h3 className="text-2xl font-black text-white uppercase mt-1">
                Smallbone Park Oval, Rotorua
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Devon Street, Rotorua 3010, Bay of Plenty, New Zealand
              </p>
            </div>

            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-colors cursor-pointer shrink-0"
            >
              Get Ground Directions
            </button>
          </div>

          <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-800 shadow-inner relative">
            <iframe
              title="Smallbone Park Rotorua Map"
              src="https://maps.google.com/maps?q=Smallbone%20Park%20Devon%20Street%20Rotorua%20New%20Zealand&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              loading="lazy"
            />
          </div>
        </div>
      </section>

    </div>
  );
};
