import React, { useState } from 'react'
import { toolkitContent } from '../data/toolkit'

export const ToolkitSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(toolkitContent.capabilities[0].id)

  return (
    <section className="relative bg-[#174A8B] py-24 text-[#F5F7FA] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8ECDF5] uppercase">
              {toolkitContent.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
              {toolkitContent.headline}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#F5F7FA]/85">
            {toolkitContent.supporting}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {toolkitContent.capabilities.map((cap) => {
            const isActive = activeId === cap.id
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveId(cap.id)}
                onMouseEnter={() => setActiveId(cap.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-[#8ECDF5] bg-[#0B1728] shadow-[0_18px_40px_rgba(11,23,40,0.35)]'
                    : 'border-[#8ECDF5]/20 bg-[#0B1728]/45 hover:border-[#8ECDF5]/50 hover:bg-[#0B1728]/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#8ECDF5]">
                    <span>{cap.index}</span>
                    <span className="text-[#8ECDF5]/75">{cap.shortFocus}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F7FA]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F5F7FA]/80">
                    {cap.description}
                  </p>
                </div>

                <div
                  className={`mt-6 border-t pt-4 text-xs leading-relaxed transition-colors duration-200 ${
                    isActive
                      ? 'border-[#58B8F5]/40 text-[#8ECDF5]'
                      : 'border-[#8ECDF5]/10 text-[#F5F7FA]/55'
                  }`}
                >
                  {cap.frameNote}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
