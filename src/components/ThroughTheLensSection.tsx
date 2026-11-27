import React, { Suspense, lazy, useState } from 'react'
import { Eye } from 'lucide-react'
import { ShutterFallback } from './ShutterFallback'

const ShutterCanvas3D = lazy(() =>
  import('./ShutterCanvas3D').then((m) => ({ default: m.ShutterCanvas3D }))
)

const PERSPECTIVES = [
  {
    label: 'Look closer.',
    caption: 'Attention to small details changes what the audience notices first.',
  },
  {
    label: 'Find another perspective.',
    caption: 'Shifting the angle reframes the exact same moment into a new emotion.',
  },
  {
    label: 'Every frame tells a different story.',
    caption: 'Light, timing, and restraint turn observation into visual narrative.',
  },
] as const

export const ThroughTheLensSection: React.FC = () => {
  const [perspectiveIndex, setPerspectiveIndex] = useState(0)

  return (
    <section className="relative overflow-hidden bg-[#0B1728] bg-editorial-grid-dark py-24 text-[#F5F7FA] sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#8ECDF5] uppercase">
            <Eye className="h-3.5 w-3.5 text-[#58B8F5]" />
            Signature 3D Experience
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Through the Lens.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F5F7FA]/75">
            The way we frame something changes the story we tell about it. Select a perspective
            below or move your pointer across the shutter.
          </p>

          <div className="mt-8 space-y-3" role="group" aria-label="Perspective selector">
            {PERSPECTIVES.map((item, idx) => {
              const active = perspectiveIndex === idx
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setPerspectiveIndex(idx)}
                  className={`w-full rounded-xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? 'border-[#58B8F5] bg-[#174A8B]/45'
                      : 'border-[#8ECDF5]/15 bg-[#174A8B]/10 hover:border-[#8ECDF5]/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-semibold text-[#F5F7FA]">
                      {item.label}
                    </span>
                    <span className="text-xs font-medium text-[#8ECDF5]">0{idx + 1}</span>
                  </div>
                  {active && (
                    <p className="mt-2 text-sm leading-relaxed text-[#8ECDF5]/90">
                      {item.caption}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto h-[340px] w-full max-w-[540px] rounded-3xl border border-[#8ECDF5]/15 bg-[#08111E]/70 p-4 sm:h-[440px]">
            <Suspense fallback={<ShutterFallback mode="lens" perspectiveIndex={perspectiveIndex} />}>
              <ShutterCanvas3D mode="lens" perspectiveIndex={perspectiveIndex} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}
