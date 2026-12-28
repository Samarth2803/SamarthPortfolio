/**
 * Single Editable Source of Truth for Samarth Suresh Powar's Portfolio.
 * Update placeholder values (LinkedIn URL, email, college name, academic period,
 * resume PDF path) directly here whenever ready.
 */

export const PROFILE = {
  fullName: 'Samarth Suresh Powar',
  shortName: 'Samarth Powar',
  initials: 'SP',
  greeting: "Hi, I'm Samarth Powar",
  primaryRole: 'Full Stack Developer',
  typingRoles: [
    'Full Stack Developer',
    'Cybersecurity Enthusiast',
    'Python Developer',
    'AI Explorer',
  ],
  bio: 'B.Tech Computer Science Engineering student and Cybersecurity Intern at Walstar Media. Passionate about building secure, modern web applications with Python, SQL, React, and Artificial Intelligence.',
  location: 'Kolhapur, Maharashtra',
  githubUsername: 'Samarth2803',
  githubUrl: 'https://github.com/Samarth2803',
  avatarUrl: 'https://avatars.githubusercontent.com/u/280660275?v=4',

  // Verified profile links (still overridable via .env if desired).
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/samarthpowar28',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'samarthpowar01@gmail.com',

  // Official resume PDF served directly from /public/resume.pdf.
  resumePath: '/resume.pdf',
  resumeFileName: 'Samarth_Powar_Resume.pdf',
  resumeLastUpdated: 'Verified PDF · Ready to download',

  // Optional Contact Form integrations (NEVER produces fake success messages).
  contactConfig: {
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
    emailjsServiceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    emailjsTemplateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    emailjsPublicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'fullstack',
    title: 'Full Stack Engineering',
    description:
      'Building clean, responsive React interfaces backed by Node.js, Express, FastAPI, and structured SQL/NoSQL data layers.',
    accent: 'cyan',
  },
  {
    id: 'security',
    title: 'Secure Software Mindset',
    description:
      'Applying defensive cybersecurity fundamentals, authentication best practices, and log/threat analysis from day one.',
    accent: 'purple',
  },
  {
    id: 'ai-data',
    title: 'Python, SQL & Applied AI',
    description:
      'Exploring machine learning valuation models, computer vision pipelines, and reliable data workflows with Python & SQL.',
    accent: 'blue',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    accent: 'from-cyan-400/20 to-blue-500/20 border-cyan-400/30',
    iconColor: 'text-cyan-500 dark:text-cyan-400',
    skills: ['Python', 'JavaScript', 'Java'],
    note: 'Core languages for backend logic, automation, web apps, and coursework.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    accent: 'from-blue-400/20 to-indigo-500/20 border-blue-400/30',
    iconColor: 'text-blue-500 dark:text-blue-400',
    skills: ['HTML', 'CSS', 'React.js'],
    note: 'Responsive layouts, modern UI design systems, and interactive web views.',
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    accent: 'from-indigo-400/20 to-purple-500/20 border-indigo-400/30',
    iconColor: 'text-indigo-500 dark:text-indigo-400',
    skills: ['Node.js', 'Express.js'],
    note: 'RESTful API design, authentication flows, and server-side integration.',
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    accent: 'from-purple-400/20 to-fuchsia-500/20 border-purple-400/30',
    iconColor: 'text-purple-500 dark:text-purple-400',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL'],
    note: 'Relational schema modeling, querying, and NoSQL document persistence.',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: 'ShieldCheck',
    accent: 'from-emerald-400/20 to-cyan-500/20 border-emerald-400/30',
    iconColor: 'text-emerald-500 dark:text-emerald-400',
    skills: ['Security Analysis', 'Threat Detection'],
    note: 'Log parsing, heuristic detection rules, and defensive security fundamentals.',
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    icon: 'BrainCircuit',
    accent: 'from-violet-400/20 to-purple-500/20 border-violet-400/30',
    iconColor: 'text-violet-500 dark:text-violet-400',
    skills: ['Machine Learning', 'Data Analysis'],
    note: 'Predictive modeling, regression workflows, and applied computer vision exploration.',
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    accent: 'from-sky-400/20 to-indigo-500/20 border-sky-400/30',
    iconColor: 'text-sky-500 dark:text-sky-400',
    skills: ['Git', 'GitHub', 'VS Code'],
    note: 'Version control, collaborative repositories, and daily development workflow.',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'walstar-media',
    role: 'Cybersecurity Intern',
    organization: 'Walstar Media',
    type: 'Internship',
    location: 'Kolhapur, Maharashtra',
    period: 'Current (Editable period)',
    summary:
      'Gaining practical exposure to defensive cybersecurity principles, information security awareness, and structured technical learning inside a professional environment.',
    responsibilities: [
      'Learning cybersecurity fundamentals and defensive security concepts.',
      'Understanding information security practices and data protection principles.',
      'Developing security awareness across common threats and safe workflows.',
      'Supporting risk assessment fundamentals and clear technical documentation.',
      'Applying practical technical learning alongside full-stack development skills.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering (B.E.) in Computer Science',
    institution: 'D.Y. Patil School of Engineering & Management, Kolhapur',
    period: '2023 – 2027',
    location: 'Kolhapur, Maharashtra',
    focus: [
      'Core coursework spanning programming, databases (SQL), computer networks, and software engineering.',
      'Member, Computer Society of India (CSI) Student Chapter and Web Development Club.',
      'Hands-on exploration in Cybersecurity, Python, Artificial Intelligence, and Full Stack Web Development.',
    ],
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC, 12th)',
    institution: 'Vivekanand College, Kolhapur',
    period: '2021 – 2023',
    location: 'Kolhapur, Maharashtra',
    focus: ['Completed Higher Secondary education in Kolhapur.'],
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC, 10th)',
    institution: 'Tavanappa Patne Highschool, Kolhapur',
    period: '2020 – 2021',
    location: 'Kolhapur, Maharashtra',
    focus: ['Completed Secondary School education in Kolhapur.'],
  },
];

