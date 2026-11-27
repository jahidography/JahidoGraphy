import React, { Suspense, lazy, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { ShutterFallback } from './ShutterFallback'

const ShutterCanvas3D = lazy(() =>
  import('./ShutterCanvas3D').then((m) => ({ default: m.ShutterCanvas3D }))
)

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B1728] bg-editorial-grid-dark pt-24 pb-16"
    >
      {/* Subtle atmospheric radial depth using only brand blues */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-[#174A8B]/28 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#58B8F5]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Editorial Typography Column */}
        <div className="lg:col-span-7">
          {/* Configurable Availability Indicator */}
          <div className="hero-reveal mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#8ECDF5]/25 bg-[#174A8B]/30 px-4 py-1.5 text-xs font-medium tracking-wide text-[#8ECDF5]">
            <span
              className={`h-2 w-2 rounded-full ${
                siteConfig.availability.isAvailable ? 'bg-[#58B8F5]' : 'bg-[#8ECDF5]/40'
              }`}
            />
            <span>{siteConfig.availability.label}</span>
          </div>

          <h1 className="hero-reveal font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F7FA] sm:text-6xl lg:text-[4.5rem]">
            Stories, Told Through{' '}
            <span className="text-[#8ECDF5]">Visuals.</span>
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-lg leading-relaxed text-[#F5F7FA]/80 sm:text-xl">
            I’m Jahid — a visual storyteller exploring ideas, emotions, and the world through
            the lens of creativity.
          </p>

          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#58B8F5] px-7 py-3.5 text-sm font-semibold text-[#0B1728] transition-all duration-200 hover:bg-[#8ECDF5] focus-visible:ring-2 focus-visible:ring-[#8ECDF5]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-[#8ECDF5]/35 px-7 py-3.5 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:border-[#8ECDF5] hover:bg-[#174A8B]/40"
            >
              Get to Know Me
            </a>
          </div>
        </div>

        {/* Interactive 3D Camera-Shutter Centerpiece */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto h-[340px] w-full max-w-[460px] sm:h-[420px] lg:h-[490px]">
            <Suspense fallback={<ShutterFallback mode="hero" />}>
              <ShutterCanvas3D mode="hero" />
            </Suspense>
            <p className="pointer-events-none mt-2 text-center text-xs tracking-widest text-[#8ECDF5]/55 uppercase">
              Move pointer to shift perspective
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#intro"
        aria-label="Scroll to introduction"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium tracking-widest text-[#8ECDF5]/70 uppercase transition hover:text-[#8ECDF5] sm:inline-flex"
      >
        <span>Step Inside</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  )
}
