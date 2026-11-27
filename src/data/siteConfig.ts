export type AvailabilityStatus = {
  label: string
  isAvailable: boolean
  note?: string
}

export type SocialLink = {
  name: 'YouTube' | 'Instagram' | 'LinkedIn' | 'Facebook' | 'Email'
  label: string
  href: string
  isPlaceholder: boolean
}

export const siteConfig = {
  brandName: 'JahidoGraphy',
  founderName: 'Jahid Hassan',
  location: 'Bangladesh',
  tagline: 'Stories, Told Through Visuals.',
  closingStatement: 'Made with curiosity. Built through stories.',
  copyrightYear: new Date().getFullYear(),

  // Update this manually to reflect real availability
  availability: {
    label: 'Available for Select Projects',
    isAvailable: true,
    note: 'Configurable in src/data/siteConfig.ts',
  } satisfies AvailabilityStatus,

  navItems: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Ideas', href: '#ideas' },
    { label: 'Contact', href: '#contact' },
  ],

  contactEmail: 'hello@jahidography.com', // Replace with Jahid's real email

  // Replace placeholder URLs with Jahid's real profile links
  socialLinks: [
    {
      name: 'YouTube',
      label: 'YouTube',
      href: '',
      isPlaceholder: true,
    },
    {
      name: 'Instagram',
      label: 'Instagram',
      href: '',
      isPlaceholder: true,
    },
    {
      name: 'LinkedIn',
      label: 'LinkedIn',
      href: '',
      isPlaceholder: true,
    },
    {
      name: 'Facebook',
      label: 'Facebook',
      href: '',
      isPlaceholder: true,
    },
  ] satisfies SocialLink[],
} as const
