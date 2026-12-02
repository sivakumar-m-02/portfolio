// All portfolio content lives here — edit this file to update the site.
// Nothing in the components below is hardcoded content; it's all read from this object.

export const profile = {
  name: 'Sivakumar M',
  initials: 'SM',
  role: 'Software Engineer & React Native Developer',
  roles: [
    'React Native Developer',
    'Software Engineer',
    'Full Stack Developer',
    'Cross-Platform App Builder',
  ],
  location: 'Sivakasi, Tamil Nadu, India',
  email: 'sivakumarmariappan30@gmail.com',
  phone: '+91 93607 63552',
  tagline:
    'I build cross-platform mobile apps and enterprise web platforms — from React Native, Next.js, and TypeScript to Node.js APIs, SQL/MongoDB, and AI-powered features, shipped to thousands of real users.',
  summary:
    'Software Engineer & React Native Developer with 3+ years of experience building cross-platform mobile applications and enterprise web platforms using React Native, Next.js, React.js, TypeScript, and Node.js. Skilled in designing role-based dashboards, RESTful APIs with SQL and MongoDB, native module integrations, and performance optimization across Agile, cross-functional teams.',
  resumeFile: '/Sivakumar_M_Resume.pdf',
  portfolioUrl: 'https://sivakumar-dev.vercel.app',
  socials: [
    { label: 'Email', href: 'mailto:sivakumarmariappan30@gmail.com', kind: 'email' },
    // { label: 'GitHub', href: 'https://github.com/', kind: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/siva-kumar-m-594a09238/', kind: 'linkedin' },
  ],
};

export const strengths = [
  { label: 'Cross-platform mobile', detail: 'React Native, React Navigation, Native Modules, Reanimated, EAS Build, Expo' },
  { label: 'Web & API architecture', detail: 'Next.js, React.js, Node.js, TypeScript, REST APIs, role-based dashboards' },
  { label: 'Database & Caching', detail: 'SQL, MySQL, MongoDB schema design, Redis caching & offline sync' },
  { label: 'AI & Performance', detail: 'Natural-language parsing, WebView AI assistants, memoization & lazy loading' },
];

