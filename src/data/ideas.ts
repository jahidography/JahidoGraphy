export type IdeaFormat = 'YouTube' | 'Short-Form' | 'Article' | 'Breakdown'

export type IdeaTopic =
  | 'All'
  | 'Visual Storytelling'
  | 'Filmmaking'
  | 'Technology'
  | 'Science & Psychology'
  | 'Digital Awareness'
  | 'Creativity & Career'

export const IDEA_TOPICS: IdeaTopic[] = [
  'All',
  'Visual Storytelling',
  'Filmmaking',
  'Technology',
  'Science & Psychology',
  'Digital Awareness',
  'Creativity & Career',
]

export type IdeaEntry = {
  id: string
  title: string
  banglaTitle?: string
  topic: Exclude<IdeaTopic, 'All'>
  format: IdeaFormat
  summary: string
  language: 'EN' | 'BN' | 'EN / BN'
  url?: string
  isPlaceholder: boolean
}

/**
 * Flexible content structure for "Beyond the Edit: Things Worth Exploring".
 * Supports both English and Bangla (Unicode) titles and descriptions.
 * Add real YouTube links, articles, or breakdowns without changing layout code.
 */
export const ideasContent: {
  eyebrow: string
  headline: string
  supporting: string
  entries: IdeaEntry[]
} = {
  eyebrow: 'Beyond the Edit',
  headline: 'Things Worth Exploring.',
  supporting:
    'A growing notebook of films, breakdowns, and essays on visual storytelling, science, psychology, technology, and digital awareness—for curious minds in Bangladesh and beyond.',
  entries: [
    {
      id: 'idea-01',
      title: 'Placeholder: Why Pacing Changes How We Feel a Story',
      banglaTitle: 'নমুনা: গল্পের ছন্দ ও গতির মনস্তত্ত্ব',
      topic: 'Visual Storytelling',
      format: 'YouTube',
      language: 'EN / BN',
      summary:
        'Placeholder slot for a video essay or breakdown. Replace with your real video title, Bangla description, and YouTube URL in src/data/ideas.ts.',
      isPlaceholder: true,
    },
    {
      id: 'idea-02',
      title: 'Placeholder: Digital Awareness & Spotting Online Scams',
      banglaTitle: 'নমুনা: অনলাইন প্রতারণা ও ডিজিটাল সচেতনতা',
      topic: 'Digital Awareness',
      format: 'Short-Form',
      language: 'BN',
      summary:
        'Placeholder for Bangla-first educational shorts helping everyday internet users recognize manipulation, phishing, and digital traps.',
      isPlaceholder: true,
    },
    {
      id: 'idea-03',
      title: 'Placeholder: Curiosity, Science & Seeing the Everyday Differently',
      banglaTitle: 'নমুনা: বিজ্ঞান, কৌতূহল এবং চারপাশকে নতুনভাবে দেখা',
      topic: 'Science & Psychology',
      format: 'Article',
      language: 'EN / BN',
      summary:
        'Placeholder for written reflections or mini-documentaries connecting psychology, science, and visual observation.',
      isPlaceholder: true,
    },
    {
      id: 'idea-04',
      title: 'Placeholder: Behind the Timeline — Anatomy of a Cut',
      topic: 'Filmmaking',
      format: 'Breakdown',
      language: 'EN',
      summary:
        'Placeholder for behind-the-scenes timeline breakdowns showing sound layers, color passes, and creative problem solving.',
      isPlaceholder: true,
    },
  ],
}
