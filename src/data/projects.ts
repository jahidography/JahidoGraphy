export type ProjectCategory =
  | 'All Work'
  | 'Cinematic'
  | 'Documentary & Storytelling'
  | 'Travel & Vlogs'
  | 'Social Media'
  | 'Brand & Commercial'

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Cinematic',
  'Documentary & Storytelling',
  'Travel & Vlogs',
  'Social Media',
  'Brand & Commercial',
]

export type ProjectItem = {
  id: string
  slug: string
  title: string
  category: Exclude<ProjectCategory, 'All Work'>
  year: string
  duration: string
  role: string
  summary: string
  storyNote: string
  tools: string[]
  aspect: 'wide' | 'tall' | 'standard'
  paletteAccent: string
  thumbnailUrl?: string
  videoUrl?: string
  externalUrl?: string
  isPlaceholder: boolean
}

/**
 * Replace these placeholder entries with Jahid Hassan's real projects.
 * Add real `thumbnailUrl` (WebP/AVIF/JPG) and `videoUrl` (MP4/WebM or YouTube/Vimeo embed)
 * when ready. No fabricated client names, views, or awards are used here.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    slug: 'quiet-hours-dhaka',
    title: 'Sample Slot 01 — Cinematic Visual Essay',
    category: 'Cinematic',
    year: 'Placeholder',
    duration: '02:45',
    role: 'Visual Storytelling · Editing · Color Grading · Sound Design',
    summary:
      'Placeholder for a flagship cinematic edit exploring atmosphere, rhythm, and visual pacing without relying on heavy narration.',
    storyNote:
      'Replace this entry in src/data/projects.ts with your real title, thumbnail, and video file or embed link.',
    tools: ['Editing', 'Color Grading', 'Sound Design'],
    aspect: 'wide',
    paletteAccent: '#174A8B',
    isPlaceholder: true,
  },
  {
    id: 'proj-02',
    slug: 'human-perspective-doc',
    title: 'Sample Slot 02 — Documentary Short',
    category: 'Documentary & Storytelling',
    year: 'Placeholder',
    duration: '06:18',
    role: 'Story Structure · Offline & Online Edit · Sound Mix',
    summary:
      'Placeholder for a documentary-style piece centered on real voices, quiet observations, and emotional continuity.',
    storyNote:
      'Built to showcase narrative pacing, interview assembly, and subtle ambient soundscapes.',
    tools: ['Storytelling', 'Editing', 'Audio Mixing'],
    aspect: 'tall',
    paletteAccent: '#0B1728',
    isPlaceholder: true,
  },
  {
    id: 'proj-03',
    slug: 'monsoon-road-journal',
    title: 'Sample Slot 03 — Travel & Visual Journal',
    category: 'Travel & Vlogs',
    year: 'Placeholder',
    duration: '04:10',
    role: 'Direction · Editing · Color & Rhythm',
    summary:
      'Placeholder for a travel film or personal vlog balancing spontaneous moments with intentional visual transitions.',
    storyNote:
      'Designed for natural pacing, handheld texture, and atmospheric music cues.',
    tools: ['Visual Pacing', 'Color Grading', 'Sound Design'],
    aspect: 'standard',
    paletteAccent: '#58B8F5',
    isPlaceholder: true,
  },
  {
    id: 'proj-04',
    slug: 'short-form-retention-cut',
    title: 'Sample Slot 04 — Short-Form / Reels Edit',
    category: 'Social Media',
    year: 'Placeholder',
    duration: '00:54',
    role: 'Hook Design · Motion Graphics · Sound Effects',
    summary:
      'Placeholder for a vertical Reel / YouTube Short crafted with clear visual hooks, clean typography, and tight pacing.',
    storyNote:
      'Supports vertical or horizontal preview framing inside the project viewing modal.',
    tools: ['Motion Graphics', 'Pacing', 'Sound Design'],
    aspect: 'standard',
    paletteAccent: '#174A8B',
    isPlaceholder: true,
  },
  {
    id: 'proj-05',
    slug: 'brand-narrative-film',
    title: 'Sample Slot 05 — Brand Story / VSL',
    category: 'Brand & Commercial',
    year: 'Placeholder',
    duration: '01:50',
    role: 'Creative Direction · Editing · Finishing',
    summary:
      'Placeholder for a brand film or video sales letter where clarity of message meets cinema-grade visual polish.',
    storyNote:
      'Add real client or brand collaboration details only when confirmed.',
    tools: ['Creative Direction', 'Editing', 'Color'],
    aspect: 'wide',
    paletteAccent: '#0B1728',
    isPlaceholder: true,
  },
]
