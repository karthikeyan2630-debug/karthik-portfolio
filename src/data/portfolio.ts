export interface FeaturedProject {
  id: string;
  num: string;
  name: string;
  tagline: string;
  shortDescription: string;
  technologies: string[];
  role: string;
  keyFeatures: string[];
  problem: string;
  architectureNote: string;
  screenshotUrl?: string;
  screenshotNote: string;
  liveUrl?: string;
  liveNote: string;
  githubUrl?: string;
  githubNote: string;
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud & DevOps';
  items: string[];
}

export interface ExperienceItem {
  year: string;
  type: 'Internship' | 'Showcase';
  title: string;
  organization: string;
  location: string;
  detail: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  description: string;
}

export const PROFILE = {
  brand: 'Karthikeyan',
  fullName: 'M. Karthikeyan',
  backdropName: 'KARTHIKEYAN',
  heroHeading: 'I build digital products that solve real-world problems.',
  heroSubtitle:
    'Full-Stack Developer specializing in React, TypeScript, Node.js, Python and scalable web applications.',
  location: 'Perambalur, Tamil Nadu, India',
  email: 'karthikkumar2630@gmail.com',
  github: 'https://github.com/karthikeyan2630-debug',
  linkedin: 'https://www.linkedin.com/in/karthi-keyan-744638343',
  resumeUrl: '/resume/Resume_karthik.docx',
  photoUrl: '/images/me.JPG',
  floatingLabels: ['React', 'TypeScript', 'Node.js', 'Python'],
  aboutIntro:
    "I'm M. Karthikeyan, a Full-Stack Developer from Tamil Nadu, India, focused on turning complex operational requirements into fast, reliable software.",
  aboutHighlights: [
    {
      title: 'Practical Software Solutions',
      detail: 'Designing interfaces and workflows around real business and user needs.',
    },
    {
      title: 'Scalable Applications',
      detail: 'Structuring modular frontends, clean APIs, and relational/document databases.',
    },
    {
      title: 'SaaS Product Engineering',
      detail: 'Building multi-tenant and billing platforms with clear user journeys.',
    },
    {
      title: 'Problem-Solving & Continuous Learning',
      detail: 'Applying modern web technologies and shipping iteratively from prototype to production.',
    },
  ],
  contactHeading: "Have an idea? Let's build something meaningful.",
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'bilzet',
    num: '01',
    name: 'BILZET',
    tagline: 'Billing and GST Management SaaS platform',
    shortDescription:
      'A modern SaaS platform engineered to simplify billing workflows, GST management, and day-to-day business invoicing.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'CSS'],
    role: 'Full-Stack Architecture & Frontend Engineering',
    keyFeatures: [
      'Clean invoice and GST billing workflow',
      'Responsive, performance-first React & TypeScript UI',
      'Modular component architecture built for SaaS growth',
    ],
    problem:
      'Businesses need fast, accurate billing and GST management without bloated legacy interfaces.',
    architectureNote:
      'Component-driven React & TypeScript frontend paired with structured API and database models.',
    screenshotNote: '[ADD: real BILZET screenshot]',
    liveNote: '[ADD: BILZET Live Demo URL]',
    githubNote: '[ADD: BILZET GitHub repo URL]',
  },
  {
    id: 'lunafin',
    num: '02',
    name: 'LUNAFIN',
    tagline: 'Multi-tenant Finance Management SaaS platform',
    shortDescription:
      'A multi-tenant finance management SaaS platform built to organize accounts, transactions, and tenant-isolated financial workflows.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    role: 'Full-Stack Developer — Multi-tenant Architecture & UI',
    keyFeatures: [
      'Multi-tenant organization structure',
      'Financial tracking and structured reporting views',
      'Type-safe validation and clean editorial data tables',
    ],
    problem:
      'Growing teams and finance operators need isolated, clear financial workspaces rather than error-prone spreadsheets.',
    architectureNote:
      'Tenant-scoped backend services and strongly typed frontend state for predictable financial workflows.',
    screenshotNote: '[ADD: real LUNAFIN screenshot]',
    liveNote: '[ADD: LUNAFIN Live Demo URL]',
    githubNote: '[ADD: LUNAFIN GitHub repo URL]',
  },
  {
    id: 'bm-seva',
    num: '03',
    name: 'BM-SEVA',
    tagline: 'AI-powered Smart Waste Management System',
    shortDescription:
      'An AI-powered smart waste management system focused on improving collection efficiency, monitoring, and environmental sustainability.',
    technologies: ['React', 'Python', 'FastAPI', 'JavaScript', 'CSS'],
    role: 'Frontend Interface, Monitoring Views & AI Workflow Integration',
    keyFeatures: [
      'Real-time waste monitoring and status overview',
      'AI-assisted insights for collection efficiency',
      'Clean operational dashboard for sustainability tracking',
    ],
    problem:
      'Conventional waste collection lacks real-time visibility and smart scheduling, leading to overflow and inefficient routes.',
    architectureNote:
      'Interactive monitoring frontend connected to Python/AI-assisted analysis for collection insights.',
    screenshotNote: '[ADD: real BM-SEVA screenshot]',
    liveNote: '[ADD: BM-SEVA Live Demo URL]',
    githubUrl: 'https://github.com/karthikeyan2630-debug',
    githubNote: '[ADD: BM-SEVA GitHub repo URL]',
  },
  {
    id: 'bachelorfoods',
    num: '04',
    name: 'BachelorFoods',
    tagline: 'Modern web platform',
    shortDescription:
      'A modern, responsive web platform crafted for clean browsing, fast load times, and intuitive user journeys.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
    role: 'Frontend & Web Platform Development',
    keyFeatures: [
      'Mobile-first responsive layout',
      'Clear navigation and fast page interactions',
      'Structured component hierarchy and accessible markup',
    ],
    problem:
      'Users looking for everyday food options need a straightforward, fast-loading web experience without clutter.',
    architectureNote:
      'Lightweight React interface optimized for fast rendering across desktop and mobile viewports.',
    screenshotNote: '[ADD: real BachelorFoods screenshot]',
    liveNote: '[ADD: BachelorFoods Live Demo URL]',
    githubNote: '[ADD: BachelorFoods GitHub repo URL]',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Java'],
  },
  {
    category: 'Database',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'Git', 'GitHub'],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    year: '2025',
    type: 'Internship',
    title: 'Web Development Intern',
    organization: 'CodeBind Technologies',
    location: 'Trichy, Tamil Nadu',
    detail:
      'Developed a real-time Business Management System using PHP and MySQL to streamline operational workflows, and completed an AI Workshop.',
  },
  {
    year: '2025',
    type: 'Showcase',
    title: 'National Level Project Expo Presenter',
    organization: "PERI CREATECH'25",
    location: 'PERI Institute of Technology, Chennai',
    detail: 'Presented project work at the national-level engineering innovation expo.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Website Development',
    description:
      'Fast, accessible, editorial-grade websites designed for clarity, credibility, and conversion.',
  },
  {
    num: '02',
    title: 'Full-Stack Application Development',
    description:
      'End-to-end web applications combining modern React/TypeScript UIs with reliable backend services.',
  },
  {
    num: '03',
    title: 'SaaS Product Development',
    description:
      'Multi-tenant dashboards, billing workflows, and scalable product architectures built for growth.',
  },
  {
    num: '04',
    title: 'API Development and Integration',
    description:
      'Structured REST APIs with Node.js, Express, or FastAPI, complete with input validation and security.',
  },
  {
    num: '05',
    title: 'Database Design',
    description:
      'Clean relational and document schemas across PostgreSQL, MySQL, and MongoDB.',
  },
  {
    num: '06',
    title: 'Deployment and Cloud Solutions',
    description:
      'Containerized, maintainable deployments using Docker, Kubernetes, AWS, and GitHub workflows.',
  },
];
