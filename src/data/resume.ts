export interface SocialLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  stack: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  period: string;
  stack: string;
  url?: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Achievement {
  title: string;
  award: string;
  period: string;
  url?: string;
  bullets: string[];
}

export const resume = {
  name: 'Himanshu Gupta',
  tagline: 'Software Engineer',
  pitch:
    'Backend-focused Software Engineer at Clear (Cleartax). I build scalable, ' +
    'reliable systems — payments, workflows, and automation — with a strong ' +
    'foundation in problem-solving and DSA.',
  email: 'himanshu29gupta0703@gmail.com',
  phone: '+91 8769376362',
  location: 'Bengaluru, India',
  resumeUrl: '/resume.pdf',
  openToWork: true,

  socials: [
    { label: 'GitHub', url: 'https://github.com/himanshu07gupta' },
    { label: 'LinkedIn', url: '#' },
    { label: 'LeetCode', url: '#' },
    { label: 'CodeChef', url: '#' },
  ] as SocialLink[],

  about: [
    'I’m a Software Engineer at Clear (Cleartax) in Bengaluru, where I work across ' +
      'payments, workflow orchestration, and large-scale automation. I started here ' +
      'as an intern and transitioned into a full-time engineering role.',
    'I come from an Electronics & Communication Engineering background at NIT ' +
      'Jalandhar, but software is where I found my craft — I enjoy designing clean ' +
      'backend systems and sharpening my problem-solving through competitive programming.',
  ],

  quickFacts: [
    { label: 'Currently', value: 'Software Engineer @ Clear' },
    { label: 'Education', value: 'B.E. ECE, NIT Jalandhar (8.33 CGPA)' },
    { label: 'Based in', value: 'Bengaluru, India' },
    { label: 'Focus', value: 'Backend · Distributed Systems · Automation' },
  ],

  experience: [
    {
      company: 'Clear (Cleartax)',
      role: 'Software Engineer',
      location: 'Bengaluru',
      period: 'Sept 2025 – Present',
      stack: 'Python · Temporal · Redis · CI/CD',
      bullets: [
        'Enhanced the CI/CD pipeline to automate from PR creation to production ' +
          'deployment, with Slack notifications for real-time monitoring and alerts.',
        'Built delayed workflow and scheduler solutions using Temporal.io.',
        'Integrated a new payment gateway into the existing payment architecture.',
        'Automated third-party web flows with Playwright using a browser pool, ' +
          'cutting service memory consumption by 5x over standard automation sessions.',
        'Designed a continuous polling API leveraging Redis for caching to enhance ' +
          'business logic.',
      ],
    },
    {
      company: 'Clear (Cleartax)',
      role: 'Software Engineer Intern',
      location: 'Bengaluru',
      period: 'Jan 2025 – Aug 2025',
      stack: 'Spring Boot · MySQL · Next.js',
      bullets: [
        'Optimized SQL execution with composite indexing on critical columns, ' +
          'reducing query processing cost from 2.75 to 0.57.',
        'Designed a ticketing feature that auto-generated service tickets from user ' +
          'email queries and routed users to relevant product pages — streamlining ' +
          '5,000+ support queries.',
        'Built scalable DB schemas for the ticketing system via Spring Boot/JPA, ' +
          'integrated third-party RESTful APIs and Spring AI Maven configurations.',
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: 'Automatic Dish Alignment System',
      period: 'April 2024',
      stack: 'Node.js · Express · Arduino · React',
      url: '#',
      bullets: [
        'Controlled dish alignment through combined software–hardware integration.',
        'Integrated Node with Arduino over an HTTP server for direct hardware ' +
          'control via a React web interface.',
        'Used a real-time angle-data API for precise motor rotation, achieving ' +
          '88% alignment accuracy.',
      ],
    },
    {
      title: 'Finance App Architecture',
      period: 'February 2024',
      stack: 'Node.js · Express · MongoDB',
      url: '#',
      bullets: [
        'Designed a backend server with 10+ endpoints and optimized MongoDB storage.',
        'Built a filtering feature to help users discover and connect with relevant ' +
          'individuals.',
      ],
    },
  ] as ProjectItem[],

  skillGroups: [
    { title: 'Languages', items: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'] },
    {
      title: 'Backend',
      items: ['Spring Boot', 'Node.js', 'Express', 'Temporal', 'REST APIs', 'JPA'],
    },
    { title: 'Frontend', items: ['React', 'Next.js', 'HTML/CSS', 'Tailwind'] },
    {
      title: 'Data & Infra',
      items: ['MySQL', 'MongoDB', 'Redis', 'CI/CD', 'Playwright', 'Linux'],
    },
    {
      title: 'Fundamentals',
      items: ['DSA', 'OOP', 'DBMS', 'Microservices', 'Machine Learning'],
    },
  ] as SkillGroup[],

  codingProfiles: [
    { label: 'LeetCode', value: 'Max 1752 · Top 10% worldwide' },
    { label: 'CodeChef', value: '3★ · Max 1639 · Global Rank 200 (Starters 112)' },
  ],

  metrics: [
    { value: 1752, suffix: '', decimals: 0, label: 'LeetCode rating · top 10% worldwide' },
    { value: 5000, suffix: '+', decimals: 0, label: 'Support queries streamlined' },
    { value: 88, suffix: '%', decimals: 0, label: 'Alignment accuracy achieved' },
    { value: 5, suffix: '×', decimals: 0, label: 'Service memory reduced' },
  ],

  achievements: [
    {
      title: 'IChip Hackathon, NIT Jalandhar',
      award: '2nd Position',
      period: 'December 2022',
      url: '#',
      bullets: [
        'Engineered a hardware-based DES encryption/decryption scheme in Verilog, ' +
          'achieving 83% accuracy for image processing in ECB mode.',
        'Processed 1024×1024 grayscale images with per-pixel encryption (values 0–255).',
      ],
    },
    {
      title: 'Smart Tank — TechFest Program, NIT Jalandhar',
      award: '1st Position (Team)',
      period: 'October 2022',
      url: '#',
      bullets: [
        'Pitched an attendance system using intentional face recognition with a ' +
          'web-based database management interface.',
        'Collaborated across two IDEATHON rounds for the IIC competition.',
      ],
    },
  ] as Achievement[],
};

export type Resume = typeof resume;
