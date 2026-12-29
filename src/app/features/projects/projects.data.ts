export type ProjectCategory = 'ai' | 'frontend' | 'fullstack' | 'side';

export interface CaseStudy {
  problem: string;
  role: string;
  solution: string;
  result?: string;
}

/**
 * To add a project, add an object to PROJECTS. Its number, column and tone are calculated.
 * Without `link` the card shows no external icon. Without `caseStudy` the card opens the link.
 */
export interface Project {
  id: string;
  category: ProjectCategory;
  tag: string;
  title: string;
  description: string;
  stack: string[];
  link?: string;
  caseStudy?: CaseStudy;
}

export const CATEGORIES: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full stack' },
  { id: 'side', label: 'Side projects' },
];

export const PROJECTS: Project[] = [
  {
    id: 'ziwo-ai-suite',
    category: 'ai',
    tag: 'ZIWO · 2024–2026',
    title: 'ZIWO AI Suite',
    description:
      'A complete ecosystem of AI features built from scratch inside a cloud contact center platform: Agent Studio for building AI agents, an AI analytics dashboard, insights, scorecards, a knowledge base and AI agents that answer customers on WhatsApp. Used by 100+ companies.',
    stack: ['Angular', 'TypeScript', 'Tailwind', 'Tiptap', 'Claude Code'],
    link: 'https://www.ziwo.io',
    caseStudy: {
      problem: 'Contact centers needed to build, deploy and measure AI agents without writing code.',
      role: 'Main frontend developer on the AI team. Owned Agent Studio and the AI analytics dashboard end to end.',
      solution:
        'A new ecosystem of AI screens in the admin app: agent builder, knowledge base, scorecards, insights, service tools and a Tiptap editor.',
      result: 'Live for 10,000+ users across 100+ companies in the Middle East and North Africa.',
    },
  },
  {
    id: 'design-system',
    category: 'frontend',
    tag: 'ZIWO',
    title: 'Component Library & Design System',
    description:
      '60+ shared Angular components documented in Storybook, giving the admin and agent apps one consistent UI. I built about 20 of them.',
    stack: ['Angular Material', 'Tailwind', 'Storybook'],
    link: 'https://storybook.ziwo.io/',
    caseStudy: {
      problem: 'The same UI was being rebuilt in different ways across the product.',
      role: 'Co-built the library with the frontend team and implemented about 20 components.',
      solution: 'Shared Angular components, styled with Angular Material and Tailwind and documented in Storybook.',
      result: 'One consistent UI kit used across the admin and agent apps.',
    },
  },
  {
    id: 'agent-dashboard',
    category: 'frontend',
    tag: 'ZIWO',
    title: 'Real-time Agent Dashboard',
    description: 'Live agent metrics streamed over WebSockets.',
    stack: ['Angular', 'WebSockets', 'TypeScript'],
    link: 'https://www.ziwo.io',
    caseStudy: {
      problem: 'Agents needed to see their performance while they worked, not at the end of the day.',
      role: 'Owned the feature end to end.',
      solution: 'A dashboard with real-time metrics delivered over WebSockets.',
      result: 'Part of the agent app contact center teams use every day.',
    },
  },
  {
    id: 'interior-design-blog',
    category: 'side',
    tag: 'Side project · 2025',
    title: 'Interior Design Blog',
    description:
      'A Medium-style blog platform for an interior design creator with Instagram and YouTube audiences. Admin, editor and reader roles, comments and reactions.',
    stack: ['Next.js', 'React', 'Tailwind'],
    link: 'https://withloveany.vercel.app/',
    caseStudy: {
      problem: 'An interior design creator with Instagram and YouTube audiences needed her own publishing home.',
      role: 'Designed and built it on my own.',
      solution: 'A blog with admin, editor and reader roles, comments and reactions.',
    },
  },
  {
    id: 'portfolio',
    category: 'side',
    tag: 'Side project · 2025',
    title: 'Portfolio Website',
    description: 'A responsive portfolio website showcasing creative work and professional experience.',
    stack: ['Angular', 'TypeScript', 'Tailwind'],
    link: 'https://github.com/adrianpt1991/my-portfolio',
  },
  {
    id: 'startblox',
    category: 'fullstack',
    tag: 'NTSprint · 2020–2022',
    title: 'StartBlox',
    description:
      'A guided platform that helps entrepreneurs and small businesses start a company in the US, with progress-tracking dashboards and chat messaging. Customers across the US, Canada and Mexico.',
    stack: ['Angular', 'Node.js', 'ASP.NET Core', 'SQL Server', 'Azure DevOps'],
    link: 'https://www.startblox.com/',
    caseStudy: {
      problem: 'Founders needed a clear path through setting up a company in the US.',
      role: 'Full stack developer, from requirements to implementation.',
      solution: 'Progress-tracking dashboards and chat messaging, with CI/CD on Azure DevOps.',
      result: 'Used by customers across the US, Canada and Mexico.',
    },
  },
  {
    id: 'versaterp',
    category: 'fullstack',
    tag: 'Datazucar · 2019–2020',
    title: 'VERSATERP 3.0',
    description: 'Finance and People modules for an ERP used by 50+ companies.',
    stack: ['Django', 'DRF', 'ExtJS'],
    caseStudy: {
      problem: 'Companies needed finance and HR processes in one system.',
      role: 'Full stack engineer on the Finance and People modules.',
      solution: 'Backend services in Django REST Framework with ExtJS screens.',
      result: 'Used by more than 50 companies in Cuba.',
    },
  },
  {
    id: 'hm-office',
    category: 'fullstack',
    tag: 'Freelance',
    title: 'HM Office',
    description: 'Office furniture for corporate and specialized workspaces.',
    stack: ['Laravel', 'Vue.js', 'PHP'],
    link: 'https://www.hm.com.uy/',
  },
  {
    id: 'betabel',
    category: 'fullstack',
    tag: 'Freelance',
    title: 'Betabel',
    description: 'Online store for whole foods.',
    stack: ['Laravel', 'Vue.js', 'PHP'],
    link: 'https://betabel.com.uy/',
  },
  {
    id: 'marino-sport',
    category: 'fullstack',
    tag: 'Freelance',
    title: 'Mariño Sport',
    description: 'Car dealership, official workshop and car rental.',
    stack: ['Laravel', 'Vue.js', 'Astro', 'PHP'],
    link: 'https://mariniosport.com/',
  },
  {
    id: 'carle-andrioli',
    category: 'fullstack',
    tag: 'Freelance',
    title: 'Carle & Andrioli',
    description: 'Website for a firm of public accountants and accounting analysts.',
    stack: ['Laravel', 'Vue.js', 'PHP'],
    link: 'https://www.carle-andrioli.com.uy/',
  },
  {
    id: 'pocho-motos',
    category: 'fullstack',
    tag: 'Freelance',
    title: 'Pocho Motos',
    description: 'Online store for motorcycles and accessories.',
    stack: ['Astro'],
    link: 'https://pochomotos.com.uy/',
  },
  {
    id: 'comodines',
    category: 'fullstack',
    tag: 'Freelance',
    title: 'Comodines',
    description: 'Online store for a wholesale distributor and importer.',
    stack: ['Astro'],
    link: 'https://comodinesmayorista.com/',
  },
];