export const skillGroups = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    accent: 'signal',
    skills: [
      'React Native',
      'React Navigation',
      'Native Modules',
      'Reanimated',
      'EAS Build',
      'Expo',
      'Push Notifications',
      'Offline Support & Caching',
      'Android & iOS Development',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: 'signal',
    skills: [
      'Next.js',
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Responsive UI Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    accent: 'mint',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'API Security',
      'JWT Authentication',
      'Middleware Development',
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    accent: 'amber',
    skills: [
      'SQL',
      'MySQL',
      'MongoDB',
      'Mongoose',
      'Redis',
      'Database Schema Design',
    ],
  },
  {
    id: 'state',
    title: 'State Management',
    accent: 'mint',
    skills: ['Redux', 'Redux Toolkit', 'Context API', 'MobX'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    accent: 'amber',
    skills: [
      'AWS S3',
      'AWS EC2',
      'CloudWatch',
      'CI/CD Fundamentals',
      'Version Control (Git & GitHub)',
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality',
    accent: 'mint',
    skills: ['Jest', 'Unit Testing', 'API Validation'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'signal',
    skills: ['JavaScript', 'TypeScript', 'Core Java', 'C'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    accent: 'amber',
    skills: ['Git', 'GitHub', 'Android Studio', 'Xcode', 'VS Code', 'Postman'],
  },
];

export const projects = [
  {
    id: 'utility-billing',
    companyId: 'truwave',
    name: 'Utility Billing & Municipal Management Platform',
    role: 'Software Engineer · Truwave Software',
    accent: 'signal',
    frame: 'utility',
    description:
      'A cloud-based enterprise platform centralizing municipal utility operations, customer management, billing, payments, and field service activities for municipal corporations and utility service providers.',
    features: [
      'Building responsive, reusable frontend modules with Next.js, React.js, and TypeScript including data tables, forms, and configuration screens',
      'Developing role-based dashboards for Super Admin, System Admin, Customer Care Agents, Technicians, and Dispatchers',
      'Implementing core billing workflows covering premises, parcels, contracts, meter installations, readings, validations, invoicing, and payments',
      'Developing Node.js backend functionality and integrating REST APIs with SQL databases for administration, utility settings, and user access',
      'Supporting financial and field service operations including GL batch processing, write-offs, dunning, collections, service cases, and dispatching',
    ],
    stack: ['Next.js', 'React.js', 'TypeScript', 'JavaScript (ES6+)', 'Node.js', 'SQL', 'REST APIs'],
  },
  {
    id: 'conference',
    companyId: 'mitrahsoft',
    name: 'Conference Management Mobile Application',
    role: 'Associate Software Engineer · MitrahSoft',
    accent: 'amber',
    frame: 'event',
    description:
      'A cross-platform React Native application enabling real-time conference scheduling, session tracking, and attendee management for large-scale events with thousands of users, backed by 20+ RESTful API endpoints.',
    features: [
      'Redesigned core navigation with a dynamic, ID-based screen resolution architecture, removing hardcoded routes and making new screens configuration-driven',
      'Integrated 20+ RESTful API endpoints with Redux state management and optimized data retrieval using MongoDB and Redis caching',
      'Developed camera-based QR check-in via Native Modules with offline support and background sync, cutting attendee check-in time by ~40%',
      'Implemented mobile UI/UX across home, side menu, session agenda, search, and profile modules for Android and iOS phones and tablets',
      'Built real-time push notifications, social feed, in-app chat, and AI-assisted query resolution via WebView while stabilizing production releases',
    ],
    stack: ['React Native', 'TypeScript', 'Redux', 'React Navigation', 'Native Modules', 'Reanimated', 'Node.js', 'MongoDB', 'Redis', 'REST APIs'],
  },
  {
    id: 'expense',
    name: 'AI-Powered Expense Tracker Application',
    role: 'React Native Developer',
    accent: 'mint',
    frame: 'finance',
    description:
      'An AI-powered personal finance mobile app built from scratch with natural-language expense entry, voice-to-text input, receipt scanning, smart budgeting tools, and financial analytics.',
    features: [
      'Integrated a voice-to-text native module in a bare React Native CLI setup with manual Android and iOS permission configuration',
      'Designed a custom animated “liquid glass” tab bar and dark glass-morphism UI using native blur effects, gradients, and Reanimated spring animations',
      'Built natural-language expense entry, AI-powered summary cards, receipt scanning, and real-time search with filtering and highlighting',
      'Implemented React Navigation and improved app load time by approximately 35% through memoization and lazy loading',
      'Ensured release quality with Jest unit tests and automated iOS/Android deployments via EAS Build',
    ],
    stack: ['React Native CLI', 'Firebase', 'Reanimated', 'React Navigation', 'Native Modules', 'Jest', 'EAS Build', 'AI / NLP'],
  },
];

export const experience = [
  {
    id: 'truwave',
    company: 'Truwave Software',
    focus: 'Frontend Development – Utility Billing Platform',
    title: 'Software Engineer',
    period: 'October 2026 — Present',
    points: [
      'Contribute to an enterprise cloud-based Utility Billing platform for municipal corporations and utility service providers',
      'Build responsive, reusable frontend components using Next.js, React.js, and TypeScript, including role-based dashboards, data tables, forms, and configuration modules',
      'Develop Node.js backend functionality and integrate REST APIs with SQL databases',
      'Implement core billing workflows including premises, parcels, contracts, meter installations, meter readings, validations, invoice generation, and payment management',
      'Support customer care and field service workflows, including service initiation, termination, cases, and dispatching',
    ],
  },
  {
    id: 'mitrahsoft',
    company: 'MitrahSoft',
    location: 'Kovilpatti',
    focus: 'React Native Mobile Application Development',
    title: 'Associate Software Engineer',
    period: 'October 2023 — September 2026',
    points: [
      'Developed and maintained React Native features for an enterprise conference and event platform used by thousands of attendees on Android and iOS',
      'Implemented a dynamic, ID-based screen resolution system for app navigation, replacing hardcoded configuration and reducing the effort to add new screens',
      'Integrated RESTful APIs for data synchronization, authentication, and role-based screen access on the client side',
      'Optimized performance through memoization, lazy loading, and render-cycle profiling, improving screen load responsiveness on low-end Android devices',
      'Debugged and resolved native module crashes, state management bugs, and cross-platform rendering defects, including tablet scaling and SVG rendering issues',
      'Collaborated with cross-functional Agile teams to gather requirements, plan sprints, and ship production releases',
    ],
  },
];

export const achievements = [
  {
    stat: '1000s',
    label: 'End users served',
    detail: 'Delivered production-ready applications adopted by thousands of end users, maintaining reliability under real-world scale.',
  },
  {
    stat: '~35%',
    label: 'Load time improved',
    detail: 'Applied performance practices including memoization, lazy loading, caching, and custom native animations to boost mobile responsiveness.',
  },
  {
    stat: '~40%',
    label: 'Faster check-in speed',
    detail: 'Engineered Native Module camera access for QR check-in and offline sync, drastically cutting queue times.',
  },
  {
    stat: '3+ yrs',
    label: 'Production experience',
    detail: 'Full lifecycle delivery across cross-platform mobile apps, enterprise web platforms, and backend services with Agile teams.',
  },
];

export const education = [
  {
    course: 'B.E., Computer Science & Engineering',
    institution: 'K.L.N College of Engineering, Pottapalayam',
    year: '2019 – 2023',
    score: '8.5 CGPA',
  },
  {
    course: 'HSC',
    institution: 'Kalaimagal Hr. Sec. School, Thiruthangal',
    year: '2018 – 2019',
    score: '83.17%',
  },
  {
    course: 'SSLC',
    institution: 'Kalaimagal Hr. Sec. School, Thiruthangal',
    year: '2016 – 2017',
    score: '94%',
  },
];

export const certifications = [
  'Certified in C and C++ Programming',
  'Completed a three-day Cyber Security workshop conducted by Sankar Raj Subramanian, CEO, Prompt InfoTech',
  'Certified Training, Microsoft Dynamics 365 Business Central – Great Innovus Company',
  'Awarded highest marks in Mathematics, 12th Board Examination',
];

export const languagesKnown = ['English (Read, Write, Speak)', 'Tamil (Read, Write, Speak)'];
