// src/data/projects.ts
export type ProjectFilter =
  | 'All'
  | 'Full Stack'
  | 'E-Commerce'
  | 'Interactive Web'
  | 'Business';

export type Project = {
  id: string;
  title: string;
  storyIntro: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, 'All'>;
  year: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string | null;
  screenshot: string;
  status: 'live';
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: 'project-01',
    title: 'MediCare',
    storyIntro: 'Making healthcare appointments simpler.',
    category: 'Healthcare / Full Stack Application',
    filterGroup: 'Full Stack',
    year: '2026',
    description:
      'A doctor appointment management platform that enables patients to discover specialists, check availability, and book appointments through a structured scheduling experience.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Dashboard'],
    liveUrl: 'https://medicare98.vercel.app/',
    githubUrl: null,
    screenshot: '/projects/medicare.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-02',
    title: 'Soumya Enterprises',
    storyIntro: 'Giving an industrial business a stronger digital presence.',
    category: 'Business Website / Industrial Manufacturing',
    filterGroup: 'Business',
    year: '2026',
    description:
      'A professional website for Soumya Enterprises, showcasing rebar couplers and bolt coupler solutions for construction and infrastructure applications with business enquiry flows.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Responsive UI'],
    liveUrl: 'https://soumyaenterprises-nu.vercel.app/',
    githubUrl: null,
    screenshot: '/projects/soumya-enterprises.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-03',
    title: 'Smart Municipal Operations Platform',
    storyIntro: 'Connecting people, vehicles, and operations through technology.',
    category: 'Full Stack / Smart Operations Platform',
    filterGroup: 'Full Stack',
    year: '2026',
    description:
      'A smart municipal workforce and fleet management platform designed for centralized workforce operations, GPS tracking, vehicle monitoring, geofencing, and task verification.',
    technologies: ['Next.js', 'GPS Telemetry', 'Role Dashboards', 'Geofencing'],
    liveUrl: 'https://smart-municipal-operations-platform.vercel.app/login',
    githubUrl: null,
    screenshot: '/projects/smart-municipal.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-04',
    title: 'VOLT Energy',
    storyIntro: 'Turning a product idea into an immersive digital experience.',
    category: 'Creative Development / 3D Interactive Website',
    filterGroup: 'Interactive Web',
    year: '2026',
    description:
      'An immersive 3D energy drink brand concept experience featuring interactive product showcases, animated cans, cinematic visuals, and scroll-driven storytelling.',
    technologies: ['Three.js', 'GSAP', 'Next.js', '3D Storytelling'],
    liveUrl: 'https://volt-energy-roan.vercel.app/',
    githubUrl: null,
    screenshot: '/projects/volt-energy.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-05',
    title: 'Imperial Essence',
    storyIntro: 'Crafting a luxury fragrance storefront with custom Liquid motion.',
    category: 'Shopify / E-Commerce',
    filterGroup: 'E-Commerce',
    year: '2026',
    description:
      'Custom Shopify storefront for a luxury brand. Built with dynamic sections, customized Liquid theme layouts, and third-party app integrations for a premium shopping experience.',
    technologies: ['Shopify', 'Liquid', 'React', 'GSAP'],
    liveUrl: 'https://imperial-essence-k-c.myshopify.com/',
    githubUrl: null,
    screenshot: '/projects/imperial-essence.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-06',
    title: 'Hungry Tiger',
    storyIntro: 'Bringing bold culinary storytelling to a responsive digital table.',
    category: 'Brand & Product Experience',
    filterGroup: 'Interactive Web',
    year: '2026',
    description:
      'Full brand and product website for Hungry Tiger Indian sauces with menu/recipe showcase, storytelling, interactive sections, and mobile-first responsive UX.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'GSAP'],
    liveUrl: 'https://www.eathungrytiger.com/',
    githubUrl: null,
    screenshot: '/projects/hungry-tiger.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-07',
    title: 'VMF Technologies / Dazzled Experiences',
    storyIntro: 'Translating space-age intelligence into scroll-choreographed storytelling.',
    category: 'Marketing / Landing Page',
    filterGroup: 'Interactive Web',
    year: '2026',
    description:
      'High-fidelity animated marketing website built in Framer with immersive scroll choreography and a sleek dark visual identity.',
    technologies: ['Framer', 'GSAP', 'React'],
    liveUrl: 'https://dazzled-experiences-404294.framer.app/',
    githubUrl: null,
    screenshot: '/projects/vmf-technologies.jpg',
    status: 'live',
    featured: true,
  },
  {
    id: 'project-08',
    title: 'Musicacade',
    storyIntro: 'Building an interactive music academy experience on the modern web.',
    category: 'Interactive Web Application',
    filterGroup: 'Full Stack',
    year: '2026',
    description:
      'Interactive music academy web application built with Next.js, featuring smooth page transitions, responsive course layouts, and continuous deployment on Netlify.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Netlify'],
    liveUrl: 'https://musicacade-my.netlify.app/',
    githubUrl: 'https://github.com/akshay-sharma062/MusicSchool-next.js',
    screenshot: '/projects/musicacade.jpg',
    status: 'live',
    featured: true,
  },
];
