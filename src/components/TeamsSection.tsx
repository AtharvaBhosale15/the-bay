import React from 'react';
import { Users, Trophy, Award, ShieldCheck, ArrowRight } from 'lucide-react';
import { TEAMS_DATA } from '../data/clubData';
import { TabType } from '../types';

interface TeamsSectionProps {
  onNavigate: (tab: TabType) => void;
}

export const TeamsSection: React.FC<TeamsSectionProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <Users className="w-4 h-4 text-orange-400" />
          Rotorua Cricket Squads
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Our <span className="text-orange-500">Teams</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          From top-tier BOPCA Premier Grade competition to grassroots junior pathways and future-ready women's cricket, explore the teams that represent BOPISC with pride.
        </p>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TEAMS_DATA.map((team) => (
          <div
            key={team.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl overflow-hidden transition-all shadow-2xl flex flex-col justify-between group"
          >
            <div>
              {/* Image Banner */}
              <div className="aspect-[16/9] relative overflow-hidden">
                <img
                  src={team.image}
                  alt={team.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-orange-500 text-slate-950 text-xs font-black uppercase tracking-wider shadow">
                  {team.category}
                </span>
              </div>

              {/* Team Info */}
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="text-2xl font-black text-white group-hover:text-orange-400 transition-colors uppercase">
                  {team.name}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {team.description}
                </p>

                {/* Team Roster Specs */}
                <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-bold">Captain</span>
                    <span className="font-bold text-white truncate block">{team.captain}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-bold">Head Coach</span>
                    <span className="font-bold text-orange-400 truncate block">{team.coach}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-bold">Manager</span>
                    <span className="font-bold text-amber-300 truncate block">{team.manager}</span>
                  </div>
                </div>

                {/* Key Achievements */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-orange-400 block">
                    Recent Squad Milestones:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {team.achievements.map((ach, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 pt-0">
              <button
                onClick={() => onNavigate('players')}
                className="w-full py-3 rounded-xl bg-slate-950 hover:bg-orange-500/10 border border-slate-800 hover:border-orange-500/40 text-orange-400 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Player Profiles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
