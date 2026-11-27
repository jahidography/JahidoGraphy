import React, { useMemo, useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  getProjectThumbnail,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'
import { ProjectModal } from './ProjectModal'

export const SelectedWorkSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Work')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Work') return PROJECTS
    return PROJECTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="work" className="bg-[#F5F7FA] pb-28 pt-10 text-[#0B1728]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-t border-[#174A8B]/15 pt-16 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#174A8B] uppercase">
              Selected Work · The Creative Showreel
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Selected Frames. Different Stories.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#0B1728]/75">
            Every project starts with a different idea. The goal is to find the visual language
            that tells it best.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-[#0B1728] text-[#F5F7FA] shadow-sm'
                    : 'border border-[#174A8B]/20 bg-white/70 text-[#0B1728]/75 hover:border-[#174A8B] hover:text-[#0B1728]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Editorial Asymmetrical Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const colSpan =
              project.aspect === 'wide'
                ? 'md:col-span-7'
                : project.aspect === 'tall'
                  ? 'md:col-span-5'
                  : index % 2 === 0
                    ? 'md:col-span-6'
                    : 'md:col-span-6'

            return (
              <article
                key={project.id}
                className={`${colSpan} group flex flex-col overflow-hidden rounded-2xl border border-[#174A8B]/15 bg-white shadow-[0_12px_36px_rgba(11,23,40,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#58B8F5] hover:shadow-[0_20px_50px_rgba(23,74,139,0.14)]`}
              >
                {/* Media Frame */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1728] text-left focus-visible:ring-2 focus-visible:ring-[#58B8F5]"
                  aria-label={`Open ${project.title}`}
                >
                  {(() => {
                    const thumb = getProjectThumbnail(project)
                    if (thumb) {
                      return (
                        <div className="relative h-full w-full">
                          <img
                            src={thumb}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-[#0B1728]/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#58B8F5] text-[#0B1728] shadow-lg">
                              <Play className="h-6 w-6 fill-current" />
                            </span>
                          </div>
                        </div>
                      )
                    }
                    return (
                      <div
                        className="flex h-full w-full flex-col justify-between p-6 text-[#F5F7FA]"
                        style={{
                          background: `linear-gradient(135deg, #0B1728 0%, ${project.paletteAccent} 100%)`,
                        }}
                      >
                        <div className="flex items-center justify-between text-xs font-medium tracking-wider text-[#8ECDF5] uppercase">
                          <span>{project.category}</span>
                          <span>{project.duration}</span>
                        </div>
                        <div className="my-auto flex items-center gap-3">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8ECDF5]/40 bg-[#0B1728]/50 text-[#8ECDF5] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#58B8F5] group-hover:text-[#0B1728]">
                            <Play className="h-5 w-5 fill-current" />
                          </span>
                          <span className="text-xs tracking-wide text-[#F5F7FA]/75">
                            Click to preview project
                          </span>
                        </div>
                        <div className="text-[11px] text-[#8ECDF5]/70">
                          Placeholder frame · Ready for real thumbnail/video
                        </div>
                      </div>
                    )
                  })()}
                </button>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#174A8B]">
                      <span>{project.category}</span>
                      {project.isPlaceholder && (
                        <span className="rounded bg-[#8ECDF5]/30 px-2 py-0.5 text-[11px] text-[#0B1728]">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0B1728] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0B1728]/75">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#174A8B]/10 pt-4">
                    <span className="text-xs font-medium text-[#0B1728]/60">{project.role}</span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#174A8B] transition hover:text-[#58B8F5]"
                    >
                      <span>View</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
