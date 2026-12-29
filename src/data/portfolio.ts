export interface PortfolioProject {
  id: string;
  slot: string;
  name: string;
  category: string;
  problem: string;
  built: string;
  technologies: string[];
  screenshotUrl?: string;
  mobileScreenshotUrl?: string;
  screenshotNote: string;
  liveUrl?: string;
  liveNote?: string;
  codeUrl?: string;
  codeNote?: string;
}

export interface ExperienceItem {
  year: string;
  role: string;
  organization: string;
  location: string;
  detail: string;
}

export const PROFILE = {
  name: 'M. Karthikeyan',
  shortName: 'KARTHIK',
  fullUpper: 'KARTHIKEYAN',
  headline: 'I build websites in React and TypeScript.',
  aboutLine:
    'Web developer from Perambalur, Tamil Nadu, focused on clean, responsive, and maintainable web systems.',
  email: 'karthikkumar2630@gmail.com',
  github: 'https://github.com/karthikeyan2630-debug',
  linkedin: 'https://www.linkedin.com/in/karthi-keyan-744638343',
  resumeUrl: '/resume/Resume_karthik.docx',
  photoUrl: '/images/karthik-char.png',
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'bilzet',
    slot: 'Project 01',
    name: 'BILZET',
    category: 'Billing, GST & Business ERP Platform',
    problem:
      'Small businesses struggle with fragmented tools for GST billing, customer khata, inventory tracking, and real-time profit visibility.',
    built:
      'Full-featured ERP & POS web platform at bilzet.in featuring instant invoicing (New Bill / F2), Business Overview KPIs, Customer Khata receivables, inventory tracking, and responsive mobile workflows.',
    technologies: ['React', 'TypeScript', 'CSS3', 'Web Performance'],
    screenshotUrl: '/images/bilzet-desktop.png',
    mobileScreenshotUrl: '/images/bilzet-mobile.png',
    screenshotNote: '[ADD: real BILZET screenshot]',
    liveUrl: 'https://bilzet.in',
    codeNote: '[ADD: BILZET GitHub code URL]',
  },
  {
    id: 'bingo-ai',
    slot: 'Project 02',
    name: 'Bingo-AI',
    category: 'AI-Powered Smart Waste Management',
    problem:
      'Conventional waste collection lacks real-time monitoring and smart scheduling, leading to overflow and inefficient routes.',
    built:
      'Interactive web application that surfaces monitoring metrics and AI-assisted insights to support sustainable waste operations.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'AI Concepts'],
    screenshotNote: '[ADD: real Bingo-AI screenshot]',
    liveNote: '[ADD: Bingo-AI live demo URL]',
    codeUrl: 'https://github.com/karthikeyan2630-debug',
  },
  {
    id: 'business-management-system',
    slot: 'Project 03',
    name: 'Business Management System',
    category: 'Full-Stack Enterprise Portal',
    problem:
      'Growing businesses struggle with fragmented manual records across operations, leading to slow reporting and data inconsistencies.',
    built:
      'Structured PHP and MySQL web portal developed at CodeBind Technologies to centralize records, real-time updates, and daily workflows.',
    technologies: ['HTML5', 'CSS3', 'PHP', 'MySQL'],
    screenshotNote: '[ADD: real Business Management System screenshot]',
    liveNote: '[ADD: live URL if hosted]',
    codeNote: '[ADD: GitHub code URL if public]',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    year: '2025',
    role: 'Web Development Intern',
    organization: 'CodeBind Technologies',
    location: 'Trichy',
    detail:
      'Built a real-time Business Management System using PHP and MySQL; completed AI Workshop.',
  },
  {
    year: '2025',
    role: 'National Level Project Expo Presenter',
    organization: "PERI CREATECH'25",
    location: 'PERI Institute of Technology, Chennai',
    detail: 'Presented project work at the national-level engineering showcase.',
  },
];

export const TOOLS_LIST: string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Node.js',
  'PHP',
  'MySQL',
  'REST APIs',
  'Zod',
  'Git',
  'GitHub',
  'Figma',
  'GSAP',
];
