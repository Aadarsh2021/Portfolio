export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  VUE = "vue",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  PRETTIER = "prettier",
  NPM = "npm",
  FIREBASE = "firebase",
  WORDPRESS = "wordpress",
  LINUX = "linux",
  DOCKER = "docker",
  NGINX = "nginx",
  AWS = "aws",
  VIM = "vim",
  VERCEL = "vercel",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "ES6+, async event loop & full-stack scripting 🚀",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "End-to-end strict type safety across full-stack 🔒",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML5",
    shortDescription: "Semantic, accessible markup with 100 SEO score 🌐",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS3",
    shortDescription: "Responsive layouts, 3D transforms & glass UI 🎨",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription: "Modular enterprise SaaS & concurrent rendering ⚛️",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.VUE]: {
    id: 6,
    name: "vue",
    label: "Python",
    shortDescription: "AI/ML pipelines & M.Tech research @ IIT Patna 🐍",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 7,
    name: "nextjs",
    label: "Vite",
    shortDescription: "Sub-second HMR bundling & 95+ Lighthouse builds ⚡",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 8,
    name: "tailwind",
    label: "Tailwind",
    shortDescription: "Utility-first design systems & dark mode UI 🌊",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  [SkillNames.NODEJS]: {
    id: 9,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "High-throughput async backend runtimes & APIs 🟢",
    color: "#68a063",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 10,
    name: "express",
    label: "Express",
    shortDescription: "REST API gateways with JWT & rate limiting 🛡️",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 11,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Relational schemas, RLS & 20-30% query speedup 🐘",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 12,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "NoSQL document storage & aggregation indexing 🍃",
    color: "#4db33d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.GIT]: {
    id: 13,
    name: "git",
    label: "Git",
    shortDescription: "Distributed version control & clean branching 🐙",
    color: "#f05032",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 14,
    name: "github",
    label: "GitHub",
    shortDescription: "CI/CD workflows & production collaboration 🐙",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.PRETTIER]: {
    id: 15,
    name: "prettier",
    label: "Motion",
    shortDescription: "Framer Motion 60fps UI transitions & springs ✨",
    color: "#bb4b96",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg",
  },
  [SkillNames.NPM]: {
    id: 16,
    name: "npm",
    label: "REST API",
    shortDescription: "Schema-validated APIs & Postman testing 📮",
    color: "#ff6c37",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
  },
  [SkillNames.FIREBASE]: {
    id: 17,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Cloud Functions, Firestore, Auth & Hosting 🔥",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  [SkillNames.WORDPRESS]: {
    id: 18,
    name: "wordpress",
    label: "Supabase",
    shortDescription: "PostgreSQL RLS & multi-tenant data isolation ⚡",
    color: "#3ecf8e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  },
  [SkillNames.LINUX]: {
    id: 19,
    name: "linux",
    label: "Linux",
    shortDescription: "Bash scripting & production server management 🐧",
    color: "#fcc624",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 20,
    name: "docker",
    label: "CI / CD",
    shortDescription: "Automated GitHub builds & secure deploys 🚀",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.NGINX]: {
    id: 21,
    name: "nginx",
    label: "JWT/RBAC",
    shortDescription: "Cryptographic auth & multi-tier access control 🔐",
    color: "#008000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg",
  },
  [SkillNames.AWS]: {
    id: 22,
    name: "aws",
    label: "LLM AI",
    shortDescription: "Generative AI pipelines & career scoring 🤖",
    color: "#ff9900",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.VIM]: {
    id: 23,
    name: "vim",
    label: "ML / DS",
    shortDescription: "Predictive modeling & M.Tech @ IIT Patna 🧠",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 24,
    name: "vercel",
    label: "Cloud",
    shortDescription: "Serverless triggers & edge cloud backends ☁️",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Jan 2026",
    endDate: "Oct 2026",
    title: "Full Stack Developer",
    company: "Ash-Tech Solutions, Delhi, India",
    description: [
      "Developed production-grade full-stack applications using React.js, JavaScript, Node.js, and Express.js, translating complex enterprise requirements into scalable features.",
      "Designed RESTful APIs with input validation, middleware, structured error handling, and authorization for secure multi-tenant workflows.",
      "Implemented JWT and Firebase Authentication with Role-Based Access Control (RBAC) across administrative and client tiers.",
      "Engineered cloud backends with Firebase Cloud Functions, Supabase PostgreSQL, and Firestore; optimized database operations, improving performance by approximately 20–30%.",
      "Contributed across the software lifecycle: requirement analysis, API integration, automated testing, debugging, and production maintenance."
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.POSTGRES,
      SkillNames.FIREBASE,
      SkillNames.TS,
    ],
  },
  {
    id: 2,
    startDate: "Jul 2025",
    endDate: "Jan 2026",
    title: "Backend Developer Intern",
    company: "Ash-Tech Solutions, Delhi, India",
    description: [
      "Built backend services and REST APIs with Node.js and Express.js, implementing robust validation and error handling.",
      "Developed serverless workflows with Firebase Cloud Functions and integrated Supabase PostgreSQL; designed schemas and optimized indexing.",
      "Tested APIs with Postman and managed source code collaboration using Git and GitHub.",
    ],
    skills: [
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.POSTGRES,
      SkillNames.GIT,
      SkillNames.GITHUB,
    ],
  },
  {
    id: 3,
    startDate: "Jun 2026",
    endDate: "Jun 2028",
    title: "M.Tech in AI & Data Science",
    company: "Indian Institute of Technology Patna",
    description: [
      "Master of Technology candidate specializing in Artificial Intelligence, Machine Learning, and distributed data systems.",
      "Conducting advanced research in predictive modeling, deep learning architectures, and scalable data-intensive pipelines.",
    ],
    skills: [
      SkillNames.TS,
      SkillNames.POSTGRES,
      SkillNames.LINUX,
      SkillNames.DOCKER,
    ],
  },
  {
    id: 4,
    startDate: "2021",
    endDate: "2025",
    title: "B.Tech, Computer Science Engineering",
    company: "G.L. Bajaj Group of Institutions, Greater Noida",
    description: [
      "Bachelor of Technology in Computer Science Engineering.",
      "Strong foundation in data structures, algorithms, database management systems, and full-stack software development.",
    ],
    skills: [
      SkillNames.JS,
      SkillNames.REACT,
      SkillNames.NODEJS,
      SkillNames.POSTGRES,
    ],
  },
  {
    id: 5,
    startDate: "Published",
    endDate: "2024",
    title: "Patent Holder (2 Patents)",
    company: "Intellectual Property of India",
    description: [
      "Patent 1: GPS-Based Luggage Security System — Hardware + cloud tracking & anti-theft telemetry mechanism.",
      "Patent 2: Agricultural Management Device — IoT smart sensor system for soil & environmental monitoring in precision agriculture.",
    ],
    skills: [
      SkillNames.NODEJS,
      SkillNames.FIREBASE,
      SkillNames.LINUX,
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "GPS-Based Luggage Security System",
    issuer: "Published Patent (2024)",
    isPatent: true,
    detail: "Published patent for an innovative GPS-based luggage security and tracking mechanism.",
  },
  {
    title: "Agricultural Management Device",
    issuer: "Published Patent (2024)",
    isPatent: true,
    detail: "Published patent for an IoT & smart agricultural management device.",
  },
  {
    title: "4th Place — ITS Codeathon",
    issuer: "ITS Codeathon",
    isPatent: false,
    detail: "Achieved 4th place in competitive collegiate programming and system building.",
  },
  {
    title: "Machine Learning & Python Programming",
    issuer: "CutShort Certified",
    isPatent: false,
    detail: "Validated proficiency in Python programming and core machine learning models.",
  },
  {
    title: "Data Science Certification",
    issuer: "Google Launchpad",
    isPatent: false,
    detail: "Certification in data analysis, predictive modeling, and data pipelines.",
  },
  {
    title: "AI & Machine Learning",
    issuer: "AICTE EduSkills",
    isPatent: false,
    detail: "Comprehensive coursework and certification in applied AI and deep learning architectures.",
  },
];

export const BLOG_POSTS = [
  {
    title: "Scaling Cloud Inventory: How I Built a Sub-Second Scanning Engine",
    category: "System Architecture",
    date: "Mar 2026",
    link: "https://medium.com/@thakuraadarsh1/scaling-cloud-inventory-how-i-built-a-sub-second-scanning-engine-461bb2873767",
  },
  {
    title: "AI & Talent Matching: The Future of Global Recruitment",
    category: "AI & Recruitment",
    date: "Feb 2026",
    link: "https://medium.com/@thakuraadarsh1/ai-talent-matching-the-future-of-global-recruitmen-edb6682e252f",
  },
];

export const TESTIMONIALS = [
  {
    name: "Prof. Dr. Rajesh Kumar",
    role: "Project Supervisor, G L Bajaj",
    content: "Aadarsh is a problem-solver who thinks about the bigger picture. His ability to engineer scalable enterprise architectures is remarkable.",
    impact: "Architectural Lead",
  },
  {
    name: "Sarah Johnson",
    role: "Senior Backend Lead",
    content: "He single-handedly optimized our API response time by 60% and improved system scalability by 300%.",
    impact: "60% API Boost",
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
