export const siteUrl = 'https://ijustseen.vercel.app';

export const person = {
  name: 'Andrei Eroshenkov',
  firstName: 'Andrei',
  lastName: 'Eroshenkov',
  alternateNames: ['ijustseen', 'Андрей Ерошенков'] as const,
  role: 'Full-stack developer',
  age: 18,
  locationNow: 'Novi Sad, Serbia',
  locationNext: 'Linz, Austria',
  moveWhen: 'September 2026',
  email: 'anordgame@gmail.com',
  phone: '+381621921089',
  phoneDisplay: '+381 62 192 1089',
  github: 'ijustseen',
  githubUrl: 'https://github.com/ijustseen',
  linkedinUrl: 'https://www.linkedin.com/in/andrei-eroshenkov/',
  telegram: 'andr_ewtf',
  telegramUrl: 'https://t.me/andr_ewtf',
  twitter: 'ijustseen_you',
  twitterUrl: 'https://twitter.com/ijustseen_you',
  discord: 'ijustseen',
  discordUrl: 'https://discord.com/users/ijustseen',
  cvUrl: '/cv.pdf',
  photo: '/profile.jpg',
} as const;

export const availability = {
  status: 'Open to work',
  lookingFor: ['Internships', 'Working student', 'Freelance', 'Remote'],
  note: 'Moving to Linz in September to start a BSc in Artificial Intelligence at JKU. Available now remotely, and on-site in Austria from September.',
} as const;

export const hero = {
  kicker: 'Relocating to Linz · September 2026',
  headline: 'Shipped products. Real teams. Next stop: AI in Austria.',
  lead: 'Full-stack developer with a Levi9 internship and two Regional App Challenge awards. I like automating my own problems — housing search, flashcards, course building — then turning that into a product. Incoming BSc in Artificial Intelligence at JKU Linz.',
} as const;

export const seo = {
  title: 'Andrei Eroshenkov — Full-stack developer',
  description:
    'Andrei Eroshenkov (ijustseen) — full-stack developer. Levi9 intern, Regional App Challenge winner. Next.js, TypeScript, React Native. Incoming BSc AI at JKU Linz. Open to internships in Austria.',
} as const;

export const nowItems = [
  'Graduated specialized IT gymnasium on 18 June 2026',
  'Accepted to JKU Linz — BSc Artificial Intelligence',
  'Moving to Austria in September',
  'Building tools for problems I actually have',
] as const;

export interface ExperienceItem {
  id: string;
  kind: 'work' | 'award';
  org: string;
  title: string;
  context: string;
  summary: string;
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: 'levi9',
    kind: 'work',
    org: 'Levi9',
    title: 'High School Internship',
    context: 'Project-based · C# / Git',
    summary:
      'Worked in a team of interns under mentor supervision. Built with C# and Git, and saw how professional software development is organized inside an IT company — planning, reviews, and delivery, not just solo coding.',
    tags: ['C#', '.NET', 'Git', 'Team delivery'],
  },
  {
    id: 'rac9',
    kind: 'award',
    org: 'Regional App Challenge 9',
    title: 'Special Award — Power of Innovation',
    context: 'Igor Osmokrović Award · Intruct',
    summary:
      'Recognized for Intruct, an AI-powered EdTech app that turns raw study material into structured courses. The jury awarded the “Power of Innovation — Igor Osmokrović” special prize.',
    tags: ['AI', 'EdTech', 'React Native', 'Go'],
  },
  {
    id: 'rac8',
    kind: 'award',
    org: 'Regional App Challenge 8',
    title: 'Winner — Serbia & Regional',
    context: 'Serbia, Montenegro, Bosnia and Herzegovina · Learn&Share',
    summary:
      'Won both the Serbian and regional finals with Learn&Share, a peer-to-peer skill-sharing app with live calls. Built and pitched a working product under hackathon constraints.',
    tags: ['React Native', 'LiveKit', 'Go', 'Product'],
  },
];

