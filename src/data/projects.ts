export interface ProjectItem {
  id: string;
  screenName: 'Project_Screen_01' | 'Project_Screen_02' | 'Project_Screen_03';
  num: string;
  name: string;
  category: string;
  status?: 'completed' | 'in-progress';
  progress?: number;
  shortDescription: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  screenshotUrl?: string;
  screenshotPlaceholderNote?: string;
  liveUrl?: string;
  accentColor: string;
}

export interface HallInfoItem {
  id: 'about' | 'skills' | 'services' | 'philosophy' | 'journey';
  label: string;
  objectName: string;
  title: string;
  subtitle: string;
  body: string;
  items?: string[];
}

export const DEVELOPER_PROFILE = {
  name: 'M. Karthikeyan',
  shortName: 'Karthik',
  role: 'React & TypeScript Web Developer',
  location: 'Perambalur, Tamil Nadu, India',
  email: 'karthikkumar2630@gmail.com',
  github: 'https://github.com/karthikeyan2630-debug',
  linkedin: 'https://www.linkedin.com/in/karthi-keyan-744638343',
  resumeUrl: '/resume/Resume_karthik.docx',
  photoUrl: '/images/mee.JPG',
  introQuote:
    "Hi, I'm Karthik. I'm a web developer passionate about creating functional and visually engaging digital experiences.",
  workspaceQuote: "Good websites aren't just designed. They're carefully engineered.",
  meetingQuote: "You've seen my work. Now let's discuss yours.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bilzet',
    screenName: 'Project_Screen_01',
    num: '01',
    name: 'BILZET',
    category: 'Billing & GST Platform',
    status: 'in-progress',
    progress: 80,
    shortDescription:
      'Flagship modern web platform engineered for clean user journeys, fast performance, and business scalability.',
    problem:
      'Businesses need a fast, trustworthy digital presence that converts visitors into enquiries without cluttered interfaces.',
    solution:
      'Architected a responsive, performance-first web experience with clear visual hierarchy, modular components, and streamlined user flows.',
    contribution: 'Full-stack architecture, UI/UX implementation, and responsive frontend engineering.',
    technologies: ['React', 'TypeScript', 'Modern CSS', 'Web Performance'],
    screenshotPlaceholderNote:
      'Replaceable placeholder — add actual BILZET screenshot in public/images/bilzet.png and set screenshotUrl.',
    accentColor: '#1f6f4a',
  },
  {
    id: 'bingo-ai',
    screenName: 'Project_Screen_02',
    num: '02',
    name: 'Bingo-AI',
    category: 'AI-Powered Smart Waste Management',
    shortDescription:
      'AI-powered smart waste management application focused on improving waste collection efficiency, monitoring systems, and environmental sustainability.',
    problem:
      'Conventional waste collection lacks real-time monitoring and smart scheduling, leading to overflow and inefficient routes.',
    solution:
      'Built an interactive web application that surfaces monitoring metrics and AI-assisted insights to support sustainable waste operations.',
    contribution: 'Frontend architecture, UI design, monitoring interface, and interactive web logic.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI Concepts'],
    screenshotPlaceholderNote:
      'Replaceable placeholder — add actual Bingo-AI screenshot in public/images/bingo-ai.png and set screenshotUrl.',
    liveUrl: 'https://github.com/karthikeyan2630-debug',
    accentColor: '#256d52',
  },
  {
    id: 'business-management-system',
    screenName: 'Project_Screen_03',
    num: '03',
    name: 'Business Management System',
    category: 'Full-Stack Enterprise Portal',
    shortDescription:
      'Real-time business management web application developed during my internship at CodeBind Technologies to streamline operations and database workflows.',
    problem:
      'Growing businesses struggle with fragmented manual records across operations, leading to slow reporting and data inconsistencies.',
    solution:
      'Engineered a structured PHP & MySQL web portal centralizing records, real-time updates, and day-to-day operational workflows.',
    contribution: 'Database schema design, PHP server-side logic, and responsive HTML/CSS frontend.',
    technologies: ['HTML', 'CSS', 'PHP', 'MySQL'],
    screenshotPlaceholderNote:
      'Replaceable placeholder — add actual Business Management System screenshot in public/images/bms.png.',
    accentColor: '#1a5c40',
  },
];

export const HALL_INTERACTIONS: Record<HallInfoItem['id'], HallInfoItem> = {
  about: {
    id: 'about',
    label: 'Wall Portrait',
    objectName: 'About Me',
    title: 'M. Karthikeyan',
    subtitle: 'Full-Stack Web Developer · Tamil Nadu, India',
    body: DEVELOPER_PROFILE.introQuote,
    items: [
      'Focused on clean, responsive, and maintainable web systems',
      'Hands-on experience from database design (MySQL/PHP) to modern React & TypeScript UIs',
    ],
  },
  skills: {
    id: 'skills',
    label: 'Bookshelf',
    objectName: 'Technical Skills',
    title: 'Engineering Stack',
    subtitle: 'Tools & technologies I build with',
    body: 'Practical full-stack capabilities grounded in real project delivery.',
    items: [
      'Frontend: React, TypeScript, Next.js, JavaScript (ES6+), HTML5, CSS3',
      'Backend & Data: Node.js, PHP, MySQL, REST APIs, Zod Validation',
      'Tools & Design: Git, GitHub, VS Code, Figma, Responsive Design Systems',
    ],
  },
  services: {
    id: 'services',
    label: 'Coffee Table',
    objectName: 'Services',
    title: 'How I Help Businesses',
    subtitle: 'End-to-end web development from idea to launch',
    body: 'Every business has unique goals. I build tailored websites and web applications designed for clarity, speed, and real-world usability.',
    items: [
      'Custom Business Websites & Landing Pages',
      'Full-Stack Web Portals & Management Systems (CRM / Admin)',
      'Interactive 3D & Modern React Web Experiences',
    ],
  },
  philosophy: {
    id: 'philosophy',
    label: 'Wall Artwork',
    objectName: 'Development Philosophy',
    title: 'Craft & Clarity',
    subtitle: 'My Development Philosophy',
    body: 'Technology should feel effortless to the end user. I prioritize clean architecture, fast load times, accessible interfaces, and honest communication with every client.',
  },
  journey: {
    id: 'journey',
    label: 'Wall Display',
    objectName: 'Career Journey',
    title: 'Verified Milestones',
    subtitle: 'Real experience & recognition',
    body: 'Growing through hands-on engineering and national innovation showcases.',
    items: [
      '2025 · Web Development Intern at CodeBind Technologies, Trichy (Built Business Management System with PHP & MySQL; AI Workshop)',
      "2025 · Presenter at PERI CREATECH'25 National Level Project Expo, PERI Institute of Technology, Chennai",
    ],
  },
};
