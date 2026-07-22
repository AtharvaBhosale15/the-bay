import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Trophy, Bell } from 'lucide-react';
import { TabType } from '../types';

interface NextMatchCountdownProps {
  onNavigate?: (tab: TabType) => void;
  onOpenPreview?: (fixtureId?: string) => void;
}

export const NextMatchCountdown: React.FC<NextMatchCountdownProps> = ({ onNavigate, onOpenPreview }) => {
  // Target date: Saturday July 25, 2026 11:00 AM
  const targetDate = new Date("2026-07-25T11:00:00+12:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 2, hours: 14, minutes: 22, seconds: 45 }); // Display fallback countdown
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="w-full bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-orange-500/20 rounded-2xl p-5 sm:p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden my-4 max-w-full min-w-0">
      {/* Background Accent glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center gap-4 w-full min-w-0 max-w-full">
        {/* Match Header Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider max-w-full truncate">
          <Trophy className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span className="truncate">BOPCA Premier Grade Round 8</span>
        </div>

        {/* Teams Title */}
        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight break-words max-w-full">
          BOPISC <span className="text-orange-500">vs</span> Mt Maunganui CC
        </h3>

        {/* Date, Time & Venue Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300 font-medium w-full">
          <span className="inline-flex items-center gap-1.5 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800 text-[11px] sm:text-xs">
            <Calendar className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            Sat, 25 July 2026
          </span>
          <span className="inline-flex items-center gap-1.5 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800 text-[11px] sm:text-xs">
            <Clock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            11:00 AM NZST
          </span>
          <span className="inline-flex items-center gap-1.5 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800 text-[11px] sm:text-xs max-w-full truncate">
            <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span className="truncate">Smallbone Park Oval 1</span>
          </span>
        </div>

        {/* 4-Box Countdown Grid - 100% Fluid Width */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-md mx-auto pt-1">
          {[
            { label: 'DAYS', value: timeLeft.days },
            { label: 'HOURS', value: timeLeft.hours },
            { label: 'MINS', value: timeLeft.minutes },
            { label: 'SECS', value: timeLeft.seconds },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center min-w-0">
              <div className="w-full h-14 sm:h-16 bg-slate-900/90 border border-orange-500/30 rounded-xl flex items-center justify-center shadow-inner relative group hover:border-orange-500 transition-colors p-1 overflow-hidden">
                <span className="text-lg sm:text-2xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-300 truncate">
                  {String(item.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold text-orange-400/90 tracking-wider uppercase mt-1 truncate">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="w-full pt-1">
          <button
            onClick={() => {
              if (onOpenPreview) {
                onOpenPreview('fix-1');
              }
              if (onNavigate) {
                onNavigate('fixtures');
              }
            }}
            className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5 shrink-0" />
            <span>Match Preview & Squad</span>
          </button>
        </div>
      </div>
    </div>
  );
};
