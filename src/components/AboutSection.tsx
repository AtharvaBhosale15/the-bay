import React from 'react';
import {
  Award,
  History,
  Target,
  Eye,
  ShieldCheck,
  Users,
  MapPin,
  CheckCircle2,
  Phone,
  Mail,
  Building,
  HeartHandshake
} from 'lucide-react';
import { HISTORY_TIMELINE, COMMITTEE_MEMBERS, CLUB_DETAILS } from '../data/clubData';

export const AboutSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <History className="w-4 h-4 text-orange-400" />
          Established 1958 • Rotorua, New Zealand
        </span>
        <h1 className="text-2xl sm:text-5xl font-black text-white uppercase tracking-tight break-words">
          About <span className="text-orange-500">Bay of Plenty Indian Sports Club</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
          The Bay of Plenty Indian Sports Club (BOPISC) is Rotorua’s premier cricket club, competing in the top-tier Bay of Plenty Cricket Association (BOPCA) Premier Grade. For over 68 years, we have nurtured talented cricketers, fostered community spirit, and promoted sporting excellence.
        </p>
      </div>

      {/* MISSION, VISION & VALUES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        
        <div className="bg-slate-900/90 border border-orange-500/20 rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Our Mission</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            To provide world-class cricket pathways for players of all ages and backgrounds in Rotorua, fostering high-performance athletic achievement while upholding sportsmanship, inclusivity, and community spirit.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-amber-500/20 rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Our Vision</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            To grow as a leading sports franchise in New Zealand, producing First-Class and international representative cricketers, while serving as a vibrant cultural and athletic hub for Rotorua families.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-orange-500/20 rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Core Values</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-medium">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Excellence & High Performance</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Integrity & Sportsmanship</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Community & Cultural Pride</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Youth Empowerment & Leadership</span>
            </li>
          </ul>
        </div>

      </div>

      {/* HISTORICAL TIMELINE (1958 - PRESENT) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-orange-400">Our Heritage</span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase">Club Timeline (1958 - Present)</h2>
        </div>

        <div className="relative border-l-2 border-orange-500/40 ml-4 sm:ml-8 space-y-10">
          {HISTORY_TIMELINE.map((item, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-10 group">
              {/* Dot */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-orange-500 border-4 border-slate-950 group-hover:scale-125 transition-transform" />
              
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded bg-orange-500/10 border border-orange-500/30 text-orange-400 font-black text-xs uppercase inline-block">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EXECUTIVE COMMITTEE & COACHES */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-orange-400">Leadership</span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase">Executive Committee & Coaches</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMITTEE_MEMBERS.map((member) => (
            <div key={member.id} className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-2xl p-5 space-y-4 transition-all">
              <div className="aspect-square rounded-xl overflow-hidden border border-orange-500/20">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                  {member.role}
                </span>
                <h3 className="text-base font-bold text-white">{member.name}</h3>
                <p className="text-xs text-slate-400 leading-snug">{member.bio}</p>
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-1 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-orange-400" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-orange-400" />
                  <span className="truncate">{member.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CLUB FACILITIES & AFFILIATIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 min-w-0">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-orange-400 shrink-0" />
            <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Smallbone Park Facilities</h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            BOPISC operates from Smallbone Park Oval in Rotorua, featuring 3 dedicated turf practice nets, full-size turf wickets, a spacious modern pavilion, player changing rooms, and spectator hospitality seating.
          </p>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
            <MapPin className="w-5 h-5 text-orange-400 shrink-0" />
            <span>Devon Street, Rotorua 3010, Bay of Plenty, New Zealand</span>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 min-w-0">
          <div className="flex items-center gap-3">
            <HeartHandshake className="w-6 h-6 text-amber-400 shrink-0" />
            <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">RCA & BOPCA Affiliation</h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            As an affiliated member of the Rotorua Cricket Association (RCA) and Bay of Plenty Cricket Association (BOPCA), BOPISC competes in Premier, Reserve, and Junior Grade competitions across Northern Districts region.
          </p>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <span>Official Representative Player Pathways to Northern Districts & NZC</span>
          </div>
        </div>

      </div>

    </div>
  );
};
