import React, { useEffect } from 'react'
import { ExternalLink, Film, X } from 'lucide-react'
import { getYouTubeId, type ProjectItem } from '../data/projects'

type ProjectModalProps = {
  project: ProjectItem | null
  onClose: () => void
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1728]/85 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#8ECDF5]/25 bg-[#0B1728] text-[#F5F7FA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#8ECDF5]/15 px-6 py-4">
          <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#8ECDF5] uppercase">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.duration}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#8ECDF5]/25 text-[#F5F7FA] transition hover:border-[#58B8F5] hover:bg-[#174A8B]/50"
            aria-label="Close project viewer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Video / Media Stage */}
        <div className="aspect-video w-full bg-[#060E1A]">
          {(() => {
            const ytId = getYouTubeId(project.youtubeUrl)
            if (ytId) {
              return (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )
            }
            if (project.videoUrl) {
              return (
                <video
                  src={project.videoUrl}
                  poster={project.thumbnailUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              )
            }
            return (
              <div className="flex h-full w-full flex-col items-center justify-center border-b border-[#8ECDF5]/15 p-8 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#58B8F5]/40 bg-[#174A8B]/40 text-[#8ECDF5]">
                  <Film className="h-6 w-6" />
                </div>
                <p className="font-display text-lg font-semibold text-[#F5F7FA]">
                  Video Preview Placeholder
                </p>
                <p className="mt-2 max-w-md text-sm text-[#8ECDF5]/80">
                  Add <code className="rounded bg-[#174A8B]/40 px-1.5 py-0.5">youtubeUrl</code> or{' '}
                  <code className="rounded bg-[#174A8B]/40 px-1.5 py-0.5">videoUrl</code> in{' '}
                  <code className="rounded bg-[#174A8B]/40 px-1.5 py-0.5">src/data/projects.ts</code>{' '}
                  to enable click-to-play playback here.
                </p>
              </div>
            )
          })()}
        </div>

        {/* Project Details */}
        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 id="project-modal-title" className="font-display text-2xl font-bold sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#8ECDF5]">{project.role}</p>
            </div>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#58B8F5]/40 bg-[#174A8B]/40 px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition hover:bg-[#58B8F5] hover:text-[#0B1728]"
              >
                <span>Watch External Link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="text-base leading-relaxed text-[#F5F7FA]/85">{project.summary}</p>

          <div className="rounded-xl border border-[#8ECDF5]/15 bg-[#174A8B]/20 p-4 text-sm text-[#8ECDF5]/90">
            <span className="font-semibold text-[#F5F7FA]">Production Note: </span>
            {project.storyNote}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[#8ECDF5]/25 px-3 py-1 text-xs font-medium text-[#8ECDF5]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
