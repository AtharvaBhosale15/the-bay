import React from 'react';

interface BopiscLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
}

export const BopiscLogo: React.FC<BopiscLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = ''
}) => {
  const dimensions = {
    xs: 'h-7',
    sm: 'h-9',
    md: 'h-12',
    lg: 'h-18',
    xl: 'h-24'
  };

  return (
    <div className={`inline-flex flex-col items-center justify-center select-none max-w-full ${className}`}>
      {/* SVG Crest Logo */}
      <div className={`relative ${dimensions[size]} aspect-[3.5/1] flex items-center justify-center max-w-full`}>
        <svg viewBox="0 0 560 160" className="w-full h-full drop-shadow-[0_4px_12px_rgba(249,115,22,0.3)]">
          <defs>
            <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="50%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background Glow Ring */}
          <circle cx="280" cy="70" r="65" fill="url(#sunGlow)" />

          {/* Left Indian Decorative Filigree Scrolls */}
          <g stroke="url(#orangeGrad)" strokeWidth="4" fill="none" opacity="0.95">
            <path d="M 200 70 C 160 30, 110 30, 80 60 C 50 90, 80 120, 130 90 C 170 70, 190 80, 210 90" />
            <path d="M 170 50 C 130 10, 80 20, 50 40 C 20 60, 40 90, 80 70" strokeWidth="3" />
            <path d="M 140 85 C 110 115, 60 115, 30 95" strokeWidth="2.5" />
            <circle cx="65" cy="50" r="4" fill="url(#goldGrad)" stroke="none" />
            <circle cx="105" cy="35" r="3" fill="url(#goldGrad)" stroke="none" />
            <circle cx="150" cy="45" r="3.5" fill="url(#goldGrad)" stroke="none" />
          </g>

          {/* Right Indian Decorative Filigree Scrolls */}
          <g stroke="url(#orangeGrad)" strokeWidth="4" fill="none" opacity="0.95">
            <path d="M 360 70 C 400 30, 450 30, 480 60 C 510 90, 480 120, 430 90 C 390 70, 370 80, 350 90" />
            <path d="M 390 50 C 430 10, 480 20, 510 40 C 540 60, 520 90, 480 70" strokeWidth="3" />
            <path d="M 420 85 C 450 115, 500 115, 530 95" strokeWidth="2.5" />
            <circle cx="495" cy="50" r="4" fill="url(#goldGrad)" stroke="none" />
            <circle cx="455" cy="35" r="3" fill="url(#goldGrad)" stroke="none" />
            <circle cx="410" cy="45" r="3.5" fill="url(#goldGrad)" stroke="none" />
          </g>

          {/* Center Circular Arched Crest */}
          <circle cx="280" cy="62" r="54" fill="url(#orangeGrad)" stroke="url(#goldGrad)" strokeWidth="3" />
          <circle cx="280" cy="62" r="48" fill="none" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Majestic Tiger Head Graphics */}
          <g transform="translate(232, 18) scale(0.95)">
            {/* Ears */}
            <path d="M 12 30 L 25 10 L 40 25 Z" fill="#f97316" stroke="#000" strokeWidth="2" />
            <path d="M 88 30 L 75 10 L 60 25 Z" fill="#f97316" stroke="#000" strokeWidth="2" />
            <path d="M 18 26 L 25 15 L 34 23 Z" fill="#10b981" />
            <path d="M 82 26 L 75 15 L 66 23 Z" fill="#10b981" />

            {/* Main Face Contour */}
            <path d="M 20 35 C 20 15, 80 15, 80 35 C 95 55, 90 80, 50 90 C 10 80, 5 55, 20 35 Z" fill="#ffffff" stroke="#000000" strokeWidth="3" />

            {/* Tiger Orange Patches & Stripes */}
            <path d="M 22 35 C 22 25, 78 25, 78 35 C 80 50, 75 65, 50 68 C 25 65, 20 50, 22 35 Z" fill="#f97316" />
            
            {/* Green Accent Stripe */}
            <path d="M 60 30 C 70 30, 75 40, 72 55 C 65 52, 60 40, 60 30 Z" fill="#10b981" opacity="0.9" />

            {/* Black Tiger Stripes */}
            <path d="M 50 20 L 50 34 M 42 22 L 46 32 M 58 22 L 54 32" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <path d="M 24 40 L 38 43 M 22 50 L 36 50 M 24 60 L 38 56" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <path d="M 76 40 L 62 43 M 78 50 L 64 50 M 76 60 L 62 56" stroke="#000" strokeWidth="3" strokeLinecap="round" />

            {/* Eyes */}
            <ellipse cx="36" cy="45" rx="6" ry="4" fill="#fef08a" stroke="#000" strokeWidth="1.5" />
            <ellipse cx="64" cy="45" rx="6" ry="4" fill="#fef08a" stroke="#000" strokeWidth="1.5" />
            <circle cx="36" cy="45" r="2.5" fill="#000" />
            <circle cx="64" cy="45" r="2.5" fill="#000" />

            {/* Nose & Muzzle */}
            <path d="M 45 56 L 55 56 L 50 63 Z" fill="#000000" />
            <path d="M 50 63 L 50 72 M 50 72 C 40 72, 36 66, 36 66 M 50 72 C 60 72, 64 66, 64 66" stroke="#000" strokeWidth="2.5" fill="none" />
            
            {/* Muzzle White Background */}
            <path d="M 34 62 C 34 58, 66 58, 66 62 C 66 75, 34 75, 34 62 Z" fill="#ffffff" stroke="#000000" strokeWidth="1.5" opacity="0.3" />

            {/* Whiskers */}
            <path d="M 30 66 L 12 63 M 30 69 L 14 70 M 30 72 L 16 77" stroke="#000000" strokeWidth="1.5" />
            <path d="M 70 66 L 88 63 M 70 69 L 86 70 M 70 72 L 84 77" stroke="#000000" strokeWidth="1.5" />
          </g>

          {/* Ribbon Banner at Center Bottom */}
          <g transform="translate(190, 102)">
            {/* Ribbon Background Ends */}
            <path d="M 0 15 L 20 0 L 25 32 L 0 32 Z" fill="#b45309" stroke="#000" strokeWidth="1" />
            <path d="M 180 15 L 160 0 L 155 32 L 180 32 Z" fill="#b45309" stroke="#000" strokeWidth="1" />

            {/* Main Ribbon Body */}
            <rect x="15" y="4" width="150" height="28" rx="4" fill="#ffffff" stroke="url(#goldGrad)" strokeWidth="2.5" />
            <rect x="18" y="7" width="144" height="22" rx="2" fill="#fff7ed" />

            {/* Ribbon Text */}
            <text x="90" y="20" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900" fontFamily="sans-serif" letterSpacing="1">
              BOPISC
            </text>
            <text x="90" y="28" textAnchor="middle" fill="#ea580c" fontSize="7.5" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">
              Estd. 1958
            </text>
          </g>
        </svg>
      </div>

      {/* Subtitle Text */}
      {showSubtitle && (
        <div className="text-center mt-1 w-full max-w-full px-1">
          <span className="block text-xs sm:text-sm font-black uppercase tracking-wide sm:tracking-widest text-orange-400 leading-tight py-0.5 whitespace-normal">
            Bay of Plenty Indian Sports Club <span className="text-[10px] text-orange-300 font-normal lowercase">inc</span>
          </span>
        </div>
      )}
    </div>
  );
};
