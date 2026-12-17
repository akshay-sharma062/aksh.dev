// src/data/projects.ts
export type ProjectFilter =
  | 'All'
  | 'E-Commerce'
  | 'Full Stack'
  | 'Interactive'
  | 'Frontend'
  | 'Automation';

export type Project = {
  slug: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, 'All'>;
  year: string;
  featured?: boolean;
  accent?: string;
  description: string;
  technologies: string[];
  image?: string; // optional local path in public folder
  link: string;
  github?: string;
};

export const projects: Project[] = [
  {
    slug: 'imperial-essence',
    title: 'Imperial Essence',
    category: 'Shopify / E‑commerce',
    filterGroup: 'E-Commerce',
    year: '2026',
    featured: true,
    accent: '#F15B2A',
    description:
      'Custom Shopify storefront for a luxury fragrance brand. Developed dynamic sections, customized Liquid theme layouts, and integrated third‑party apps for a premium shopping experience.',
    technologies: ['Shopify', 'Liquid', 'React', 'GSAP'],
    image: '/images/projects/imperial-essence.png',
    link: 'https://imperial-essence-k-c.myshopify.com/',
  },
  {
    slug: 'craftlab',
    title: 'Craftlab',
    category: 'Shopify / E‑commerce',
    filterGroup: 'E-Commerce',
    year: '2026',
    featured: true,
    accent: '#FF9C72',
    description:
      'Custom Shopify storefront built with tailored Liquid sections and a clean, conversion‑focused layout — styled and structured for a craft‑goods brand’s product catalog.',
    technologies: ['Shopify', 'Liquid', 'React', 'GSAP'],
    image: '/images/projects/craftlab.jpg',
    link: 'https://craftlab-1.myshopify.com/',
  },
  {
    slug: 'hungry-tiger',
    title: 'Hungry Tiger',
    category: 'Restaurant Website',
    filterGroup: 'Interactive',
    year: '2026',
    featured: true,
    accent: '#F15B2A',
    description:
      'Full restaurant website with menu showcase, brand storytelling, and smooth responsive design. Focused on visual hierarchy and mobile‑first UX for maximum engagement.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'GSAP'],
    image: '/images/projects/hungry-tiger.jpg',
    link: 'https://www.eathungrytiger.com/',
  },
  {
    slug: 'vmf-technologies',
    title: 'VMF Technologies / Dazzled Experiences',
    category: 'Marketing / Landing Page',
    filterGroup: 'Interactive',
    year: '2026',
    featured: true,
    accent: '#304BFF',
    description:
      'High‑fidelity animated marketing page built in Framer. Immersive scroll animations and a polished visual identity for an experiences brand.',
    technologies: ['Framer', 'GSAP', 'React'],
    link: 'https://dazzled-experiences-404294.framer.app/',
  },
  {
    slug: 'mystree-messages',
    title: 'Mystree Messages',
    category: 'Full Stack Application',
    filterGroup: 'Full Stack',
    year: '2026',
    featured: true,
    accent: '#304BFF',
    description:
      'Anonymous messaging app with NextAuth OTP verification, session management, Nodemailer email delivery, Zod form validation, and AI‑powered message suggestions.',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'NextAuth', 'Zod'],
    link: 'https://github.com/akshay-sharma062',
    github: 'https://github.com/akshay-sharma062',
  },
  {
    slug: 'musicacade',
    title: 'Musicacade',
    category: 'React / Interactive Application',
    filterGroup: 'Interactive',
    year: '2026',
    featured: true,
    accent: '#F15B2A',
    description:
      'Interactive music‑themed web app with smooth page transitions and scroll animations. Optimized bundle performance, deployed on Netlify with continuous deployment from GitHub.',
    technologies: ['React', 'GSAP', 'Next.js', 'Netlify'],
    link: 'https://musicacade-my.netlify.app/',
    github: 'https://github.com/akshay-sharma062/MusicSchool-next.js',
  },
  {
    slug: 'musicschool-nextjs',
    title: 'MusicSchool Next.js',
    category: 'Full Stack / TypeScript',
    filterGroup: 'Full Stack',
    year: '2025',
    accent: '#304BFF',
    description:
      'Modern music academy platform built with Next.js App Router and TypeScript, featuring interactive course cards, instructors spotlight, and responsive UI.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    link: 'https://github.com/akshay-sharma062/MusicSchool-next.js',
    github: 'https://github.com/akshay-sharma062/MusicSchool-next.js',
  },
  {
    slug: 'next-auth-system',
    title: 'NextAuth System',
    category: 'Authentication / Security',
    filterGroup: 'Full Stack',
    year: '2025',
    accent: '#F15B2A',
    description:
      'TypeScript authentication starter and session architecture using NextAuth, protected routes, credential & OAuth flows, and server-side validation.',
    technologies: ['Next.js', 'TypeScript', 'NextAuth', 'JWT'],
    link: 'https://github.com/akshay-sharma062/next-auth',
    github: 'https://github.com/akshay-sharma062/next-auth',
  },
  {
    slug: 'weather-app',
    title: 'Weather Forecast App',
    category: 'Frontend / API Integration',
    filterGroup: 'Frontend',
    year: '2025',
    accent: '#304BFF',
    description:
      'Real-time weather forecasting web app that fetches live meteorological data by city search with dynamic conditions, temperature metrics, and clean responsive cards.',
    technologies: ['JavaScript', 'Weather API', 'HTML5', 'CSS3'],
    link: 'https://github.com/akshay-sharma062/Weather_App',
    github: 'https://github.com/akshay-sharma062/Weather_App',
  },
  {
    slug: 'react-interactive-suite',
    title: 'React Interactive Suite',
    category: 'Frontend / Component System',
    filterGroup: 'Frontend',
    year: '2025',
    accent: '#FF9C72',
    description:
      'Modular React.js application exploring reusable component architecture, state management, dynamic UI transitions, and responsive layouts.',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Hooks'],
    link: 'https://github.com/akshay-sharma062/React-Project',
    github: 'https://github.com/akshay-sharma062/React-Project',
  },
  {
    slug: 'meta-ads-reporter',
    title: 'Meta Ads Multi-Client Reporter',
    category: 'Automation / Marketing API',
    filterGroup: 'Automation',
    year: '2026',
    accent: '#F15B2A',
    description:
      'Automated daily ad reporting and prepaid balance monitor across 13–20 client Meta Ads accounts with isolated error handling and threshold email alerts.',
    technologies: ['Meta Ads API', 'Apps Script', 'Google Sheets', 'Alerts'],
    link: '#automation',
  },
  {
    slug: 'lead-certificate-pipeline',
    title: 'Lead & Certificate Pipeline',
    category: 'Automation / Webhooks',
    filterGroup: 'Automation',
    year: '2026',
    accent: '#304BFF',
    description:
      'End-to-end webhook and Apps Script pipeline connecting Flexi Leads, Google Forms, Sheets, and Pabbly Connect for instant validation and personalized Gmail delivery.',
    technologies: ['Pabbly Connect', 'Apps Script', 'Webhooks', 'Gmail'],
    link: '#automation',
  },
];