export interface Project {
  id: string;
  title: string;
  outcome: string;
  description: string;
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
  image?: {
    src: string;
    alt: string;
    orientation: 'portrait' | 'landscape';
  };
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'studiwohnkarte',
    title: 'StudiWohnkarte',
    outcome: 'Built for my own housing search in Linz',
    description:
      'Started as a personal map while I was looking for a place in Linz. Grew into a student housing search across Austria: listings on a map, filters, saved flats, campus markers. A real problem I had, turned into a product.',
    stack: ['Next.js', 'TypeScript'],
    liveUrl: 'https://studiwohnkarte.intruct.com/',
    githubUrl: 'https://github.com/ijustseen/wilhaben-property-map',
    image: {
      src: '/studiwohnkarte.png',
      alt: 'StudiWohnkarte map of Linz with student housing listings around JKU',
      orientation: 'landscape',
    },
    featured: true,
  },
  {
    id: 'intruct',
    title: 'Intruct',
    outcome: 'Special Award, Regional App Challenge 9',
    description:
      'AI-powered EdTech app that generates structured courses from raw text using GLM 4.7. Built to turn messy study material into a learning path you can actually follow.',
    stack: ['React Native', 'TypeScript', 'Go', 'n8n'],
    liveUrl: '',
    githubUrl: 'https://github.com/Intruct-Dev-Team/intruct-app',
    featured: true,
  },
  {
    id: 'learnshare',
    title: 'Learn&Share',
    outcome: 'Winner, Regional App Challenge 8 (Serbia + Regional)',
    description:
      'Mobile app for peer-to-peer skill sharing, including live calls. Mentors and learners meet in one product: discovery, sessions, and real-time communication.',
    stack: ['React Native', 'TypeScript', 'Go', 'LiveKit'],
    liveUrl: '',
    githubUrl: 'https://github.com/ijustseen/learn-share-app',
    image: {
      src: '/phone-learn-and-share.jpg',
      alt: 'Learn&Share student dashboard with upcoming class and tutor cards',
      orientation: 'portrait',
    },
    featured: true,
  },
  {
    id: 'doctalkie',
    title: 'DocTalkie',
    outcome: 'Built at a Next.js AI hackathon',
    description:
      'A small service that drops an AI assistant — trained on your project docs — onto any website via an NPM package. Upload documentation, get a chat widget.',
    stack: ['Next.js', 'Supabase', 'TypeScript'],
    liveUrl: 'https://doctalkie-next.vercel.app/',
    githubUrl: 'https://github.com/ijustseen/doctalkie-next',
    image: {
      src: '/doctalkie-desktop.png',
      alt: 'DocTalkie landing page with install commands and React integration example',
      orientation: 'landscape',
    },
    featured: true,
  },
  {
    id: 'tondash',
    title: 'TonDash',
    outcome: 'Game prototype with TON integration',
    description:
      'Strategic board game with a short setup phase and positional play. Experiment in real-time UI and blockchain-adjacent product design.',
    stack: ['Next.js', 'TON'],
    liveUrl: 'https://tondash-next.vercel.app/',
    githubUrl: 'https://github.com/ijustseen/tondash-next',
    image: {
      src: '/phone-tondash.jpg',
      alt: 'TonDash setup phase with chip placement grid',
      orientation: 'portrait',
    },
    featured: false,
  },
];

export const alsoBuilt = [
  {
    name: 'Take Your Stream Chat',
    blurb:
      'Live chat from Twitch, YouTube, Kick and TikTok inside the game — HUD or 3D cards. Java/Fabric, ~12.7k downloads on Modrinth.',
    githubUrl: 'https://github.com/ijustseen/take-your-minestream',
    liveUrl: 'https://modrinth.com/mod/take-your-stream-chat',
  },
  {
    name: 'NPMTok',
    blurb: 'TikTok, but the feed is npm packages.',
    githubUrl: 'https://github.com/ijustseen/npmtok-next',
  },
  {
    name: 'Card Flasher',
    blurb:
      'I needed a faster way to learn English — so I built a flashcard generator instead of doing it by hand.',
    githubUrl: 'https://github.com/ijustseen/card-flasher',
  },
] as const;

export const skillGroups = [
  {
    title: 'Languages',
    items: ['C#', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frameworks & tools',
    items: ['.NET', 'React', 'React Native', 'Next.js', 'Git', 'Supabase', 'n8n', 'LiveKit'],
  },
  {
    title: 'Foundations',
    items: ['OOP', 'Algorithms', 'Data structures', 'REST APIs', 'Databases'],
  },
] as const;

export const spokenLanguages = [
  { name: 'Russian', level: 'Native', note: 'Home language', score: 5 },
  { name: 'Serbian', level: 'Spoken', note: 'School & daily life', score: 4 },
  { name: 'English', level: 'C1', note: 'IELTS Academic 7.0', score: 4 },
  { name: 'German', level: 'Started', note: 'Learning for Austria', score: 1 },
] as const;

export interface EducationItem {
  id: string;
  school: string;
  program: string;
  period: string;
  status: string;
  detail: string;
  media?: {
    src: string;
    alt: string;
    kind: 'photo' | 'logo';
  };
}

export const education: EducationItem[] = [
  {
    id: 'jku',
    school: 'Johannes Kepler University Linz',
    program: 'BSc Artificial Intelligence',
    period: 'From September 2026',
    status: 'Incoming',
    detail:
      'Accepted to the AI bachelor in Linz. Moving to Austria in about a month to start the program.',
    media: {
      src: '/jku-logo.svg',
      alt: 'Johannes Kepler University Linz logo',
      kind: 'logo',
    },
  },
  {
    id: 'zmaj',
    school: 'Gymnasium “Jovan Jovanović Zmaj”',
    program: 'Specialized IT department',
    period: '2022 — 18 June 2026',
    status: 'Graduated',
    detail:
      'Completed the specialized IT track in Novi Sad. Combined school with internships, hackathons, and shipped side projects.',
    media: {
      src: '/graduation.jpg',
      alt: 'Graduation of the specialized IT class at Gymnasium Jovan Jovanović Zmaj',
      kind: 'photo',
    },
  },
];

export const contacts = [
  {
    id: 'email',
    label: 'Email',
    value: person.email,
    href: `mailto:${person.email}`,
    note: 'Best for work and internships',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: person.phoneDisplay,
    href: `tel:${person.phone}`,
    note: 'WhatsApp / calls',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: person.github,
    href: person.githubUrl,
    note: 'Code and activity',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'andrei-eroshenkov',
    href: person.linkedinUrl,
    note: 'Professional profile',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: `@${person.telegram}`,
    href: person.telegramUrl,
    note: 'Fastest reply',
  },
] as const;

export const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
] as const;
