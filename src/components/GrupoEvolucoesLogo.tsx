import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  compact?: boolean;
}

export const GrupoEvolucoesLogo: React.FC<LogoProps> = ({
  className = '',
  showText = true,
  compact = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-full bg-slate-950 border border-slate-700/80 shrink-0 ${
          compact ? 'w-9 h-9 p-1.5' : 'w-14 h-14 p-2.5'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 92" className="w-full h-full" fill="none">
          {/* Outer White/Light Interlocking Triangle Arm */}
          <path
            d="M50 8L12 76H76L68 62H36L56 26L50 8Z"
            className="fill-white"
          />
          {/* Cobalt Blue Right Interlocking Arm */}
          <path
            d="M56 14L90 76H52L60 62H72L48 20L56 14Z"
            fill="#1D70D8"
          />
          {/* Crimson Red Bottom/Inner Interlocking Arm */}
          <path
            d="M22 82H84L76 68H30L46 38L38 28L12 76L22 82Z"
            fill="#D91E2A"
          />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-tight whitespace-nowrap ${
              compact ? 'text-sm' : 'text-lg'
            } text-slate-900 dark:text-white`}
          >
            Grupo Evoluções
          </span>
          {!compact && (
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 whitespace-nowrap">
              Soluções Inteligentes
            </span>
          )}
        </div>
      )}
    </div>
  );
};
