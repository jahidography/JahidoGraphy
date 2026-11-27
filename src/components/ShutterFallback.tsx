import React from 'react'

type FallbackProps = {
  mode?: 'hero' | 'lens'
  perspectiveIndex?: number
}

/**
 * Lightweight SVG/CSS fallback rendered if WebGL is unavailable or disabled.
 * Preserves the camera-shutter visual motif and brand palette.
 */
export const ShutterFallback: React.FC<FallbackProps> = ({
  mode = 'hero',
  perspectiveIndex = 0,
}) => {
  const rotation = perspectiveIndex * 28

  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="Interactive camera shutter visual"
    >
      <div
        className="relative flex items-center justify-center rounded-full border border-[#8ECDF5]/25 bg-[#0B1728]/80 shadow-[0_30px_90px_rgba(8,23,40,0.75)] transition-transform duration-700"
        style={{
          width: mode === 'hero' ? 'min(72vw, 340px)' : 'min(72vw, 320px)',
          height: mode === 'hero' ? 'min(72vw, 340px)' : 'min(72vw, 320px)',
          transform: `rotate(${rotation}deg)`,
        }}
      >
        <svg viewBox="0 0 240 240" className="h-[88%] w-[88%]" fill="none">
          <circle cx="120" cy="120" r="108" stroke="#174A8B" strokeWidth="2" />
          <circle cx="120" cy="120" r="88" stroke="#58B8F5" strokeWidth="1.5" strokeOpacity="0.65" />
          <path
            d="M120 28L148 84M199 74L147 110M199 166L138 144M120 212L92 156M41 166L93 130M41 74L102 96"
            stroke="#8ECDF5"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="120" cy="120" r="38" stroke="#58B8F5" strokeWidth="2.5" fill="#174A8B" fillOpacity="0.35" />
          <circle cx="120" cy="120" r="12" fill="#8ECDF5" fillOpacity="0.85" />
        </svg>
      </div>
    </div>
  )
}
