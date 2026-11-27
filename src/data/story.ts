export type StoryMilestone = {
  id: string
  phase: string
  title: string
  description: string
  isPlaceholder?: boolean
}

export const introContent = {
  eyebrow: 'The Person Behind the Brand',
  headline: 'Not Just Making Videos. Making Things Mean Something.',
  paragraphs: [
    'I’m Jahid Hassan, a visual storyteller and creative thinker from Bangladesh.',
    'I work with visuals, sound, rhythm, and narrative to turn raw footage and ideas into stories people can feel.',
    'From cinematic edits to everyday observations, I’m interested in the details that make a story memorable.',
    'JahidoGraphy is my space to create, experiment, share ideas, and document the journey of becoming better at what I do.',
  ],
}

export const journeyContent = {
  eyebrow: 'The Storyteller',
  headline: 'Still Figuring It Out. Still Creating.',
  statements: [
    'I’m not here because I’ve figured everything out.',
    'I’m here because I’m curious enough to keep exploring.',
    'Through filmmaking, technology, storytelling, and the things I learn along the way, I’m trying to understand the world a little better—and communicate what I discover.',
    'This is a record of that process.',
  ],
  // Extensible structure for Jahid to add real life/creative milestones later
  milestones: [
    {
      id: 'm1',
      phase: 'Chapter 01 · Observation',
      title: 'Learning to see before learning to cut',
      description:
        'Placeholder milestone — add your real starting point, early experiments, or first camera/editing memory in src/data/story.ts.',
      isPlaceholder: true,
    },
    {
      id: 'm2',
      phase: 'Chapter 02 · Craft & Rhythm',
      title: 'Exploring pacing, sound, and visual emotion',
      description:
        'Placeholder milestone — document the projects, genres, or breakthroughs that shaped your editing voice.',
      isPlaceholder: true,
    },
    {
      id: 'm3',
      phase: 'Chapter 03 · JahidoGraphy',
      title: 'Building an evolving creative laboratory',
      description:
        'Combining visual storytelling, technology, science, psychology, and everyday curiosity into one personal identity.',
      isPlaceholder: false,
    },
  ] satisfies StoryMilestone[],
}
