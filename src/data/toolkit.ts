export type ToolkitCapability = {
  id: string
  index: string
  title: string
  shortFocus: string
  description: string
  frameNote: string
}

export const toolkitContent = {
  eyebrow: 'The Creative Toolkit',
  headline: 'Every Frame Has a Purpose.',
  supporting:
    'Tools change, but intent stays the same: every cut, color shift, and sound cue should earn its place in the story.',
  capabilities: [
    {
      id: 'storytelling',
      index: '01',
      title: 'Storytelling',
      shortFocus: 'Narrative & emotional arc',
      description:
        'Finding the narrative, shaping the pacing, and building emotional connections.',
      frameNote: 'Structure before spectacle — knowing what to leave out.',
    },
    {
      id: 'editing',
      index: '02',
      title: 'Editing',
      shortFocus: 'Rhythm & continuity',
      description:
        'Turning raw footage into a cohesive, engaging viewing experience.',
      frameNote: 'Cutting on breath, movement, and emotional momentum.',
    },
    {
      id: 'color-grading',
      index: '03',
      title: 'Color Grading',
      shortFocus: 'Mood & tonal balance',
      description:
        'Creating a visual mood through color, contrast, and tonal balance.',
      frameNote: 'Guiding the viewer’s eye with restrained, natural contrast.',
    },
    {
      id: 'sound-design',
      index: '04',
      title: 'Sound Design',
      shortFocus: 'Texture & atmosphere',
      description:
        'Using sound, music, ambience, and timing to make visuals feel alive.',
      frameNote: 'Half the emotion of a frame lives in what you hear.',
    },
    {
      id: 'motion-graphics',
      index: '05',
      title: 'Motion Graphics',
      shortFocus: 'Clarity in motion',
      description:
        'Adding motion and visual explanations when they genuinely improve the story.',
      frameNote: 'Purposeful typography and clean visual explanations.',
    },
    {
      id: 'creative-direction',
      index: '06',
      title: 'Creative Direction',
      shortFocus: 'Visual language',
      description:
        'Making visual decisions that support the message, audience, and overall experience.',
      frameNote: 'Aligning concept, tone, and audience from first frame to final export.',
    },
  ] satisfies ToolkitCapability[],
}
