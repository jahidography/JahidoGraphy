import React, { useState } from 'react'
import { Aperture, MapPin } from 'lucide-react'
import { introContent } from '../data/story'

export const IntroSection: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: nx * 10, y: -ny * 10 })
  }

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <section
      id="intro"
      className="relative bg-[#F5F7FA] bg-editorial-grid-light py-24 text-[#0B1728] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:px-10">
        {/* Portrait / Visual Frame Placeholder with subtle pointer depth */}
        <div className="lg:col-span-5">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative mx-auto max-w-md"
          >
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#174A8B]/20 bg-[#0B1728] p-8 text-[#F5F7FA] shadow-[0_24px_60px_rgba(11,23,40,0.14)] transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
            >
              {/* Subtle optical ring connecting back to the 3D hero shutter */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#58B8F5]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-[#8ECDF5]/15"
              />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-medium tracking-widest text-[#8ECDF5] uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <Aperture className="h-4 w-4 text-[#58B8F5]" />
                    Founder Portrait
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#F5F7FA]/70">
                    <MapPin className="h-3.5 w-3.5" />
                    Bangladesh
                  </span>
                </div>

                <div className="my-auto rounded-xl border border-dashed border-[#8ECDF5]/35 bg-[#174A8B]/20 p-6 text-center">
                  <p className="font-display text-lg font-semibold text-[#F5F7FA]">
                    Jahid Hassan
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#8ECDF5]/85">
                    Portrait / short intro video placeholder.
                  </p>
                  <p className="mt-3 text-xs text-[#F5F7FA]/60">
                    Add your real photo or silent loop clip in{' '}
                    <code className="rounded bg-[#0B1728]/80 px-1.5 py-0.5 text-[#8ECDF5]">
                      IntroSection.tsx
                    </code>
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#8ECDF5]/15 pt-4 text-xs text-[#F5F7FA]/65">
                  <span>Visual Storyteller</span>
                  <span>JahidoGraphy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Copy */}
        <div className="lg:col-span-7">
          <p className="reveal-up text-xs font-semibold tracking-[0.2em] text-[#174A8B] uppercase">
            {introContent.eyebrow}
          </p>
          <h2 className="reveal-up mt-4 font-display text-3xl font-bold leading-[1.12] text-[#0B1728] sm:text-5xl">
            {introContent.headline}
          </h2>

          <div className="reveal-up mt-8 space-y-5 text-base leading-relaxed text-[#0B1728]/80 sm:text-lg">
            {introContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
