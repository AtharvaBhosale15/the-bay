import React, { useState } from 'react';
import { Calendar, Trophy, MapPin, Clock, Award, Shield, CheckCircle2, ChevronRight, Sparkles, Users, FileText } from 'lucide-react';
import { FIXTURES_DATA, STANDINGS_DATA } from '../data/clubData';
import { Fixture } from '../types';
import { MatchPreviewModal } from './MatchPreviewModal';

interface FixturesResultsSectionProps {
  onOpenPreview?: (fixture: Fixture) => void;
  initialPreviewFixture?: Fixture | null;
}

export const FixturesResultsSection: React.FC<FixturesResultsSectionProps> = ({ onOpenPreview, initialPreviewFixture }) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'standings'>('upcoming');
  const [selectedPreviewFixture, setSelectedPreviewFixture] = useState<Fixture | null>(initialPreviewFixture || null);

  const upcomingFixtures = FIXTURES_DATA.filter((f) => f.status === 'Upcoming');
  const completedFixtures = FIXTURES_DATA.filter((f) => f.status === 'Completed');

  const handleOpenPreview = (fixture: Fixture) => {
    if (onOpenPreview) {
      onOpenPreview(fixture);
    } else {
      setSelectedPreviewFixture(fixture);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <Calendar className="w-4 h-4 text-orange-400" />
          BOPCA Premier Grade Schedule
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Fixtures & <span className="text-orange-500">Results</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          Follow BOPISC’s pursuit of the Bay of Plenty Premier Championship. Track upcoming match dates, past scorecards, and current league standings.
        </p>
      </div>

      {/* Navigation Switcher */}
      <div className="flex justify-center">
        <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl inline-flex gap-2">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'upcoming'
                ? 'bg-orange-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Upcoming Fixtures ({upcomingFixtures.length})
          </button>
          
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'completed'
                ? 'bg-orange-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Past Results ({completedFixtures.length})
          </button>

          <button
            onClick={() => setActiveTab('standings')}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'standings'
                ? 'bg-orange-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            League Table
          </button>
        </div>
      </div>

      {/* UPCOMING FIXTURES TAB */}
      {activeTab === 'upcoming' && (
        <div className="space-y-6">
          {upcomingFixtures.map((fixture) => (
            <div
              key={fixture.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl p-6 sm:p-8 transition-all shadow-xl space-y-6 overflow-hidden max-w-full min-w-0"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Team Vs Team */}
                <div className="flex items-center gap-4 sm:gap-6 w-full md:w-auto justify-center md:justify-start min-w-0">
                  <div className="text-center space-y-1 shrink-0">
                    <span className="text-lg sm:text-2xl font-black text-white block">BOPISC</span>
                    <span className="text-[10px] font-bold uppercase text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded">
                      Bay of Plenty
                    </span>
                  </div>

                  <span className="text-xl sm:text-2xl font-black text-slate-600 px-1 sm:px-2 shrink-0">VS</span>

                  <div className="text-center space-y-1 min-w-0">
                    <span className="text-lg sm:text-2xl font-black text-white block truncate">{fixture.opponent}</span>
                    <span className="text-[10px] font-bold uppercase text-slate-400 bg-slate-800 px-2 py-0.5 rounded inline-block">
                      Premier Grade
                    </span>
                  </div>
                </div>

                {/* Date & Location */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-slate-300 max-w-full">
                  <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 whitespace-nowrap">
                    <Calendar className="w-4 h-4 text-orange-400 shrink-0" />
                    {fixture.date}
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 whitespace-nowrap">
                    <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                    {fixture.time}
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 truncate max-w-full">
                    <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                    <span className="truncate">{fixture.venue}</span>
                  </span>
                </div>

                {/* Match Format Tag */}
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-amber-500/10 border border-amber-500/30 text-amber-300 shrink-0">
                  {fixture.format}
                </span>

              </div>

              {fixture.resultSummary && (
                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-400 font-medium text-center sm:text-left">
                    <span>Match Notes: </span>
                    <strong className="text-slate-200">{fixture.resultSummary}</strong>
                  </div>

                  <button
                    onClick={() => handleOpenPreview(fixture)}
                    className="w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 cursor-pointer shrink-0"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950 shrink-0" />
                    <span>Match Preview & Squad</span>
                    <ChevronRight className="w-4 h-4 text-slate-950 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* MATCH PREVIEW & 12-MAN SQUAD MODAL */}
      <MatchPreviewModal
        fixture={selectedPreviewFixture}
        isOpen={!!selectedPreviewFixture}
        onClose={() => setSelectedPreviewFixture(null)}
      />

      {/* COMPLETED RESULTS TAB */}
      {activeTab === 'completed' && (
        <div className="space-y-6">
          {completedFixtures.map((fixture) => (
            <div
              key={fixture.id}
              className="bg-slate-900/90 border border-orange-500/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-md border border-orange-500/20 mb-2 inline-block">
                    {fixture.format}
                  </span>
                  <h3 className="text-lg font-black text-white">
                    BOPISC vs {fixture.opponent}
                  </h3>
                  <span className="text-xs text-slate-400">{fixture.date} • {fixture.venue}</span>
                </div>

                <div className="text-center md:text-right">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    {fixture.resultSummary}
                  </span>
                </div>
              </div>

              {/* Score breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase block">BOPISC Premier XI</span>
                    <span className="text-xl font-black text-orange-400">{fixture.bopiscScore}</span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase block">{fixture.opponent}</span>
                    <span className="text-xl font-black text-slate-300">{fixture.opponentScore}</span>
                  </div>
                </div>
              </div>

              {/* Top Performers */}
              {fixture.topPerformers && (
                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-bold text-white">Top Performers:</span>
                    <span className="text-slate-300">{fixture.topPerformers}</span>
                  </div>
                  {fixture.manOfMatch && (
                    <span className="text-orange-400 font-bold bg-orange-500/10 px-2.5 py-1 rounded border border-orange-500/20">
                      MoM: {fixture.manOfMatch}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* LEAGUE TABLE STANDINGS TAB */}
      {activeTab === 'standings' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-black text-white uppercase">BOPCA Premier Grade 2026 Standings</h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">Updated July 2026</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-4">Rank</th>
                  <th className="p-4">Team</th>
                  <th className="p-4 text-center">Played</th>
                  <th className="p-4 text-center">Won</th>
                  <th className="p-4 text-center">Lost</th>
                  <th className="p-4 text-center">NRR</th>
                  <th className="p-4 text-center">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-medium">
                {STANDINGS_DATA.map((row) => (
                  <tr
                    key={row.rank}
                    className={`hover:bg-slate-800/50 transition-colors ${
                      row.rank === 1 ? 'bg-orange-500/10 text-white font-bold' : ''
                    }`}
                  >
                    <td className="p-4 font-black text-orange-400">#{row.rank}</td>
                    <td className="p-4 font-bold text-white flex items-center gap-2">
                      {row.team}
                      {row.rank === 1 && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-amber-500 text-slate-950">
                          League Leaders
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">{row.played}</td>
                    <td className="p-4 text-center text-emerald-400 font-bold">{row.won}</td>
                    <td className="p-4 text-center text-rose-400">{row.lost}</td>
                    <td className="p-4 text-center font-mono">{row.nrr}</td>
                    <td className="p-4 text-center font-black text-amber-400 text-base">{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
