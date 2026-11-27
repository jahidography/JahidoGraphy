import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journeyContent } from '../data/story'

gsap.registerPlugin(ScrollTrigger)

export const JourneySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.journey-statement', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.journey-statements',
          start: 'top 78%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B1728] py-28 text-[#F5F7FA] sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#58B8F5]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Scroll-driven personal statements */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8ECDF5] uppercase">
              {journeyContent.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.1] sm:text-5xl">
              {journeyContent.headline}
            </h2>

            <div className="journey-statements mt-10 space-y-6">
              {journeyContent.statements.map((line, i) => (
                <p
                  key={i}
                  className="journey-statement border-l-2 border-[#58B8F5]/50 pl-5 text-lg leading-relaxed text-[#F5F7FA]/85 sm:text-xl"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Extensible Creative Milestones */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#8ECDF5]/15 bg-[#174A8B]/20 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-[#8ECDF5]">
                  Creative Record
                </h3>
                <span className="text-xs text-[#F5F7FA]/55">Evolving Timeline</span>
              </div>

              <ol className="space-y-6">
                {journeyContent.milestones.map((item) => (
                  <li
                    key={item.id}
                    className="relative rounded-xl border border-[#8ECDF5]/12 bg-[#0B1728]/70 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-[#58B8F5] uppercase">
                        {item.phase}
                      </span>
                      {item.isPlaceholder && (
                        <span className="rounded bg-[#174A8B]/70 px-2 py-0.5 text-[10px] text-[#8ECDF5]">
                          Editable Slot
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-lg font-semibold text-[#F5F7FA]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FA]/75">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
