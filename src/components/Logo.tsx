import React from 'react';

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ compact = false, dark = false }) => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl brand-gradient shadow-md shadow-indigo-500/25">
        <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none">
          <path
            d="M8 18v-1.5m5 5.5V14m5 10V12m5 8.5v-5m5 3.5v-2"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="28" cy="10" r="2.6" fill="#A5F3FC" />
        </svg>
      </div>
      {!compact && (
        <span
          className={`font-display text-[17px] font-bold tracking-tight ${
            dark ? 'text-white' : 'text-slate-900'
          }`}
        >
          InterviewMate{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            AI
          </span>
        </span>
      )}
    </div>
  );
};