/**
 * Verified certificates & credentials.
 * - Codec Technologies internship certificate PDF is stored locally in /public/certificates/.
 * - Other entries come directly from the uploaded resume PDF; drop their PDFs into
 *   /public/certificates/ and set `pdfUrl` whenever ready.
 */
export const CERTIFICATES = [
  {
    id: 'codec-python-intern',
    title: 'Python Developer Intern — Certificate of Internship',
    issuer: 'Codec Technologies Pvt. Ltd.',
    category: 'Internship',
    date: 'Sep 30, 2026 – Nov 1, 2026',
    duration: '1 Month',
    credentialId: 'CORPORATE6759d549ce59e1733940553',
    credentialLabel: 'AICTE ID',
    accreditation: 'AICTE & ICAC Approved · Google for Education Partner',
    signatory: 'Dr. Anurag Shrivastava, Program Manager',
    description:
      'Completed a 1-month AICTE & ICAC approved industrial training and internship program as a Python Developer Intern.',
    pdfUrl: '/certificates/codec-python-developer-intern.pdf',
    fileName: 'Samarth_Powar_Codec_Python_Intern_Certificate.pdf',
    featured: true,
    tags: ['Python', 'AICTE Approved', 'Internship', 'Industrial Training'],
  },
  {
    id: 'eduskills-prompt-engineering-ai-intern',
    title: 'Prompt Engineering for AI Virtual Internship',
    subtitle: 'Certificate of Virtual Internship',
    issuer: 'AICTE – EduSkills',
    category: 'Internship',
    date: 'Aug 2026 – Oct 2026',
    duration: '8 Weeks',
    grade: 'O (Outstanding)',
    credentialId: '4693ac5734d4fc292434',
    credentialLabel: 'Certificate ID',
    studentId: 'STU6710d764c9c311729156964',
    accreditation: 'Ministry of Education · AICTE · National Internship Portal',
    signatory: 'Dr. Buddha Chandrasekhar (CCO, AICTE) & Shubhajit Jagadev (CEO, EduSkills)',
    description:
      'Completed an 8-week AICTE–EduSkills Prompt Engineering for AI Virtual Internship earning Grade O (Outstanding, 90–100).',
    pdfUrl: '/certificates/eduskills-prompt-engineering-ai-intern.pdf',
    fileName: 'Samarth_Powar_EduSkills_Prompt_Engineering_AI_Internship.pdf',
    featured: true,
    tags: ['Prompt Engineering', 'AI', 'AICTE – EduSkills', 'Grade O'],
  },
  {
    id: 'eduskills-java-fullstack-intern',
    title: 'Java Full Stack Developer Virtual Internship',
    subtitle: 'Certificate of Virtual Internship',
    issuer: 'AICTE – EduSkills',
    category: 'Internship',
    date: 'Oct 2025 – Dec 2025',
    duration: '10 Weeks',
    grade: 'O (Outstanding)',
    credentialId: 'e9b4c7a09b83304187ac46c1f04f487c',
    credentialLabel: 'Certificate ID',
    studentId: 'STU6710d764c9c311729156964',
    accreditation: 'Ministry of Education · AICTE · National Internship Portal',
    signatory: 'Dr. Buddha Chandrasekhar (CCO, AICTE) & Shubhajit Jagadev (CEO, EduSkills)',
    description:
      'Completed a 10-week AICTE–EduSkills Java Full Stack Developer Virtual Internship earning Grade O (Outstanding, 90–100).',
    pdfUrl: '/certificates/eduskills-java-fullstack-intern.pdf',
    fileName: 'Samarth_Powar_EduSkills_Java_FullStack_Internship.pdf',
    featured: true,
    tags: ['Java', 'Full Stack', 'AICTE – EduSkills', 'Grade O'],
  },
  {
    id: 'hackerrank-sql-advanced',
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    category: 'Certification',
    date: '23 Dec, 2026',
    credentialId: '81B07BA93F0B',
    credentialLabel: 'ID',
    signatory: 'Harishankaran K, CTO, HackerRank',
    description:
      'Passed the HackerRank SQL (Advanced) skill certification test covering complex queries, optimization, and analytical SQL.',
    pdfUrl: '/certificates/hackerrank-sql-advanced.pdf',
    fileName: 'Samarth_Powar_HackerRank_SQL_Advanced.pdf',
    featured: false,
    tags: ['SQL', 'Advanced', 'HackerRank'],
  },
  {
    id: 'hackerrank-sql-intermediate',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    category: 'Certification',
    date: '23 Dec, 2026',
    credentialId: '3C452CA8ED2F',
    credentialLabel: 'ID',
    signatory: 'Harishankaran K, CTO, HackerRank',
    description:
      'Passed the HackerRank SQL (Intermediate) skill certification test covering joins, subqueries, and aggregations.',
    pdfUrl: '/certificates/hackerrank-sql-intermediate.pdf',
    fileName: 'Samarth_Powar_HackerRank_SQL_Intermediate.pdf',
    featured: false,
    tags: ['SQL', 'Intermediate', 'HackerRank'],
  },
  {
    id: 'hackerrank-sql-basic',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    category: 'Certification',
    date: '18 Jul, 2026',
    credentialId: '44D05312AECD',
    credentialLabel: 'ID',
    signatory: 'Harishankaran K, CTO, HackerRank',
    description:
      'Passed the HackerRank SQL (Basic) skill certification test covering fundamental querying and relational filtering.',
    pdfUrl: '/certificates/hackerrank-sql-basic.pdf',
    fileName: 'Samarth_Powar_HackerRank_SQL_Basic.pdf',
    featured: false,
    tags: ['SQL', 'Basic', 'HackerRank'],
  },
  {
    id: 'nptel-cloud-computing',
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    category: 'Certification',
    date: 'Listed on Resume',
    description: 'NPTEL certification covering core Cloud Computing concepts and architectures.',
    pdfUrl: null,
    featured: false,
    tags: ['Cloud Computing', 'NPTEL'],
  },
  {
    id: 'nptel-dbms',
    title: 'Database Management Systems (DBMS)',
    issuer: 'NPTEL',
    category: 'Certification',
    date: 'Listed on Resume',
    description: 'NPTEL certification in relational database design, normalization, and DBMS fundamentals.',
    pdfUrl: null,
    featured: false,
    tags: ['DBMS', 'SQL', 'NPTEL'],
  },
];

