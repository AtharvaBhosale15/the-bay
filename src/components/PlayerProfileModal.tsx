import React from 'react';
import { X, Trophy, Award, Sparkles, Instagram, Facebook, Shield, Activity, Star } from 'lucide-react';
import { Player } from '../types';

interface PlayerProfileModalProps {
  player: Player | null;
  onClose: () => void;
}

export const PlayerProfileModal: React.FC<PlayerProfileModalProps> = ({ player, onClose }) => {
  if (!player) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-orange-500/30 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl relative my-8 text-slate-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Banner */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            
            {/* Player Photo with Jersey Badge */}
            <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-orange-500/50 relative shadow-2xl shrink-0">
              <img
                src={player.photoUrl}
                alt={player.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-md bg-orange-500 text-slate-950 font-black text-xs">
                #{player.jerseyNumber}
              </span>
            </div>

            {/* Player Name & Badges */}
            <div className="space-y-3 text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  {player.role}
                </span>
                {player.isCaptain && (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-300" />
                    Premier Captain
                  </span>
                )}
                {player.isFeatured && (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Featured Legend
                  </span>
                )}
              </div>

              <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                {player.name}
              </h2>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-semibold text-slate-400">
                <span>🏏 Batting: <strong className="text-white">{player.battingStyle}</strong></span>
                <span>⚾ Bowling: <strong className="text-white">{player.bowlingStyle}</strong></span>
              </div>

              {player.sponsorName && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                  <Shield className="w-3.5 h-3.5 text-orange-400" />
                  <span>Sponsored by: <strong className="text-orange-400">{player.sponsorName}</strong></span>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Modal Body: Career Statistics */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-orange-500" />
              BOPCA Premier Grade Career Statistics
            </h3>

            {/* Batting Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-white">{player.matches}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Matches</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-orange-400">{player.runs}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Total Runs</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-amber-400">{player.battingAvg}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Batting Avg</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-sky-400">{player.strikeRate}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Strike Rate</span>
              </div>
            </div>

            {/* Bowling Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-amber-300">{player.highestScore}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Highest Score</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-emerald-400">{player.wickets}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Wickets</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-purple-400">{player.economy}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Economy</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                <span className="block text-xl font-black text-rose-400">{player.bestBowling}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Best Bowling</span>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-orange-400">Player Biography</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              {player.bio}
            </p>
          </div>

          {/* Key Achievements */}
          {player.achievements && player.achievements.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-widest text-orange-400">Honours & Milestones</h3>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                {player.achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                    <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Social Links */}
          {player.socialLinks && (
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-slate-400 font-bold">Follow Player:</span>
              {player.socialLinks.instagram && (
                <a
                  href={player.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-orange-400 hover:text-white"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {player.socialLinks.facebook && (
                <a
                  href={player.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-orange-400 hover:text-white"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Close Player Card
          </button>
        </div>

      </div>
    </div>
  );
};
