import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { JahidoGraphyLogo } from './JahidoGraphyLogo'

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['home', 'work', 'about', 'ideas', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -45% 0px' }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#8ECDF5]/15 bg-[#0B1728]/92 py-3.5 backdrop-blur-md shadow-[0_8px_32px_rgba(11,23,40,0.35)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#home"
          className="text-xl sm:text-2xl focus-visible:rounded-md"
          aria-label="JahidoGraphy Home"
        >
          <JahidoGraphyLogo variant="dark" animateShutter />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {siteConfig.navItems.map((item) => {
            const isActive = activeSection === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#8ECDF5]' : 'text-[#F5F7FA]/80 hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-[#58B8F5]" />
                )}
              </a>
            )
          })}
          <a
            href="#contact"
            className="rounded-full border border-[#58B8F5]/50 bg-[#174A8B]/70 px-5 py-2 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:border-[#8ECDF5] hover:bg-[#58B8F5] hover:text-[#0B1728]"
          >
            Let’s Talk
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#8ECDF5]/20 text-[#F5F7FA] transition hover:border-[#58B8F5] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#8ECDF5]/15 bg-[#0B1728]/98 px-6 py-6 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {siteConfig.navItems.map((item) => {
              const isActive = activeSection === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#174A8B]/50 text-[#8ECDF5]'
                      : 'text-[#F5F7FA]/85 hover:bg-[#174A8B]/30'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
