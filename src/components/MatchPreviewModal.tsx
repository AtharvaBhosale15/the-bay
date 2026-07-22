import React, { useState } from 'react';
import { X, Calendar, MapPin, Clock, Trophy, Users, Shield, FileText, Sparkles, Activity, Award } from 'lucide-react';
import { Fixture } from '../types';

interface MatchPreviewModalProps {
  fixture: Fixture | null;
  isOpen: boolean;
  onClose: () => void;
}

export const MatchPreviewModal: React.FC<MatchPreviewModalProps> = ({ fixture, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'squad'>('preview');

  if (!isOpen || !fixture || !fixture.preview) return null;

  const { preview } = fixture;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 border-t sm:border border-orange-500/30 rounded-t-3xl sm:rounded-3xl w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] flex flex-col shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 relative shrink-0 space-y-3 sm:space-y-4">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer z-20 border border-slate-700/50 shadow-md"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pr-8 sm:pr-0">
            <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] sm:text-xs font-black uppercase tracking-wider inline-flex items-center gap-1 shrink-0">
              <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              {fixture.format}
            </span>
            <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-slate-800 text-slate-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider shrink-0">
              {fixture.status} Match Preview
            </span>
          </div>

          {/* Teams Header Title */}
          <div className="space-y-1 pr-6 sm:pr-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-tight">
              BOPISC <span className="text-orange-500">vs</span> {fixture.opponent}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5 shrink-0">
                <Calendar className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                {fixture.date}
              </span>
              <span className="flex items-center gap-1.5 shrink-0">
                <Clock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                {fixture.time}
              </span>
              <span className="flex items-center gap-1.5 shrink-0">
                <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                {fixture.venue}
              </span>
            </div>
          </div>

          {/* Sub-Tab Navigation - Grid 2 Equal Columns on Mobile */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 sm:px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                activeTab === 'preview'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-md shadow-orange-500/20'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Match Write-Up</span>
            </button>

            <button
              onClick={() => setActiveTab('squad')}
              className={`px-3 sm:px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                activeTab === 'squad'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-md shadow-orange-500/20'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>12-Man Squad <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-slate-950/20 text-[10px]">{preview.squad.length}</span></span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1 bg-slate-950/70">
          
          {/* TAB 1: MATCH PREVIEW WRITE-UP */}
          {activeTab === 'preview' && (
            <div className="space-y-4 sm:space-y-6 animate-fadeIn">
              
              {/* Editorial Headline */}
              <div className="bg-gradient-to-r from-orange-500/15 via-slate-900 to-amber-500/15 border border-orange-500/30 rounded-2xl p-4 sm:p-5 space-y-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Official Matchday Editorial
                </span>
                <h3 className="text-base sm:text-lg md:text-xl font-black text-white leading-snug">
                  {preview.headline}
                </h3>
              </div>

              {/* Main Tactical Write-Up */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-sm">
                <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
                  <FileText className="w-4 h-4 text-orange-400 shrink-0" />
                  Match Analysis & Team Outlook
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal">
                  {preview.writeUp}
                </p>
              </div>

              {/* Pitch Report & Key Matchup */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                
                {/* Pitch Report */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-amber-400" />
                    Pitch & Conditions Report
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {preview.pitchReport}
                  </p>
                </div>

                {/* Key Matchup */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <span className="text-[10px] font-black text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-orange-400" />
                    Key Matchup to Watch
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {preview.keyMatchup}
                  </p>
                </div>
              </div>

              {/* Head-to-Head & Form Guide */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Head-to-Head History</span>
                  <span className="text-xs font-black text-white">{preview.headToHead}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold uppercase">BOPISC Form</span>
                    <div className="flex gap-1 mt-1">
                      {preview.formGuideBopisc.map((res, i) => (
                        <span key={i} className={`w-6 h-6 rounded-md text-[10px] font-black flex items-center justify-center ${res === 'W' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'}`}>
                          {res}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold uppercase">{fixture.opponent} Form</span>
                    <div className="flex gap-1 mt-1">
                      {preview.formGuideOpponent.map((res, i) => (
                        <span key={i} className={`w-6 h-6 rounded-md text-[10px] font-black flex items-center justify-center ${res === 'W' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'}`}>
                          {res}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: 12-MEMBER SQUAD */}
          {activeTab === 'squad' && (
            <div className="space-y-4 sm:space-y-5 animate-fadeIn">
              
              {/* Header Info Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900 p-3.5 sm:p-4 rounded-2xl border border-slate-800">
                <div className="space-y-0.5">
                  <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                    <Shield className="w-4 h-4 text-orange-400 shrink-0" />
                    Named 12-Member Matchday Roster
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Official BOPISC playing 11 plus 12th man substitute for Round 8.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs font-extrabold uppercase shrink-0 self-start sm:self-auto">
                  Squad Confirmed
                </span>
              </div>

              {/* Responsive 12-Member Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                {preview.squad.map((member, index) => (
                  <div
                    key={member.id}
                    className={`bg-slate-900/90 border rounded-2xl p-3 flex items-start gap-3 relative transition-all hover:border-orange-500/50 shadow-sm ${
                      member.is12thMan 
                        ? 'border-amber-500/40 bg-amber-950/10' 
                        : member.isCaptain 
                          ? 'border-orange-500/50 bg-orange-950/10' 
                          : 'border-slate-800'
                    }`}
                  >
                    {/* Player Image with Jersey Badge */}
                    <div className="relative shrink-0 mt-0.5">
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-slate-700"
                      />
                      <span className="absolute -bottom-1 -right-1 bg-slate-950 text-orange-400 font-black text-[9px] px-1.5 py-0.5 rounded border border-orange-500/40 shadow">
                        #{member.jerseyNumber}
                      </span>
                    </div>

                    {/* Player Info Details */}
                    <div className="min-w-0 flex-1 space-y-1">
                      
                      {/* Name & Role Badges */}
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-xs sm:text-sm font-black text-white">
                          {index + 1}. {member.name}
                        </span>

                        {member.isCaptain && (
                          <span className="text-[9px] font-black uppercase text-orange-400 bg-orange-500/20 border border-orange-500/30 px-1.5 py-0.2 rounded shrink-0">
                            (C)
                          </span>
                        )}
                        {member.isViceCaptain && (
                          <span className="text-[9px] font-black uppercase text-amber-400 bg-amber-500/20 border border-amber-500/30 px-1.5 py-0.2 rounded shrink-0">
                            (VC)
                          </span>
                        )}
                        {member.isWicketkeeper && (
                          <span className="text-[9px] font-black uppercase text-sky-400 bg-sky-500/20 border border-sky-500/30 px-1.5 py-0.2 rounded shrink-0">
                            (WK)
                          </span>
                        )}
                        {member.is12thMan && (
                          <span className="text-[9px] font-black uppercase text-rose-400 bg-rose-500/20 border border-rose-500/30 px-1.5 py-0.2 rounded shrink-0">
                            (12th Man)
                          </span>
                        )}
                      </div>

                      {/* Tactical Role */}
                      <span className="block text-[11px] font-bold text-orange-400 uppercase tracking-wide">
                        {member.role}
                      </span>

                      {/* Batting & Bowling Styles */}
                      <div className="text-[10px] text-slate-400 space-x-1">
                        <span>{member.battingStyle}</span>
                        <span>•</span>
                        <span>{member.bowlingStyle}</span>
                      </div>

                      {/* Stats Pill */}
                      <div className="pt-0.5">
                        <span className="text-[9px] font-semibold text-slate-300 bg-slate-800/90 border border-slate-700/60 px-2 py-0.5 rounded-md inline-block">
                          {member.seasonStats}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-3.5 sm:p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0 gap-3">
          <span className="text-[11px] sm:text-xs text-slate-400 truncate">
            BOPISC Official Match Center • Smallbone Park Oval 1
          </span>
          <button
            onClick={onClose}
            className="px-4 sm:px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase transition-colors shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
