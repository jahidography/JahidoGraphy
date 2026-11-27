import React from 'react'

type LogoProps = {
  variant?: 'dark' | 'light' | 'mono'
  compact?: boolean
  animateShutter?: boolean
  className?: string
}

/**
 * JahidoGraphy Brand Mark
 * The "O" incorporates a 6-blade camera aperture/shutter motif while
 * remaining immediately legible as a wordmark at normal reading sizes.
 */
export const JahidoGraphyLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  compact = false,
  animateShutter = false,
  className = '',
}) => {
  const textColor =
    variant === 'light'
      ? 'text-[#0B1728]'
      : variant === 'mono'
        ? 'text-current'
        : 'text-[#F5F7FA]'

  const accentStroke =
    variant === 'mono'
      ? 'currentColor'
      : variant === 'light'
        ? '#174A8B'
        : '#58B8F5'

  const outerStroke =
    variant === 'mono'
      ? 'currentColor'
      : variant === 'light'
        ? '#0B1728'
        : '#8ECDF5'

  const ShutterMark = (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${
        compact ? 'h-8 w-8' : 'h-[0.92em] w-[0.92em] -mx-[0.02em] translate-y-[0.06em]'
      }`}
    >
      <circle cx="18" cy="18" r="15.2" stroke={outerStroke} strokeWidth="2.4" />
      <g
        className={
          animateShutter
            ? 'origin-center transition-transform duration-700 ease-out group-hover:rotate-45 group-hover:scale-95'
            : 'origin-center'
        }
      >
        <path
          d="M18 3.5L22.2 12.6M30.5 10.7L22.6 16.4M30.5 25.3L21.2 21.8M18 32.5L13.8 23.4M5.5 25.3L13.4 19.6M5.5 10.7L14.8 14.2"
          stroke={accentStroke}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="5.6" stroke={outerStroke} strokeWidth="1.8" />
      </g>
    </svg>
  )

  if (compact) {
    return (
      <span className={`group inline-flex items-center ${className}`} aria-label="JahidoGraphy">
        {ShutterMark}
      </span>
    )
  }

  return (
    <span
      className={`group inline-flex items-baseline font-display font-bold tracking-[-0.03em] select-none ${textColor} ${className}`}
    >
      <span>Jahid</span>
      {ShutterMark}
      <span>Graphy</span>
    </span>
  )
}
