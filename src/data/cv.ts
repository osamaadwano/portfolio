export const profile = {
  name: 'Osama Adwan',
  title: 'Video Editor · Post-Production',
  location: 'As suwayda, Syria',
  phone: '+963 939 651 766',
  email: 'vosamaqiadwan@gmail.com',
  summary:
    'Video Editor with professional experience since 2022 and advanced proficiency in Adobe Premiere Pro. Skilled across the full post-production pipeline — editing, color, sound, motion graphics, and VFX — for advertising, marketing, VSL, news, tourism, and social.',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Intermediate (B1/B2)' },
  ],
} as const

export type WorkBin = {
  id: string
  label: string
  note: string
  accent: string
  src: string
  /** Still frame. The card shows this instead of decoding the video. */
  poster: string
  /** Seconds. Shown on the card so the file is not opened until playback. */
  duration: number
}

export const workBins: WorkBin[] = [
  {
    id: 'highly-edited-ad',
    label: 'HIGHLY EDITED',
    note: 'Direct-response ad · captions & pace',
    accent: '#ff6d8a',
    src: 'projects/upload/highly-edited-ad.mp4',
    poster: 'projects/thumbs/highly-edited-ad.jpg',
    duration: 102.98,
  },
  {
    id: 'simpler-edited-ad',
    label: 'SIMPLER EDIT',
    note: 'Talking-head ad · clean and direct',
    accent: '#f0a35a',
    src: 'projects/upload/simpler-edited-ad.mp4',
    poster: 'projects/thumbs/simpler-edited-ad.jpg',
    duration: 142.11,
  },
  {
    id: 'reel-01',
    label: 'REEL 01',
    note: 'Showreel cut · pacing & polish',
    accent: '#00f0ff',
    src: 'projects/upload/reel-01.mp4',
    poster: 'projects/thumbs/reel-01.jpg',
    duration: 55.5,
  },
  {
    id: 'study-zone',
    label: 'STUDY ZONE',
    note: 'Educational promo · narrative rhythm',
    accent: '#b8ff3c',
    src: 'projects/upload/study-zone.mp4',
    poster: 'projects/thumbs/study-zone.jpg',
    duration: 46.1,
  },
  {
    id: 'al-madraj',
    label: 'المدرج',
    note: 'Location story · atmosphere & grade',
    accent: '#7b8cff',
    src: 'projects/upload/al-madraj.mp4',
    poster: 'projects/thumbs/al-madraj.jpg',
    duration: 85.45,
  },
  {
    id: 'maryam',
    label: 'مريم',
    note: 'Portrait edit · color & sound',
    accent: '#6dff9a',
    src: 'projects/upload/maryam.mp4',
    poster: 'projects/thumbs/maryam.jpg',
    duration: 58.7,
  },
  {
    id: 'apeex',
    label: 'APEEX',
    note: 'Brand / product spot',
    accent: '#e8c547',
    src: 'projects/upload/apeex.mp4',
    poster: 'projects/thumbs/apeex.jpg',
    duration: 25.29,
  },
  {
    id: 'harry-potter',
    label: 'HARRY POTTER',
    note: 'Fan edit · motion & cut',
    accent: '#5ad0c8',
    src: 'projects/upload/harry-potter.mp4',
    poster: 'projects/thumbs/harry-potter.jpg',
    duration: 18.77,
  },
  {
    id: 'one-piece',
    label: 'ONE PIECE',
    note: 'Fan edit · energy & timing',
    accent: '#8ab4ff',
    src: 'projects/upload/one-piece.mp4',
    poster: 'projects/thumbs/one-piece.jpg',
    duration: 20.1,
  },
]


export type ExperienceClip = {
  id: string
  role: string
  org: string
  period: string
  track: 'V1' | 'V2' | 'A1'
  bullets: string[]
  width: string
}

export const experience: ExperienceClip[] = [
  {
    id: 'sara',
    role: 'Video Editor',
    org: 'Sara Group — Tourism & Travel',
    period: 'Nov 2025 – Present',
    track: 'V1',
    width: '28%',
    bullets: [
      'Edit tourism content into engaging visual narratives.',
      'Pacing, color, and sound tailored to travel promo.',
    ],
  },
  {
    id: 'news',
    role: 'News Media Video Editor',
    org: 'News Media Organization',
    period: 'Sep 2024 – Oct 2026',
    track: 'V1',
    width: '42%',
    bullets: [
      'Average 2–3 news videos per day under tight deadlines.',
      'Broadcast-consistent pacing, sound, and graphics.',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Video Editor',
    org: 'Self-Employed · Remote',
    period: '2022 – Present',
    track: 'V2',
    width: '72%',
    bullets: [
      '50+ projects across marketing, ads, VSL, and social.',
      '10–15 recurring retainer clients; on-time delivery.',
      'Full pipeline: cut, grade, sound, motion, finish.',
    ],
  },
  {
    id: 'vsl',
    role: 'Freelance VSL Video Editor',
    org: 'U.S.-based Company · Remote',
    period: 'Contract',
    track: 'A1',
    width: '36%',
    bullets: [
      'VSL content with direct-response editing techniques.',
    ],
  },
]

export type SkillScope = {
  id: string
  label: string
  group: string
}

export const skills: SkillScope[] = [
  { id: 'pr', label: 'Premiere Pro', group: 'Software' },
  { id: 'ae', label: 'After Effects', group: 'Software' },
  { id: 'ps', label: 'Photoshop', group: 'Software' },
  { id: 'capcut', label: 'CapCut', group: 'Software' },
  { id: 'canva', label: 'Canva', group: 'Software' },
  { id: 'narrative', label: 'Narrative structure', group: 'Editing' },
  { id: 'story', label: 'Visual storytelling', group: 'Editing' },
  { id: 'pace', label: 'Pacing & rhythm', group: 'Editing' },
  { id: 'footage', label: 'Footage selection', group: 'Editing' },
  { id: 'project', label: 'Story-driven editing', group: 'Editing' },
  { id: 'correction', label: 'Color correction', group: 'Color' },
  { id: 'grade', label: 'Color grading', group: 'Color' },
  { id: 'treatment', label: 'Visual consistency', group: 'Color' },
  { id: 'sound', label: 'Sound design & effects', group: 'Sound' },
  { id: 'music', label: 'Music integration', group: 'Sound' },
  { id: 'sync', label: 'Audio synchronization', group: 'Sound' },
  { id: 'mograph', label: 'Motion graphics', group: 'Motion & VFX' },
  { id: 'comp', label: 'Compositing', group: 'Motion & VFX' },
  { id: 'key', label: 'Chroma key / green screen', group: 'Motion & VFX' },
  { id: 'vfx', label: 'Visual effects', group: 'Motion & VFX' },
  { id: 'ads', label: 'Advertising', group: 'Industries' },
  { id: 'marketing', label: 'Marketing', group: 'Industries' },
  { id: 'vsl', label: 'VSL / Direct Response', group: 'Industries' },
  { id: 'news', label: 'News & Media', group: 'Industries' },
  { id: 'tourism', label: 'Tourism & Travel', group: 'Industries' },
  { id: 'social', label: 'Social Media', group: 'Industries' },
]
