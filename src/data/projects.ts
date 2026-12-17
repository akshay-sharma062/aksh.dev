// src/data/projects.ts
export type ProjectFilter = 'All' | 'E-Commerce' | 'Interactive Web' | 'Full Stack';

export type Project = {
  id: string;
  title: string;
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
    title: 'Imperial Essence',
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
    id: 'project-02',
    title: 'Hungry Tiger',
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
    id: 'project-03',
    title: 'VMF Technologies / Dazzled Experiences',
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
    id: 'project-04',
    title: 'Musicacade',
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
