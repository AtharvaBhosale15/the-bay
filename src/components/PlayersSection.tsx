import React, { useState } from 'react';
import { Sparkles, Search, Filter, Trophy, Star, ArrowUpRight } from 'lucide-react';
import { PLAYERS_DATA } from '../data/clubData';
import { Player, PlayerRole } from '../types';
import { PlayerProfileModal } from './PlayerProfileModal';

export const PlayersSection: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePlayerModal, setActivePlayerModal] = useState<Player | null>(null);

  const roles = ['All', 'Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'];

  const filteredPlayers = PLAYERS_DATA.filter((p) => {
    const matchesRole = selectedRole === 'All' || p.role === selectedRole;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.battingStyle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <Sparkles className="w-4 h-4 text-orange-400" />
          Rotorua Premier Grade Roster
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Player <span className="text-orange-500">Profiles</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          Meet the stars representing Bay of Plenty Indian Sports Club (BOPISC). Click any player card to view complete career statistics, batting/bowling averages, and honours.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search player name or role..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        {/* Role Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedRole === role
                  ? 'bg-orange-500 text-slate-950 shadow-md font-black'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

      </div>

      {/* Player Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPlayers.map((player) => (
          <div
            key={player.id}
            onClick={() => setActivePlayerModal(player)}
            className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/60 rounded-2xl overflow-hidden transition-all transform hover:-translate-y-1.5 cursor-pointer group shadow-2xl flex flex-col justify-between relative"
          >
            <div>
              {/* Card Image Banner */}
              <div className="aspect-[3/4] relative overflow-hidden bg-slate-950">
                <img
                  src={player.photoUrl}
                  alt={player.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Jersey Number Tag */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-orange-500 text-slate-950 font-black text-xs shadow">
                  #{player.jerseyNumber}
                </span>

                {/* Captain Badge */}
                {player.isCaptain && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider flex items-center gap-1 shadow">
                    <Star className="w-3 h-3 fill-slate-950" />
                    Captain
                  </span>
                )}

                {/* Role Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-orange-500/30 text-orange-400 text-[10px] font-black uppercase">
                    {player.role}
                  </span>
                  <span className="text-[10px] font-bold text-slate-300">
                    {player.battingStyle.split(' ')[0]}
                  </span>
                </div>
              </div>

              {/* Player Card Details */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-black text-white group-hover:text-orange-400 transition-colors truncate">
                  {player.name}
                </h3>

                {/* Mini Stat Chips */}
                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-center text-xs">
                  <div>
                    <span className="block text-[9px] text-slate-500 font-bold uppercase">Runs</span>
                    <span className="font-black text-white">{player.runs}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-500 font-bold uppercase">Avg</span>
                    <span className="font-black text-orange-400">{player.battingAvg}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-500 font-bold uppercase">Wkts</span>
                    <span className="font-black text-amber-400">{player.wickets}</span>
                  </div>
                </div>

                {player.sponsorName && (
                  <p className="text-[11px] text-slate-400 truncate">
                    Sponsored by <strong className="text-orange-400">{player.sponsorName}</strong>
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Card Action */}
            <div className="px-5 pb-5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePlayerModal(player);
                }}
                className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-orange-500 text-slate-300 hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Full Career Stats</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Player Modal */}
      <PlayerProfileModal
        player={activePlayerModal}
        onClose={() => setActivePlayerModal(null)}
      />

    </div>
  );
};
