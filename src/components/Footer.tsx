import React from 'react'
import { ArrowUp } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { JahidoGraphyLogo } from './JahidoGraphyLogo'

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#8ECDF5]/15 bg-[#08111E] py-14 text-[#F5F7FA]">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <JahidoGraphyLogo variant="dark" animateShutter className="text-2xl" />
            <p className="mt-2.5 text-sm text-[#8ECDF5]/80">{siteConfig.closingStatement}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#F5F7FA]/70 transition hover:text-[#8ECDF5]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8ECDF5]/30 text-[#8ECDF5] transition hover:border-[#58B8F5] hover:bg-[#174A8B]/50"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-[#8ECDF5]/10 pt-6 text-xs text-[#F5F7FA]/55 sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName} · {siteConfig.founderName} (
            {siteConfig.location})
          </p>
          <p>Visual Storytelling · Creative Direction · Digital Experimentation</p>
        </div>
      </div>
    </footer>
  )
}