export const CERTIFICATE_FILTERS = ['All', 'Internship', 'Certification'];

/**
 * Curated metadata enrichment strictly mapped to VERIFIED real GitHub repositories
 * currently hosted on https://github.com/Samarth2803.
 * Only used to enrich repositories returned LIVE by the GitHub REST API — never creates fake repos.
 */
export const REPO_ENRICHMENTS = {
  cybersecurity: {
    displayTitle: 'CYBERGLASS — Threat Detection & Log Analyzer',
    shortTagline: 'AI/Heuristic Cyber Threat Detection & Security Log Analyzer',
    description:
      'Self-contained full-stack SOC platform that ingests mixed authentication logs (.txt, .log, .csv up to 15 MB), runs sliding-window detection rules (RULE-001–004), and delivers per-IP forensic timelines with PostgreSQL/SQLite fallback.',
    categories: ['Cybersecurity', 'Python', 'Web Development'],
    priority: 1,
    highlights: [
      'Multi-format log parser for CSV, pipe-delimited, and unstructured syslog lines.',
      'Sliding-window detection rules for brute-force, credential stuffing, repeated failures & bursts.',
      'Hour-bucket alert deduplication, analyst triage Console & streaming CSV exports.',
      'PostgreSQL support with automatic local SQLite fallback & 9 Pytest unit tests.',
    ],
    techBadges: ['Python', 'FastAPI', 'React.js', 'SQLAlchemy', 'PostgreSQL', 'SQLite', 'Recharts', 'Pytest'],
    theme: 'cyber',
  },
  signbridge: {
    displayTitle: 'SignBridge',
    shortTagline: 'Real-Time Sign Language Dialect Translator (EN + मराठी)',
    description:
      'Assistive computer vision web application turning live 21-point MediaPipe hand geometry into stabilized, bilingual English and Marathi (मराठी) speech output with transparent confidence gating.',
    categories: ['AI/ML', 'Python', 'Web Development'],
    priority: 3,
    highlights: [
      'MediaPipe Tasks HandLandmarker + OpenCV extract live 3D hand coordinates with skeletal overlay.',
      '≥ 0.75 geometric fit gate, 12-frame consensus buffer & 1.6s cooldown for flicker-free stability.',
      'Guarded Web Speech API synthesis supporting en-US & mr-IN output.',
      'Modern React 18 & Tailwind CSS v4 studio UI with live pose preview & transcript tools.',
    ],
    techBadges: ['Python', 'FastAPI', 'MediaPipe', 'OpenCV', 'React.js', 'Tailwind CSS', 'Web Speech API'],
    theme: 'ai',
  },
  'real-estate': {
    displayTitle: 'Real Estate Hub',
    shortTagline: 'AI-Powered Property Discovery & Price Valuation Platform',
    description:
      'Decoupled full-stack real estate platform for Kolhapur & Maharashtra featuring multi-facet search, side-by-side comparison, role-based portals, and ML valuation via a Gradient Boosting Regressor.',
    categories: ['AI/ML', 'Python', 'Web Development'],
    priority: 4,
    highlights: [
      'Gradient Boosting Regressor valuation microservice (R² = 0.9676) with ±6% confidence bands.',
      'Multi-facet property filtering across locality, type, listing mode, and budget.',
      'Buyer, Seller & Admin workspaces secured with JWT and bcryptjs authentication.',
      'Automatic in-memory seed fallback when MongoDB is not running locally.',
    ],
    techBadges: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'Python', 'scikit-learn'],
    theme: 'estate',
  },
  'hospital-management': {
    displayTitle: 'Hospital Management System',
    shortTagline: 'Full-Stack OPD Appointment & Clinical Portal',
    description:
      'Academic full-stack web application built for D. Y. Patil Medical College, Hospital & Research Centre, Kolhapur uniting Admin, Doctor, and Patient workflows in one place.',
    categories: ['Web Development'],
    priority: 5,
    highlights: [
      'Admin analytics for doctors, patients, appointments & consultation revenue with full CRUD.',
      'Doctor workspace for visit status tracking, diagnoses, visit history & prescriptions.',
      'Patient portal with 30-minute OPD slot booking designed to prevent double booking.',
      'Zero-setup SQLite persistence via sql.js with JWT & bcryptjs authentication.',
    ],
    techBadges: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'SQL', 'Tailwind CSS', 'JWT'],
    theme: 'hospital',
  },
};

export const PROJECT_FILTERS = [
  'All Projects',
  'Web Development',
  'Python',
  'AI/ML',
  'Cybersecurity',
];
