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
  youtubeUrl?: string
  externalUrl?: string
  isPlaceholder: boolean
}

export function getYouTubeId(url?: string): string | null {
  if (!url) return null
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  )
  return match ? match[1] : null
}

export function getProjectThumbnail(project: ProjectItem): string | undefined {
  if (project.thumbnailUrl) return project.thumbnailUrl
  const ytId = getYouTubeId(project.youtubeUrl)
  return ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : undefined
}

/**
 * Selected projects edited by Jahid Hassan.
 * Add more entries here or update categories/notes anytime.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'qpf-01',
    slug: 'gas-station-fishing-lures',
    title: 'We Bought Fishing Lures From a Gas Station! 🎣⛽',
    category: 'Cinematic',
    year: 'YouTube',
    duration: 'Quack Pack Fishing',
    role: 'Cinematic Storytelling · Video Editing · Pacing & Sound Design',
    summary:
      'Cinematic storytelling edit for Quack Pack Fishing, shaping an unexpected gas-station lure challenge into a cohesive outdoor narrative.',
    storyNote:
      'Focused on narrative build-up, comedic timing, atmospheric sound design, and visual momentum.',
    tools: ['Storytelling', 'Editing', 'Sound Design'],
    aspect: 'wide',
    paletteAccent: '#174A8B',
    thumbnailUrl: 'https://i.ytimg.com/vi/lQXAJeo-T_o/hqdefault.jpg',
    youtubeUrl: 'https://youtu.be/lQXAJeo-T_o',
    externalUrl: 'https://youtu.be/lQXAJeo-T_o',
    isPlaceholder: false,
  },
  {
    id: 'qpf-02',
    slug: 'bass-pro-vs-academy-sports',
    title: 'Bass Pro Shops vs Academy Sports Budget Fishing Challenge',
    category: 'Cinematic',
    year: 'YouTube',
    duration: 'Quack Pack Fishing',
    role: 'Cinematic Storytelling · Video Editing · Rhythm & Color',
    summary:
      'A head-to-head budget fishing challenge edited for Quack Pack Fishing with clear visual storytelling and energetic pacing.',
    storyNote:
      'Structured the comparison arc cleanly from gear selection to on-the-water payoff.',
    tools: ['Storytelling', 'Editing', 'Color Grading'],
    aspect: 'tall',
    paletteAccent: '#0B1728',
    thumbnailUrl: 'https://i.ytimg.com/vi/467_fRDz0VQ/hqdefault.jpg',
    youtubeUrl: 'https://youtu.be/467_fRDz0VQ',
    externalUrl: 'https://youtu.be/467_fRDz0VQ',
    isPlaceholder: false,
  },
  {
    id: 'qpf-03',
    slug: 'disney-world-giant-bass',
    title: 'We Fished Disney World for GIANT Bass!',
    category: 'Cinematic',
    year: 'YouTube',
    duration: 'Quack Pack Fishing',
    role: 'Cinematic Storytelling · Video Editing · Sound & Music',
    summary:
      'Adventure-driven fishing story for Quack Pack Fishing, blending travel atmosphere with high-energy catch moments.',
    storyNote:
      'Balanced location immersion, music cues, and tight cutaways to keep viewers engaged.',
    tools: ['Storytelling', 'Editing', 'Sound Design'],
    aspect: 'standard',
    paletteAccent: '#58B8F5',
    thumbnailUrl: 'https://i.ytimg.com/vi/cDX3usWap7Q/hqdefault.jpg',
    youtubeUrl: 'https://youtu.be/cDX3usWap7Q',
    externalUrl: 'https://youtu.be/cDX3usWap7Q',
    isPlaceholder: false,
  },
  {
    id: 'qpf-04',
    slug: 'catch-a-fish-lizard-gets-bigger',
    title: 'Every time I Catch a Fish, My Lizard Gets BIGGER!',
    category: 'Cinematic',
    year: 'YouTube',
    duration: 'Quack Pack Fishing',
    role: 'Cinematic Storytelling · Video Editing · Motion & Pacing',
    summary:
      'Concept-led fishing episode for Quack Pack Fishing, edited to escalate stakes and humor with every catch.',
    storyNote:
      'Crafted clear visual progression and punchy transitions around the central challenge.',
    tools: ['Editing', 'Motion Graphics', 'Sound Design'],
    aspect: 'standard',
    paletteAccent: '#174A8B',
    thumbnailUrl: 'https://i.ytimg.com/vi/2VcRjy4xbM4/hqdefault.jpg',
    youtubeUrl: 'https://youtu.be/2VcRjy4xbM4',
    externalUrl: 'https://youtu.be/2VcRjy4xbM4',
    isPlaceholder: false,
  },
]
