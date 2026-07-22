import React, { useState, useEffect } from 'react';
import { Trophy, Calendar, ChevronRight, Zap, Radio } from 'lucide-react';
import { TabType } from '../types';

interface LiveScoreTickerProps {
  onNavigate: (tab: TabType) => void;
}

export const LiveScoreTicker: React.FC<LiveScoreTickerProps> = ({ onNavigate }) => {
  const [tickerIndex, setTickerIndex] = useState(0);

  const updates = [
    {
      type: "LIVE SCORE",
      text: "BOPCA Premier Grade Round 7: BOPISC 284/6 (50.0 ov) def. Otumoetai Cadets 212 all out (44.2 ov) by 72 runs!",
      highlight: "Lovely Sandhu 84 (62) & 3/28"
    },
    {
      type: "NEXT MATCH",
      text: "Sat 25 July @ 11:00 AM: BOPISC vs Mount Maunganui CC at Smallbone Park Oval 1 (Match of the Round)",
      highlight: "Free Admission"
    },
    {
      type: "FUNDRAISING",
      text: "Support Our Overseas Pro & Junior Pathway Campaign: $18,450 / $25,000 Raised (73%)",
      highlight: "Donate Online Today"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % updates.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [updates.length]);

  const current = updates[tickerIndex];

  return (
    <div className="w-full bg-slate-950 border-b border-orange-500/20 text-xs sm:text-sm text-slate-300 py-2 px-3 sm:px-6 relative overflow-hidden z-30 max-w-full">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 overflow-hidden">
          {/* Badge */}
          <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider bg-orange-600/20 text-orange-400 border border-orange-500/30 whitespace-nowrap shrink-0">
            <Radio className="w-3 h-3 text-orange-400 animate-pulse shrink-0" />
            <span className="hidden sm:inline">{current.type}</span>
            <span className="sm:hidden">LIVE</span>
          </span>

          {/* Scrolling / Truncated text */}
          <div className="min-w-0 flex-1 truncate flex items-center gap-2">
            <span className="font-medium text-slate-200 text-xs sm:text-sm truncate">{current.text}</span>
            <span className="hidden lg:inline-block px-2 py-0.5 rounded bg-orange-500/10 text-orange-300 text-xs font-semibold border border-orange-500/20 whitespace-nowrap shrink-0">
              {current.highlight}
            </span>
          </div>
        </div>

        {/* Action Link */}
        <div className="flex items-center gap-1 text-[11px] sm:text-xs font-semibold shrink-0">
          <button
            onClick={() => onNavigate && onNavigate('fixtures')}
            className="text-orange-400 hover:text-orange-300 flex items-center gap-0.5 sm:gap-1 transition-colors hover:underline cursor-pointer whitespace-nowrap"
          >
            <span className="hidden sm:inline">Full Scorecard & Table</span>
            <span className="sm:hidden text-[11px]">Scores</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
