export const siteUrl = 'https://ijustseen.vercel.app';

export const person = {
  name: 'Andrei Eroshenkov',
  firstName: 'Andrei',
  lastName: 'Eroshenkov',
  alternateNames: ['ijustseen', 'Андрей Ерошенков'] as const,
  role: 'Full-stack developer',
  city: 'Linz',
  country: 'Austria',
  email: 'anordgame@gmail.com',
  github: 'ijustseen',
  githubUrl: 'https://github.com/ijustseen',
  linkedinUrl: 'https://www.linkedin.com/in/andrei-eroshenkov/',
  telegram: 'andr_ewtf',
  telegramUrl: 'https://t.me/andr_ewtf',
  twitter: 'ijustseen_you',
  twitterUrl: 'https://twitter.com/ijustseen_you',
  cvUrl: '/cv.pdf',
  photo: '/profile.jpg',
} as const;

export const location = `${person.city}, ${person.country}`;

export const availability = {
  status: 'Open to work',
  note: 'I’m open to internships, working student positions and freelance projects in Austria or remotely.',
} as const;

export const hero = {
  lead: 'I study AI at JKU Linz and build web and mobile apps with TypeScript and Go. I helped lead two award-winning projects at the Regional App Challenge.',
} as const;

export const seo = {
  title: 'Andrei Eroshenkov — Full-stack developer',
  description:
    'Full-stack developer and AI student at JKU Linz, Austria. Explore my web and mobile projects, Levi9 internship, Regional App Challenge awards and GDG Linz DevFest volunteering.',
} as const;

export interface ExperienceItem {
  id: string;
  kind: 'Internship' | 'Award' | 'Volunteering';
  org: string;
  title: string;
  summary: string;
  date?: string;
  photo?: { src: string; alt: string; credit: string };
  projectId?: string;
}

export const experience: ExperienceItem[] = [
  {
    id: 'devfest',
    kind: 'Volunteering',
    org: 'GDG Linz DevFest',
    title: 'Rooms & Runners',
    date: '2026-11-26',
    photo: {
      src: '/devfest-linz-2026.jpg',
      alt: 'The volunteer team in front of the GDG Linz DevFest 2026 welcome sign',
      credit: 'Eduard Bizgu',
    },
    summary:
      'I joined the Google Developer Groups volunteer team in Linz to help keep the conference sessions running smoothly.',
  },
  {
    id: 'levi9',
    kind: 'Internship',
    org: 'Levi9',
    title: 'High school intern',
    date: '2025-07',
    summary:
      'I worked with a team of interns on a C# project. Our mentors guided us through planning, Git workflows and code reviews.',
  },
  {
    id: 'rac9',
    kind: 'Award',
    org: 'Regional App Challenge 9',
    title: 'Power of Innovation',
    summary:
      'Intruct, our app for turning study materials into courses, earned the Igor Osmokrović special award for innovation.',
    projectId: 'intruct',
  },
  {
    id: 'rac8',
    kind: 'Award',
    org: 'Regional App Challenge 8',
    title: 'National and regional winner',
    summary:
      'We won the Serbian and regional finals with Learn&Share, a mobile app where people teach each other skills over live calls.',
    projectId: 'learnshare',
  },
];

export interface Project {
  id: string;
  title: string;
  outcome: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  downloads?: string;
  image?: {
    src: string;
    alt: string;
    orientation: 'portrait' | 'landscape';
  };
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'take-your-stream-chat',
    title: 'Take Your Stream Chat',
    outcome: 'Minecraft mod for streamers',
    description:
      'I built this mod so streamers can read Twitch, YouTube, Kick and TikTok chat without leaving Minecraft. Messages appear on the HUD or as 3D cards in the game world.',
    downloads: '60,000+',
    stack: ['Java', 'Fabric'],
    githubUrl: 'https://github.com/ijustseen/take-your-minestream',
    liveUrl: 'https://modrinth.com/mod/take-your-stream-chat',
    liveLabel: 'Modrinth',
    featured: true,
  },
  {
    id: 'studiwohnkarte',
    title: 'StudiWohnkarte',
    outcome: 'Built for my own housing search in Linz',
    description:
      'I mapped apartments near JKU while looking for a place to live. Now students across Austria can filter listings, save flats and see how close they are to campus.',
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
      'Intruct turns lecture notes into structured courses using GLM 4.7. I chose the app’s architecture and organized our team’s development workflow.',
    stack: ['React Native', 'TypeScript', 'Go', 'n8n'],
    githubUrl: 'https://github.com/Intruct-Dev-Team/intruct-app',
    featured: true,
  },
  {
    id: 'learnshare',
    title: 'Learn&Share',
    outcome: 'Winner, Regional App Challenge 8',
    description:
      'We built a mobile app where people find mentors and learn over live video. I took the lead on architecture and coordinated work on the mobile app and backend.',
    stack: ['React Native', 'TypeScript', 'Go', 'LiveKit'],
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
      'Upload your project documentation and install the npm package to add a chat widget that answers questions about your project.',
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
    description: 'A real-time strategy board game with TON integration.',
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
    name: 'NPMTok',
    blurb: 'A scrollable feed for discovering npm packages.',
    githubUrl: 'https://github.com/ijustseen/npmtok-next',
  },
  {
    name: 'Card Flasher',
    blurb: 'I built a flashcard generator to speed up my English practice.',
    githubUrl: 'https://github.com/ijustseen/card-flasher',
  },
] as const;

export const skillGroups = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Go', 'C#', 'Java', 'Python', 'SQL'],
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
  { name: 'Russian', level: 'Native', note: 'Home language' },
  { name: 'Serbian', level: 'C1', note: 'School & daily life' },
  { name: 'English', level: 'C1', note: 'IELTS Academic 7.0' },
  { name: 'German', level: 'Beginner', note: 'Learning in Linz' },
] as const;

export interface EducationItem {
  id: string;
  school: string;
  program: string;
  period: string;
  status: 'Studying' | 'Graduated';
  location: string;
  media: {
    src: string;
    alt: string;
    position: string;
    credit?: {
      photographer: string;
      source: string;
      license: string;
      licenseUrl: string;
    };
  };
}

export const education: EducationItem[] = [
  {
    id: 'jku',
    school: 'Johannes Kepler University Linz',
    program: 'BSc Artificial Intelligence',
    period: '2026 – present',
    status: 'Studying',
    location,
    media: {
      src: '/jku-campus.jpg',
      alt: 'Kepler Hall and the TNF Tower on the Johannes Kepler University campus in Linz',
      position: 'center 52%',
      credit: {
        photographer: 'Christoph Waghubinger',
        source: 'https://commons.wikimedia.org/wiki/File:Kepler_Hall_und_TNF-Turm_in_Linz_1.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
    },
  },
  {
    id: 'zmaj',
    school: 'Gymnasium “Jovan Jovanović Zmaj”',
    program: 'Specialized IT department',
    period: '2022 – 2026',
    status: 'Graduated',
    location: 'Novi Sad, Serbia',
    media: {
      src: '/graduation.jpg',
      alt: 'Graduation of the specialized IT class at Gymnasium Jovan Jovanović Zmaj',
      position: 'center 22%',
    },
  },
];

export const contacts = [
  {
    id: 'github',
    label: 'GitHub',
    value: person.github,
    href: person.githubUrl,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'andrei-eroshenkov',
    href: person.linkedinUrl,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: `@${person.telegram}`,
    href: person.telegramUrl,
  },
] as const;

export const nav = [
  { href: '#top', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
] as const;
