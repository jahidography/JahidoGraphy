import React, { useMemo, useState } from 'react'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { IDEA_TOPICS, ideasContent, type IdeaTopic } from '../data/ideas'

export const IdeasSection: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<IdeaTopic>('All')

  const filteredIdeas = useMemo(() => {
    if (selectedTopic === 'All') return ideasContent.entries
    return ideasContent.entries.filter((entry) => entry.topic === selectedTopic)
  }, [selectedTopic])

  return (
    <section id="ideas" className="bg-[#F5F7FA] py-24 text-[#0B1728] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#174A8B] uppercase">
              {ideasContent.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
              {ideasContent.headline}
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-[#0B1728]/75">
            {ideasContent.supporting}
          </p>
        </div>

        {/* Topic Filters */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter ideas by topic">
          {IDEA_TOPICS.map((topic) => {
            const active = selectedTopic === topic
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition sm:text-sm ${
                  active
                    ? 'bg-[#174A8B] text-[#F5F7FA]'
                    : 'border border-[#174A8B]/20 bg-white text-[#0B1728]/75 hover:border-[#174A8B]'
                }`}
              >
                {topic}
              </button>
            )
          })}
        </div>

        {/* Ideas Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredIdeas.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between rounded-2xl border border-[#174A8B]/15 bg-white p-6 shadow-sm transition hover:border-[#58B8F5] hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5 text-[#174A8B]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {entry.topic} · {entry.format}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#8ECDF5]/25 px-2 py-0.5 text-[11px] text-[#0B1728]">
                      {entry.language}
                    </span>
                    {entry.isPlaceholder && (
                      <span className="rounded border border-[#174A8B]/20 px-2 py-0.5 text-[11px] text-[#0B1728]/60">
                        Placeholder
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#0B1728]">
                  {entry.title}
                </h3>

                {entry.banglaTitle && (
                  <p className="mt-1.5 text-base font-medium text-[#174A8B]" lang="bn">
                    {entry.banglaTitle}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[#0B1728]/75">
                  {entry.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#174A8B]/10 pt-4">
                {entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174A8B] hover:text-[#58B8F5]"
                  >
                    <span>Explore Piece</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-[#0B1728]/50">
                    Add URL in <code className="text-[#174A8B]">src/data/ideas.ts</code> when published
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
