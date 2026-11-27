import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { GitHubCalendar } from 'react-github-calendar';
import 'react-github-calendar/tooltips.css';
import EnvironmentSwitcher from './EnvironmentSwitcher';
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
  Send,
  CheckCircle,
  ArrowLeft,
  ExternalLink,
  Calendar,
  Terminal,
  Globe,
  Cpu,
  Code,
  Sparkles,
  Zap,
  TrendingUp,
  Activity,
  Mail,
  Shield,
  Database
} from 'lucide-react';

// Custom inline SVG icons for brands (Github, Linkedin, Linktree/Instagram)
const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const LinktreeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2L2 22h20L12 2zM12 6l7.5 13h-15L12 6z" />
  </svg>
);

const TwoLineMenuIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="4" y1="8" x2="20" y2="8" />
    <line x1="4" y1="16" x2="20" y2="16" />
  </svg>
);

// Technology letter mappings for "MEDHINI"
const medhiniLetters = [
  { char: 'M', suffix: 'YSQL', prefix: '', type: 'suffix', logText: 'MYSQL // Relational database modeling, schema design, and query optimization' },
  { char: 'E', suffix: 'XPRESS', prefix: '', type: 'suffix', logText: 'EXPRESS.JS // Minimalist web framework for Node.js REST API backends' },
  { char: 'D', suffix: 'OCKER', prefix: '', type: 'suffix', logText: 'DOCKER // Microservices containerization, image layering, and dev environment scaling' },
  { char: 'H', suffix: 'YBRID', prefix: '', type: 'suffix', logText: 'HYBRID SYSTEMS // Unified cross-platform app ecosystems and hybrid hosting' },
  { char: 'I', suffix: 'NFOSYS', prefix: '', type: 'suffix', logText: 'INFOSYS SPRINGBOARD // Data Science internship and pragati path cohort execution' },
  { char: 'N', suffix: 'ODE', prefix: '', type: 'suffix', logText: 'NODE.JS // Event-driven backend development and high-performance server runtimes' },
  { char: 'I', suffix: '', prefix: 'A', type: 'prefix', logText: 'AI & ML // LLMs, prompt engineering, and intelligent cloud-native agents' }
];

const getFullWord = (item) => {
  if (!item) return '';
  return item.type === 'prefix' ? (item.prefix + item.char) : (item.char + item.suffix);
};

// Interactive letter morph component for primary name "MEDHINI"
const AnimatedLetter = ({ item, index, hoveredIdx, setHoveredIdx, clickedIdx, setClickedIdx, theme }) => {
  const isHovered = (hoveredIdx !== null)
    ? (hoveredIdx === index)
    : (clickedIdx === index);
  const isAnyHovered = (hoveredIdx !== null) || (clickedIdx !== null);
  const isOtherHovered = isAnyHovered && !isHovered;

  return (
    <div
      onMouseEnter={() => setHoveredIdx(index)}
      onMouseLeave={() => setHoveredIdx(null)}
      onClick={(e) => {
        e.stopPropagation();
        setClickedIdx(clickedIdx === index ? null : index);
      }}
      className="flex items-center justify-center transition-all duration-300 h-16 sm:h-44 md:h-[12.5rem] lg:h-[14rem] cursor-pointer"
    >
      <div className={`flex items-center select-none font-sans font-black text-4xl sm:text-8xl md:text-[10rem] lg:text-[11rem] tracking-[-0.05em] leading-none transition-all duration-300 smooth-text ${isOtherHovered ? 'blur-[3px] opacity-25 scale-95 select-none' : 'opacity-100 scale-100'
        } ${isHovered ? 'filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] drop-shadow-[0_0_40px_rgba(216,180,254,0.55)]' : ''
        }`}>

        {item.type === 'prefix' && (
          <motion.span
            initial={{ width: 0, opacity: 0 }}
            animate={{
              width: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`inline-flex flex-shrink-0 overflow-hidden whitespace-nowrap bg-gradient-to-b from-white via-zinc-100 to-[#D8B4FE] bg-clip-text text-transparent font-sans font-black text-4xl sm:text-8xl md:text-[10rem] lg:text-[11rem] tracking-[-0.05em] uppercase smooth-text ${isHovered ? 'pl-4 sm:pl-6 pr-1' : 'p-0'}`}
          >
            {item.prefix}
          </motion.span>
        )}

        <motion.span
          animate={{
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.2 }}
          className={`inline-flex flex-shrink-0 cursor-default transition-all duration-300 smooth-text px-1 ${isHovered
            ? 'bg-gradient-to-b from-white via-zinc-100 to-[#D8B4FE] bg-clip-text text-transparent'
            : (theme === 'dark' ? 'text-white' : 'text-zinc-900')
            }`}
        >
          {item.char}
        </motion.span>

        {item.type === 'suffix' && (
          <motion.span
            initial={{ width: 0, opacity: 0 }}
            animate={{
              width: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`inline-flex flex-shrink-0 overflow-hidden whitespace-nowrap bg-gradient-to-b from-white via-zinc-100 to-[#D8B4FE] bg-clip-text text-transparent font-sans font-black text-4xl sm:text-8xl md:text-[10rem] lg:text-[11rem] tracking-[-0.05em] uppercase smooth-text ${isHovered ? 'pl-1 pr-4 sm:pr-6' : 'p-0'}`}
          >
            {item.suffix}
          </motion.span>
        )}
      </div>
    </div>
  );
};

// Custom styled DEV letters
const AnimatedGradientLetter = ({ char, delay, hoveredIdx, clickedIdx }) => {
  const isHovered = hoveredIdx !== null;
  const isClicked = clickedIdx !== null;

  return (
    <motion.span
      initial={{ y: 80, opacity: 0 }}
      animate={{
        y: 0,
        opacity: isClicked ? 1.0 : (isHovered ? 0.4 : 0.8),
        filter: isClicked
          ? "blur(0px)"
          : (isHovered ? "blur(2px)" : "blur(0px)")
      }}
      transition={{
        y: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.2 },
        filter: { duration: 0.2 }
      }}
      whileHover={{
        y: -10,
        scale: 1.12,
        opacity: 1,
        filter: "none"
      }}
      className="inline-flex cursor-default font-sans font-black tracking-[-0.05em] select-none dev-gradient transition-all duration-150 text-3.5xl sm:text-7.5xl md:text-[9.5rem] lg:text-[10.5rem] leading-[0.85] smooth-text px-0.5 sm:px-1 flex-shrink-0"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
};

// Interactive top-right DevOps Telemetry Widget
const TelemetryHeaderWidget = ({ lenisRef }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [uptime, setUptime] = useState(0);
  const [cpu, setCpu] = useState(6.4);

  // Uptime ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // CPU fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Number((4.5 + Math.random() * 8.2).toFixed(1)));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (sec) => {
    const h = Math.floor(sec / 3600).toString().padStart(2, '0');
    const m = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const handleStatusClick = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo('#telemetry', { duration: 1.2, offset: -40 });
    }
  };

  return (
    <div className="relative flex flex-col items-end">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-zinc-950/80 backdrop-blur-md cursor-pointer select-none text-[10px] md:text-xs font-mono font-bold text-zinc-400 hover:border-indigo-500/40 hover:text-indigo-400 transition-all duration-300 shadow-lg"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>SYS STATUS: OPTIMAL</span>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-10 right-0 w-56 p-4 rounded-xl border border-white/5 bg-zinc-950/95 backdrop-blur-xl shadow-2xl flex flex-col gap-3 z-50 text-[10px] md:text-xs font-mono text-zinc-400"
          >
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="text-zinc-500 uppercase tracking-wider font-bold">Node Telemetry</span>
              <span className="text-emerald-400 font-bold">ONLINE</span>
            </div>

            <div className="flex justify-between items-center">
              <span>CPU Load:</span>
              <span className="text-zinc-200 font-bold">{cpu}%</span>
            </div>
            <div className="w-full bg-zinc-900/50 h-1.5 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${cpu * 8}%` }}
                transition={{ duration: 0.5 }}
                className="bg-indigo-500 h-full rounded-full"
              />
            </div>

            <div className="flex justify-between items-center">
              <span>Memory usage:</span>
              <span className="text-zinc-200 font-bold">412MB / 1024MB</span>
            </div>

            <div className="flex justify-between items-center">
              <span>Node Uptime:</span>
              <span className="text-zinc-200 font-bold">{formatUptime(uptime)}</span>
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                handleStatusClick();
              }}
              className="mt-2 w-full py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-center transition-colors cursor-pointer"
            >
              Open Telemetry Logs
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};



const pipelineStages = [
  {
    id: "cicd",
    number: "01",
    name: "cloud-platforms",
    namespace: "cloud-and-platforms",
    category: "CLOUD // PLATFORMS",
    colorTheme: {
      text: "text-purple-400",
      border: "border-purple-500/20",
      glow: "shadow-[0_0_15px_rgba(168,85,247,0.25)]",
      badge: "bg-purple-500/10 border-purple-500/20 text-purple-300",
      bgSelected: "bg-purple-500/5 border-purple-500/40",
      accent: "#a855f7"
    },
    skills: [
      { name: "Google Cloud Platform" },
      { name: "Compute Engine" },
      { name: "Cloud Run" },
      { name: "Cloud Functions" },
      { name: "Firebase" },
      { name: "Vercel" },
      { name: "Render" }
    ],
    use: "Cloud and platform experience includes Google Cloud Platform services as well as Firebase, Vercel, and Render.",
    yaml: `group: cloud-and-platforms
platforms:
  - Google Cloud Platform
  - Compute Engine
  - Cloud Run
  - Cloud Functions
  - Firebase
  - Vercel
  - Render`,
    logs: [
      "$ skills inspect cloud-and-platforms",
      "[OK] Google Cloud Platform",
      "[OK] Compute Engine, Cloud Run, Cloud Functions",
      "[OK] Firebase, Vercel, Render"
    ]
  },
  {
    id: "gateway",
    number: "02",
    name: "containers-and-ci-cd",
    namespace: "containers-and-ci-cd",
    category: "CONTAINERS // CI/CD",
    colorTheme: {
      text: "text-indigo-400",
      border: "border-indigo-500/20",
      glow: "shadow-[0_0_15px_rgba(99,102,241,0.25)]",
      badge: "bg-indigo-500/10 border-indigo-500/20 text-indigo-300",
      bgSelected: "bg-indigo-500/5 border-indigo-500/40",
      accent: "#6366f1"
    },
    skills: [
      { name: "Docker" },
      { name: "Docker Compose" },
      { name: "Nginx" },
      { name: "GitHub Actions" },
      { name: "Git" },
      { name: "Trivy" }
    ],
    use: "Container and CI/CD tools used across projects include Docker, Docker Compose, Nginx, GitHub Actions, Git, and Trivy.",
    yaml: `group: containers-and-ci-cd
tools:
  - Docker
  - Docker Compose
  - Nginx
  - GitHub Actions
  - Git
  - Trivy`,
    logs: [
      "$ skills inspect containers-and-ci-cd",
      "[OK] Docker and Docker Compose",
      "[OK] Nginx and GitHub Actions",
      "[OK] Git and Trivy"
    ]
  },
  {
    id: "compute",
    number: "03",
    name: "languages-and-frameworks",
    namespace: "languages-and-frameworks",
    category: "LANGUAGES // FRAMEWORKS",
    colorTheme: {
      text: "text-cyan-400",
      border: "border-cyan-500/20",
      glow: "shadow-[0_0_15px_rgba(6,182,212,0.25)]",
      badge: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
      bgSelected: "bg-cyan-500/5 border-cyan-500/40",
      accent: "#06b6d4"
    },
    skills: [
      { name: "Python" },
      { name: "JavaScript" },
      { name: "Dart" },
      { name: "Flask" },
      { name: "React" },
      { name: "Flutter" }
    ],
    use: "Languages and frameworks used in application development include Python, JavaScript, Dart, Flask, React, and Flutter.",
    yaml: `group: languages-and-frameworks
languages:
  - Python
  - JavaScript
  - Dart
frameworks:
  - Flask
  - React
  - Flutter`,
    logs: [
      "$ skills inspect languages-and-frameworks",
      "[OK] Python, JavaScript, Dart",
      "[OK] Flask, React, Flutter"
    ]
  },
  {
    id: "database",
    number: "04",
    name: "data-and-learning",
    namespace: "data-and-learning",
    category: "DATA // LEARNING",
    colorTheme: {
      text: "text-emerald-400",
      border: "border-emerald-500/20",
      glow: "shadow-[0_0_15px_rgba(16,185,129,0.25)]",
      badge: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
      bgSelected: "bg-emerald-500/5 border-emerald-500/40",
      accent: "#10b981"
    },
    skills: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Redis" },
      { name: "Kubernetes (Learning)" }
    ],
    use: "Data technologies include PostgreSQL, MySQL, and Redis. Kubernetes is currently a learning focus.",
    yaml: `group: data-and-learning
data:
  - PostgreSQL
  - MySQL
  - Redis
learning:
  - Kubernetes`,
    logs: [
      "$ skills inspect data-and-learning",
      "[OK] PostgreSQL, MySQL, Redis",
      "[INFO] Learning Kubernetes"
    ]
  }
];


const timelineChapters = [
  {
    chapter: "EXPERIENCE I",
    title: "Women Techmakers Ambassador",
    role: "Women Techmakers Ambassador, APAC",
    institution: "Women Techmakers",
    period: "SEP 2026 - PRESENT",
    description: "Selected as 1 of 512 global ambassadors from 1,900+ applicants across 130 countries for the first Technovation-led cohort. Supports women in tech through community, campus outreach, and mentorship.",
    skills: ["Community", "Campus Outreach", "Mentorship"]
  },
  {
    chapter: "EXPERIENCE II",
    title: "CI/CD and Release Automation",
    role: "DevOps Engineer (Intern)",
    institution: "Benevolate (Remote)",
    period: "APR 2026 - AUG 2026",
    description: "Builds and maintains automated build and deployment workflows for mobile applications, reducing manual testing effort and streamlining delivery. Runs end-to-end functional, UI and performance testing to catch issues before release, and collaborates with cross-functional teams in an Agile setup. Develops in Flutter and Dart, which is the application the pipelines build, test and ship.",
    skills: ["CI/CD", "Build Automation", "Deployment Workflows", "GitHub", "Flutter", "Mobile App Testing", "Agile"]
  },
  {
    chapter: "EXPERIENCE III",
    title: "Student Coordinator",
    role: "Student Coordinator",
    institution: "Youth Red Cross, SDMIT",
    period: "JAN 2026 - PRESENT",
    description: "Serves as a Student Coordinator with Youth Red Cross at SDMIT.",
    skills: ["Youth Red Cross", "Student Coordination"]
  },
  {
    chapter: "EXPERIENCE IV",
    title: "Innovation and Startups",
    role: "StartUp Coordinator",
    institution: "Institution's Innovation Council, SDMIT",
    period: "AUG 2025 - PRESENT",
    description: "Coordinates ideation sessions, workshops, and startup events, and mentors student teams.",
    skills: ["Ideation Sessions", "Workshops", "Startup Events", "Mentorship"]
  },
  {
    chapter: "EXPERIENCE V",
    title: "Search Help Community",
    role: "Google Product Expert",
    institution: "Google Search Help Community",
    period: "JUL 2025 - JUL 2026",
    description: "Contributed as a Google Product Expert in the Search Help Community.",
    skills: ["Google Search Help Community"]
  },
  {
    chapter: "EXPERIENCE VI",
    title: "Pragati: Path to Future",
    role: "Data Science Track, Cohort 5",
    institution: "Infosys Springboard",
    period: "APR 2025 - JUL 2025",
    description: "Participated in Infosys Springboard Pragati: Path to Future, Cohort 5, on the Data Science track.",
    skills: ["Data Science"]
  },
  {
    chapter: "EXPERIENCE VII",
    title: "Agri-Tech Startup",
    role: "Co-Founder",
    institution: "Berukodige Farm",
    period: "JAN 2025 - PRESENT",
    description: "Co-founded an agri-tech startup combining plant nursery operations and technology. Building a nursery management product and running the YouTube channel \"Farmerly Note on Flowers\".",
    skills: ["Agri-Tech", "Plant Nursery Operations", "Nursery Management Product"]
  },
  {
    chapter: "EXPERIENCE VIII",
    title: "Google Cloud Community",
    role: "Google Cloud Innovators Member",
    institution: "Google Cloud Innovators",
    period: "AUG 2024 - PRESENT",
    description: "Member of the Google Cloud Innovators community.",
    skills: ["Google Cloud"]
  },
  {
    chapter: "EXPERIENCE IX",
    title: "Youth Red Cross",
    role: "Student Volunteer",
    institution: "Youth Red Cross, SDMIT",
    period: "JUN 2024 - JAN 2026",
    description: "Served as a Student Volunteer with Youth Red Cross at SDMIT.",
    skills: ["Youth Red Cross", "Student Volunteering"]
  }
];

const projectsList = [
  {
    title: "Sentinel",
    category: "Cloud-Native DevSecOps Data Pipeline",
    description: "Ingests live Bitcoin prices with Python into Neon serverless PostgreSQL. Uses a multi-stage Docker build, GitHub Actions with Trivy scanning and GitHub Encrypted Secrets, and a Grafana Cloud dashboard.",
    tags: ["Python", "Docker", "GitHub Actions", "Trivy", "PostgreSQL", "Grafana"],
    github: "https://github.com/medhinibr/sentinel-devops-pipeline",
    endpoint: null
  },
  {
    title: "Vyamir",
    category: "Containerized Weather Intelligence Platform",
    description: "A Flask and React weather platform with GitHub Actions CI, multi-stage Docker builds, Redis caching, health checks, Render Blueprints deployment, and Locust load tests.",
    tags: ["Flask", "React", "GitHub Actions", "Docker", "Redis", "Locust"],
    github: "https://github.com/medhinibr/Vyamir",
    endpoint: "https://vyamir-app.onrender.com/"
  },
  {
    title: "Nivarya Setu",
    category: "Paper-Trading Platform",
    description: "A paper-trading platform using live NSE/BSE data, with a React frontend, Flask REST API, PostgreSQL on Supabase, a thread-safe quote cache, and serverless deployment on Vercel.",
    tags: ["React", "Flask", "PostgreSQL", "Supabase", "Vercel"],
    github: "https://github.com/medhinibr/Nivarya_Setu",
    endpoint: "https://nivarya-setu.vercel.app"
  },
  {
    title: "Ed-Wise",
    category: "AI-Powered Learning Management System",
    description: "A learning platform with dashboards for students, teachers, and parents, gamification, and a Groq (LLaMA 3) study assistant, built with Firebase and vanilla JavaScript.",
    tags: ["Firebase", "JavaScript", "Groq", "LLaMA 3", "Gamification"],
    github: "https://github.com/medhinibr/Ed-Wise",
    endpoint: "https://ed-wise.netlify.app/"
  },
  {
    title: "Portfolio",
    category: "GitOps and Chaos-Engineering Demo",
    description: "This portfolio demonstrates GitOps and chaos engineering, with a multi-stage Docker build using Node and Nginx and an automated pipeline to Vercel.",
    tags: ["Docker", "Node", "Nginx", "GitHub Actions", "Vercel"],
    github: "https://github.com/medhinibr/gitops-resilience-simulator",
    endpoint: "https://medhini-portfolio.vercel.app/"
  }
];

// Interactive DevOps SSH terminal shell component
const DevOpsTerminal = ({ theme, lenisRef }) => {
  const [history, setHistory] = useState([
    'Welcome to DevOps Node-01 terminal.',
    'Type "help" to see available commands or click the shortcuts below.',
    ''
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const terminalEndRef = useRef(null);

  const isFirstRender = useRef(true);

  // Auto scroll to bottom of console logs
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = async (cmdText) => {
    const trimmed = cmdText.trim().toLowerCase();
    if (!trimmed) return;

    // Add command to history
    setHistory(prev => [...prev, `medhini@devops-node-01:~$ ${cmdText}`]);

    if (trimmed === 'clear') {
      setHistory([]);
      return;
    }

    if (trimmed === 'help') {
      setHistory(prev => [
        ...prev,
        'Available commands:',
        '  about     - Display personal overview & focus',
        '  skills    - Navigate to Technical Arsenal section',
        '  projects  - Navigate to Selected Works section',
        '  contact   - Navigate to Get In Touch section',
        '  pipeline  - Run the portfolio Docker build and Vercel deployment demo',
        '  clear     - Reset the terminal screen'
      ]);
      return;
    }

    if (trimmed === 'about') {
      setHistory(prev => [
        ...prev,
        'Identity: B R Medhini',
        'Role: Entry-level Cloud and DevOps Engineer',
        'Education: Final-year B.E. Information Technology student at SDMIT (Sep 2023 to May 2027)',
        'Location: Koppa, Karnataka, India',
        'Tools: Google Cloud, Docker, GitHub Actions, Python',
        'Open to entry-level Cloud, DevOps, and Software Engineering roles'
      ]);
      return;
    }

    if (trimmed === 'skills') {
      setHistory(prev => [...prev, 'Navigating to Technical Arsenal...']);
      if (lenisRef?.current) {
        lenisRef.current.scrollTo('#skills', { duration: 1.2, offset: -40 });
      } else {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (trimmed === 'projects') {
      setHistory(prev => [...prev, 'Navigating to Selected Works...']);
      if (lenisRef?.current) {
        lenisRef.current.scrollTo('#works', { duration: 1.2, offset: -40 });
      } else {
        document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (trimmed === 'contact') {
      setHistory(prev => [...prev, 'Navigating to Contact Section...']);
      if (lenisRef?.current) {
        lenisRef.current.scrollTo('#contact', { duration: 1.2, offset: -40 });
      } else {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (trimmed === 'pipeline') {
      if (isExecuting) return;
      setIsExecuting(true);
      setHistory(prev => [
        ...prev,
        'Initializing the portfolio container build...',
        'Preparing the multi-stage Docker build...'
      ]);

      // Stage 1: Docker Build
      await new Promise(r => setTimeout(r, 800));
      setHistory(prev => [
        ...prev,
        'Build stage: Node',
        'Step 2/3 : COPY . .',
        'Step 3/3 : RUN npm run build',
        'Runtime stage: Nginx'
      ]);

      // Stage 2: Compile & Build
      await new Promise(r => setTimeout(r, 1000));
      setHistory(prev => [
        ...prev,
        ' ---> Vite building production assets...',
        'Portfolio production build completed.'
      ]);

      // Stage 3: Vercel Deployment
      await new Promise(r => setTimeout(r, 900));
      setHistory(prev => [
        ...prev,
        '',
        '$ deploy portfolio to Vercel',
        '=== Vercel Deployment ===',
        'Live URL: https://medhini-portfolio.vercel.app/',
        'Preparing project release...'
      ]);

      await new Promise(r => setTimeout(r, 1000));
      setHistory(prev => [
        ...prev,
        '✓ Portfolio deployment demo complete.',
        'Live URL: https://medhini-portfolio.vercel.app/'
      ]);
      setIsExecuting(false);
      return;
    }

    // Default error command
    setHistory(prev => [
      ...prev,
      `bash: ${cmdText}: command not found. Type "help" to see available commands.`
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Shell Container */}
      <div
        className={`w-full rounded-2xl border text-left font-mono shadow-xl relative overflow-hidden flex flex-col h-[380px] ${theme === 'dark' ? 'bg-[#0b0b0d] border-white/5 text-zinc-300' : 'bg-zinc-950 border-zinc-800 text-zinc-300'
          }`}
        onClick={() => document.getElementById('ssh-input')?.focus()}
      >
        {/* Terminal Header */}
        <div className={`flex items-center justify-between px-5 py-3.5 border-b ${theme === 'dark' ? 'border-white/5 bg-[#121216]' : 'border-zinc-800 bg-zinc-900'
          }`}>
          <div className="flex gap-2 items-center">
            <span className="w-3.5 h-3.5 rounded-full bg-red-500/80"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-green-500/80"></span>
            <span className="text-xs md:text-sm text-zinc-500 ml-2 font-mono">ssh medhini@devops-node-01</span>
          </div>
          <span className="text-[10px] md:text-xs text-zinc-600 font-mono">PORT: 22</span>
        </div>

        {/* Console logs output */}
        <div className="flex-1 p-5 overflow-y-auto font-mono text-xs md:text-sm leading-relaxed space-y-1.5 scrollbar-thin">
          {history.map((line, idx) => {
            let colorClass = 'text-zinc-300';
            if (line.startsWith('medhini@devops-node-01:~$')) {
              colorClass = 'text-indigo-400 font-bold';
            } else if (line.startsWith('✓') || line.includes('Success')) {
              colorClass = 'text-emerald-400';
            } else if (line.startsWith('bash:') || line.includes('WARNING:')) {
              colorClass = 'text-red-400';
            } else if (line.startsWith('  ') || line.startsWith('Available')) {
              colorClass = 'text-zinc-400';
            } else if (line.startsWith('$')) {
              colorClass = 'text-cyan-400';
            }

            return (
              <div key={idx} className={`${colorClass} whitespace-pre-wrap`}>
                {line}
              </div>
            );
          })}

          {/* Active Input Line */}
          {!isExecuting && (
            <div className="flex items-center gap-1.5 text-zinc-300">
              <span className="text-indigo-400 font-bold text-xs md:text-sm">medhini@devops-node-01:~$</span>
              <input
                id="ssh-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-zinc-100 caret-indigo-400 font-mono text-xs md:text-sm"
                placeholder=""
                autoComplete="off"
              />
            </div>
          )}

          {isExecuting && (
            <div className="flex items-center gap-2 text-indigo-400 font-bold animate-pulse text-xs md:text-sm">
              <span>[RUNNING BUILD PIPELINE...]</span>
            </div>
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>

      {/* Shortcut Command Pills */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-[11px] md:text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider mr-1">Shortcuts:</span>
        {['help', 'pipeline', 'skills', 'projects', 'contact', 'clear'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => executeCommand(cmd)}
            disabled={isExecuting}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-mono font-bold border transition-all ${theme === 'dark'
              ? 'bg-[#18181b]/80 border-white/5 text-zinc-400 hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/5'
              : 'bg-zinc-100 border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-indigo-500/40 hover:bg-indigo-500/5'
              }`}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const theme = 'dark';
  const [envMode, setEnvMode] = useState('prod'); // 'prod' | 'dev'
  const [showSkillsRaw, setShowSkillsRaw] = useState(false);
  const [showProjectsRaw, setShowProjectsRaw] = useState(false);
  const [showTimelineRaw, setShowTimelineRaw] = useState(false);
  const [debugLogs, setDebugLogs] = useState([
    { id: 1, time: new Date().toLocaleTimeString(), text: 'KERNEL // Initialized Medhini portfolio workspace.' },
    { id: 2, time: new Date().toLocaleTimeString(), text: 'NET // GCP global target loaded: http://localhost:5173' },
    { id: 3, time: new Date().toLocaleTimeString(), text: 'ENV_MODE set to PRODUCTION (Stable)' }
  ]);

  const addDebugLog = (text) => {
    setDebugLogs(prev => [
      ...prev,
      { id: Date.now() + Math.random(), time: new Date().toLocaleTimeString(), text }
    ].slice(-100));
  };
  
  const [chaosState, setChaosState] = useState('stable'); // 'stable' | 'crashed' | 'healing'
  const [chaosTarget, setChaosTarget] = useState(null); // 'skills' | 'works'

  const triggerChaosMonkey = () => {
    if (chaosState !== 'stable') return;
    
    const targets = ['skills', 'works'];
    const chosenTarget = targets[Math.floor(Math.random() * targets.length)];
    
    setChaosState('crashed');
    setChaosTarget(chosenTarget);
    
    addDebugLog(`CHAOS MONKEY // Initiating network disturbance...`);
    addDebugLog(`CHAOS MONKEY // Target component selected: ${chosenTarget.toUpperCase()}`);
    addDebugLog(`CHAOS MONKEY // Injecting SIGKILL into ${chosenTarget}-pod-deployment...`);
    
    setTimeout(() => {
      setChaosState('healing');
      addDebugLog(`KUBELET // Pod failure detected for namespace: default`);
      addDebugLog(`REPLICASE // Rescheduling replacement pod for ${chosenTarget}...`);
      addDebugLog(`NET // Resuming routing tables...`);
      
      setTimeout(() => {
        setChaosState('stable');
        setChaosTarget(null);
        addDebugLog(`SYSTEM // Pod restored. Liveness probe: 200 OK.`);
        addDebugLog(`SYSTEM // Chaos engineering self-healing complete!`);
      }, 1800);
    }, 2000);
  };
  
  const envModeRef = useRef(envMode);
  useEffect(() => {
    envModeRef.current = envMode;
  }, [envMode]);

  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [clickedIdx, setClickedIdx] = useState(null);
  useEffect(() => {
    if (hoveredIdx !== null && envMode === 'dev') {
      const item = medhiniLetters[hoveredIdx];
      addDebugLog(`UI_INTERACTION // Hovered letter: ${item.char} (${item.prefix || item.suffix})`);
    }
  }, [hoveredIdx, envMode]);

  useEffect(() => {
    if (clickedIdx !== null && envMode === 'dev') {
      addDebugLog(`UI_INTERACTION // Locked letter details: ${medhiniLetters[clickedIdx].char}`);
    }
  }, [clickedIdx, envMode]);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(pipelineStages[0]);
  const [k8sTab, setK8sTab] = useState('logs');
  const [printedLogs, setPrintedLogs] = useState([]);

  useEffect(() => {
    setPrintedLogs([]);
    const timers = [];
    let currentLines = [];
    selectedSkill.logs.forEach((line, idx) => {
      const timer = setTimeout(() => {
        currentLines.push(line);
        setPrintedLogs([...currentLines]);
      }, idx * 220);
      timers.push(timer);
    });
    return () => timers.forEach(clearTimeout);
  }, [selectedSkill]);

  const [selectedChapter, setSelectedChapter] = useState(0);
  const [githubYear, setGithubYear] = useState(2026);
  const [contributionData, setContributionData] = useState([]);
  const [contributionsLoading, setContributionsLoading] = useState(false);

  useEffect(() => {
    setContributionsLoading(true);
    fetch(`https://github-contributions-api.jogruber.de/v4/medhinibr?y=${githubYear}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.contributions) {
          setContributionData(data.contributions);
        }
        setContributionsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setContributionsLoading(false);
      });
  }, [githubYear]);

  useEffect(() => {
    if (envMode === 'dev') {
      addDebugLog(`TELEMETRY // Switched active resource: ${selectedSkill.name} (Namespace: ${selectedSkill.namespace})`);
    }
  }, [selectedSkill, envMode]);

  useEffect(() => {
    if (envMode === 'dev') {
      addDebugLog(`ARCHIVE // Loaded Chapter ${selectedChapter + 1} (${timelineChapters[selectedChapter].title})`);
    }
  }, [selectedChapter, envMode]);

  useEffect(() => {
    if (envMode === 'dev') {
      addDebugLog(`NET // API call to GitHub Contributions API for year: ${githubYear}`);
    }
  }, [githubYear, envMode]);

  useEffect(() => {
    if (envMode === 'dev') {
      addDebugLog(`TELEMETRY // Rerouted console buffer stream to tab: ${k8sTab}`);
    }
  }, [k8sTab, envMode]);

  const [hoveredProjectIdx, setHoveredProjectIdx] = useState(null);
  const [selectedDevOpsStage, setSelectedDevOpsStage] = useState(1);

  // Custom cursor state variables
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  const lenisRef = useRef(null);

  // Interactive contact form state
  const [contactStep, setContactStep] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [isTransmitting, setIsTransmitting] = useState(false);

  useEffect(() => {
    // Clear URL hash to prevent native browser scroll-to-anchor jumping
    if (window.location.hash) {
      window.history.replaceState("", document.title, window.location.pathname + window.location.search);
    }

    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    // Reset view position to absolute top via Lenis
    setTimeout(() => {
      lenis.scrollTo(0, { immediate: true });
    }, 50);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Custom Interactive Cursor Event Handlers
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = target.closest('a, button, [role="button"], input, select, textarea, .cursor-pointer');
      setIsHoveringClickable(!!isClickable);
    };

    let lastLoggedScrollY = 0;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 200) {
        setScrolledPastHero(true);
      } else {
        setScrolledPastHero(false);
      }
      if (envModeRef.current === 'dev' && Math.abs(scrollY - lastLoggedScrollY) > 250) {
        addDebugLog(`SCROLL // Viewport scroll offset: ${Math.round(scrollY)}px`);
        lastLoggedScrollY = scrollY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  // Contact form submission flow
  const handleContactInput = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
    setFormError('');
  };

  const handleNextStep = (e) => {
    if (e) e.preventDefault();
    if (contactStep === 0) {
      if (!contactForm.name.trim()) {
        setFormError('Please state your identity.');
        return;
      }
      setContactStep(1);
    } else if (contactStep === 1) {
      if (!contactForm.email.trim() || !/\S+@\S+\.\S+/.test(contactForm.email)) {
        setFormError('Please enter a valid reply address.');
        return;
      }
      setContactStep(2);
    } else if (contactStep === 2) {
      if (!contactForm.message.trim()) {
        setFormError('Message cannot be empty.');
        return;
      }
      setIsTransmitting(true);
      fetch("https://formsubmit.co/ajax/brmedhini@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          Name: contactForm.name,
          Email: contactForm.email,
          Message: contactForm.message,
          _subject: `New Portfolio Message from ${contactForm.name}`
        })
      })
        .then(res => res.json())
        .then(() => {
          setIsTransmitting(false);
          setContactStep(3);
        })
        .catch(err => {
          console.error(err);
          setFormError("Transmission failed. Please check connection and try again.");
          setIsTransmitting(false);
        });
    }
  };

  const resetContactForm = () => {
    setContactForm({ name: '', email: '', message: '' });
    setContactStep(0);
    setFormError('');
  };

  // Group daily contributions by month (Jan-Dec) for the line graph
  const getMonthlyContributions = () => {
    const monthlyCounts = Array(12).fill(0);
    if (!contributionData || contributionData.length === 0) {
      return Array(12).fill(0);
    }

    contributionData.forEach(day => {
      if (day.date) {
        const dateParts = day.date.split('-');
        if (dateParts.length === 3) {
          const monthIndex = parseInt(dateParts[1], 10) - 1; // 0-indexed
          if (monthIndex >= 0 && monthIndex < 12) {
            monthlyCounts[monthIndex] += day.count || 0;
          }
        }
      }
    });

    return monthlyCounts;
  };

  const monthlyCounts = getMonthlyContributions();
  const maxVal = Math.max(...monthlyCounts, 1);
  const graphPoints = monthlyCounts.map((count, index) => {
    const x = (index / 11) * 100;
    const y = 28 - (count / maxVal) * 23;
    return { x, y };
  });

  let linePath = `M ${graphPoints[0].x} ${graphPoints[0].y}`;
  for (let i = 1; i < graphPoints.length; i++) {
    const prev = graphPoints[i - 1];
    const curr = graphPoints[i];
    const cpX1 = prev.x + (curr.x - prev.x) / 2;
    const cpY1 = prev.y;
    const cpX2 = prev.x + (curr.x - prev.x) / 2;
    const cpY2 = curr.y;
    linePath += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${curr.x} ${curr.y}`;
  }

  const areaPath = `${linePath} L 100 30 L 0 30 Z`;

  return (
    <div
      onClick={() => setClickedIdx(null)}
      className={`relative min-h-screen font-sans transition-colors duration-300 overflow-x-hidden ${theme === 'dark' ? 'bg-black text-zinc-100' : 'bg-white text-zinc-900'
        }`}
    >
      {/* Dev Mode Grid Overlay */}
      {envMode === 'dev' && (
        <div className="pointer-events-none fixed inset-0 z-[999] opacity-10">
          <div className="h-full w-full bg-[linear-gradient(to_right,rgba(99,102,241,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.25)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      )}
      {/* Custom Interactive Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full bg-white mix-blend-difference pointer-events-none z-50 hidden md:block"
        animate={{
          x: mousePos.x - (isHoveringClickable ? 24 : 8),
          y: mousePos.y - (isHoveringClickable ? 24 : 8),
          scale: isHoveringClickable ? 3.0 : 1.0,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 450, mass: 0.15 }}
      />





      <header className={`fixed top-0 left-0 w-full z-40 flex justify-between items-center px-6 sm:px-16 transition-all duration-300 pointer-events-auto ${scrolledPastHero
          ? (theme === 'dark' ? 'h-16 bg-black/75 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/10' : 'h-16 bg-white/75 backdrop-blur-md border-b border-zinc-200/50 shadow-md')
          : 'h-20 bg-transparent'
        }`}>
        {/* Left Side: Minimalist Name Logo (visible when scrolled past hero) */}
        <div className="flex items-center gap-2 font-mono text-[11px] md:text-sm tracking-widest font-bold">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: scrolledPastHero ? 1 : 0, x: scrolledPastHero ? 0 : -10 }}
            transition={{ duration: 0.3 }}
            className="text-zinc-200"
          >
            MEDHINI B R <span className="text-[#22D3EE] animate-pulse">●</span>
          </motion.span>
        </div>

        {/* Right Side: Resume Button & Telemetry widget side-by-side */}
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {scrolledPastHero && (
              <motion.a
                layoutId="download-resume-btn"
                href="/Resume%20-%20B%20R%20Medhini.pdf"
                download="Resume - B R Medhini.pdf"
                className={`px-4 h-[34px] flex items-center justify-center rounded-full text-[11px] sm:text-[12px] md:text-sm font-bold border shadow-md transition-all duration-300 ${theme === 'dark'
                  ? 'bg-zinc-900 border-white/10 text-white hover:bg-white/5'
                  : 'bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-50'
                  }`}
              >
                Download Resume
              </motion.a>
            )}
          </AnimatePresence>
          <TelemetryHeaderWidget lenisRef={lenisRef} />
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center relative pt-20">
        <div className="mt-0 sm:-mt-20 space-y-4 sm:space-y-6 w-full max-w-full mx-auto px-6 sm:px-16 relative">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center"
          >
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold border uppercase ${theme === 'dark' ? 'bg-[#18181b]/50 border-white/5 text-indigo-400' : 'bg-white/50 border-zinc-200 text-indigo-600'
              }`}>
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse"></span>
              MEDHINI B R // CLOUD AND DEVOPS ENGINEER
            </div>
          </motion.div>



          {/* Heading */}
          <div className="space-y-2 select-none relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center flex-nowrap gap-x-0.5 sm:gap-x-1 text-4xl sm:text-8xl md:text-[10rem] lg:text-[11rem] leading-[0.9] tracking-[-0.07em] w-full overflow-visible h-16 sm:h-44 md:h-[12.5rem] lg:h-[14rem] items-center justify-center"
            >
              <div className="flex justify-center flex-nowrap gap-x-0.5 sm:gap-x-1 w-full h-full items-center origin-center">
                {medhiniLetters.map((item, index) => (
                  <AnimatedLetter
                    key={`medhini-${index}`}
                    item={item}
                    index={index}
                    hoveredIdx={hoveredIdx}
                    setHoveredIdx={setHoveredIdx}
                    clickedIdx={clickedIdx}
                    setClickedIdx={setClickedIdx}
                    theme={theme}
                  />
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center flex-nowrap -mt-2 sm:-mt-4 gap-x-0.5 sm:gap-x-1 leading-[0.85] tracking-[-0.05em] w-full overflow-visible"
            >
              {"DEV".split("").map((char, index) => (
                <AnimatedGradientLetter
                  key={`dev-${index}`}
                  char={char}
                  delay={0.28 + index * 0.04}
                  hoveredIdx={hoveredIdx}
                  clickedIdx={clickedIdx}
                />
              ))}
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[620px] mx-auto text-lg md:text-xl md:text-[22px] leading-relaxed text-[#94A3B8] font-normal mt-6 sm:mt-14"
          >
            I build containerized applications, CI/CD pipelines, and cloud deployments. I am open to entry-level Cloud, DevOps, and Software Engineering roles.
          </motion.p>

          {/* Center Call Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pt-4 sm:pt-8 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6"
          >
            <a
              href="#contact"
              className={`w-[180px] h-[48px] flex items-center justify-center rounded-full text-[13px] md:text-sm font-bold shadow-md transition-all duration-300 ${theme === 'dark'
                ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                : 'bg-zinc-950 text-white hover:bg-zinc-800'
                }`}
            >
              Get in touch
            </a>
            <AnimatePresence>
              {!scrolledPastHero && (
                <motion.a
                  layoutId="download-resume-btn"
                  href="/Resume%20-%20B%20R%20Medhini.pdf"
                  download="Resume - B R Medhini.pdf"
                  exit={{ opacity: 0 }}
                  className={`w-[180px] h-[48px] flex items-center justify-center rounded-full text-[13px] md:text-sm font-bold border transition-all duration-300 ${theme === 'dark'
                    ? 'bg-transparent border-zinc-800 text-white hover:bg-white/5'
                    : 'bg-transparent border-zinc-200 text-zinc-800 hover:bg-zinc-50'
                    }`}
                >
                  Download Resume
                </motion.a>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Identity Section */}
      <section id="identity" className="w-full pt-20 pb-16 sm:pt-32 sm:pb-20 min-h-fit sm:min-h-screen flex flex-col justify-center scroll-mt-28">
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">
          <div className="space-y-3 mb-6 sm:mb-10 text-left">
            <div className="inline-block text-xs md:text-sm font-bold font-mono tracking-widest text-indigo-400 uppercase">
              01 // CLOUD AND DEVOPS ENGINEER
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-6xl font-black font-display leading-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}>
              About me.<br />
              <span className="opacity-45">Building reliable deployments.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-12 gap-6 md:gap-12 items-center">
            <div className="md:col-span-6 space-y-6 text-left">
              <p className={`text-base sm:text-lg md:text-xl leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                I am a final-year B.E. Information Technology student at SDM Institute of Technology, Ujire (Sep 2023 to May 2027), from Koppa, Karnataka, India. I build applications and the containers, pipelines, and checks that keep them running. I work with Google Cloud, Docker, GitHub Actions, and Python. I am open to entry-level Cloud, DevOps, and Software Engineering roles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Cloud and platform skills */}
                <div className={`p-4 rounded-xl border transition-all duration-300 hover:border-indigo-500/30 group/card relative overflow-hidden flex flex-col justify-between ${theme === 'dark' ? 'bg-[#18181b]/30 border-white/5' : 'bg-zinc-50/50 border-zinc-200'}`}>
                  <div>
                    <div className="text-indigo-400 font-mono text-xs md:text-sm uppercase mb-1 font-bold">Cloud and platforms</div>
                    <p className={`text-xs md:text-sm leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>Google Cloud Platform (Compute Engine, Cloud Run, Cloud Functions), Firebase, Vercel, Render.</p>
                  </div>
                  <div className="mt-3 font-mono text-[9px] md:text-[11px] text-zinc-500 bg-black/40 p-2 rounded border border-white/5 flex flex-col gap-0.5 select-none">
                    <div className="text-indigo-400 font-semibold">CLOUD // PLATFORMS</div>
                    <div className="text-emerald-400/80">Google Cloud · Firebase · Vercel · Render</div>
                  </div>
                </div>

                {/* Web Systems Card */}
                <div className={`p-4 rounded-xl border transition-all duration-300 hover:border-blue-500/30 group/card relative overflow-hidden flex flex-col justify-between ${theme === 'dark' ? 'bg-[#18181b]/30 border-white/5' : 'bg-zinc-50/50 border-zinc-200'}`}>
                  <div>
                    <div className="text-blue-400 font-mono text-xs md:text-sm uppercase mb-1 font-bold">Containers and CI/CD</div>
                    <p className={`text-xs md:text-sm leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>Docker, Docker Compose, Nginx, GitHub Actions, Git, and Trivy.</p>
                  </div>
                  {/* Mini visual */}
                  <div className="mt-3 flex items-center justify-between bg-black/40 p-2 rounded border border-white/5 select-none">
                    <span className="font-mono text-[9px] md:text-[11px] text-zinc-500">CI/CD // CONTAINERIZATION</span>
                    <span className="font-mono text-[9px] md:text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> ACTIVE
                    </span>
                  </div>
                </div>

                {/* Cloud & Deployment Card */}
                <div className={`p-4 rounded-xl border transition-all duration-300 hover:border-emerald-500/30 group/card relative overflow-hidden flex flex-col justify-between ${theme === 'dark' ? 'bg-[#18181b]/30 border-white/5' : 'bg-zinc-50/50 border-zinc-200'}`}>
                  <div>
                    <div className="text-emerald-400 font-mono text-xs md:text-sm uppercase mb-1 font-bold">Languages and frameworks</div>
                    <p className={`text-xs md:text-sm leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>Python, JavaScript, Dart, Flask, React, and Flutter.</p>
                  </div>
                  {/* Mini visual */}
                  <div className="mt-3 flex items-center justify-between bg-black/40 p-2 rounded border border-white/5 select-none">
                    <span className="font-mono text-[9px] md:text-[11px] text-zinc-500">APPLICATION TOOLKIT</span>
                    <span className="font-mono text-[9px] md:text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ONLINE
                    </span>
                  </div>
                </div>

                {/* Data and learning skills */}
                <div className={`p-4 rounded-xl border transition-all duration-300 hover:border-purple-500/30 group/card relative overflow-hidden flex flex-col justify-between ${theme === 'dark' ? 'bg-[#18181b]/30 border-white/5' : 'bg-zinc-50/50 border-zinc-200'}`}>
                  <div>
                    <div className="text-purple-400 font-mono text-xs md:text-sm uppercase mb-1 font-bold">Data and learning</div>
                    <p className={`text-xs md:text-sm leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>PostgreSQL, MySQL, and Redis. Currently learning Kubernetes.</p>
                  </div>
                  {/* Mini visual */}
                  <div className="mt-3 flex items-center justify-between bg-black/40 p-2 rounded border border-white/5 select-none">
                    <span className="font-mono text-[9px] md:text-[11px] text-zinc-500">DATA // LEARNING</span>
                    <span className="font-mono text-[9px] md:text-[11px] text-purple-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span> LEARNING
                    </span>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-[#18181b]/30 border-white/5' : 'bg-zinc-50/50 border-zinc-200'}`}>
                  <h3 className="text-purple-400 font-mono text-xs md:text-sm uppercase mb-3 font-bold">Certifications and programs</h3>
                  <ul className={`flex flex-wrap gap-2 text-xs md:text-sm ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {[
                      "Google Cloud Innovators",
                      "Google Cloud Arcade skill badges",
                      "NPTEL Cloud Computing",
                      "Infosys Springboard Pragati Cohort 5",
                      "IIC Foundation Level Certificate"
                    ].map((item) => (
                      <li key={item} className="rounded-full border border-white/10 px-3 py-1">{item}</li>
                    ))}
                  </ul>
                  <a
                    href="https://www.linkedin.com/in/br-medhini/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-xs md:text-sm text-indigo-400 hover:text-indigo-300 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                  >
                    Full list on LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: DevOps SSH Terminal */}
            <div className="md:col-span-6 w-full">
              <DevOpsTerminal theme={theme} lenisRef={lenisRef} />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section (Interactive VPC Map / Topology Map) */}
      <section id="skills" className={`w-full py-16 sm:py-24 min-h-fit sm:min-h-screen flex flex-col justify-center scroll-mt-28 relative ${envMode === 'dev' ? 'border border-dashed border-indigo-500/20' : ''}`}>
        {envMode === 'dev' && (
          <div className="absolute top-2 left-6 z-30 font-mono text-[8px] bg-indigo-950/90 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded uppercase tracking-widest pointer-events-none select-none">
            &lt;SkillsSection /&gt;
          </div>
        )}
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">
          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-12 text-left">
            <div className="flex items-center gap-3">
              <div className="inline-block text-xs md:text-sm font-bold font-mono tracking-widest text-indigo-400 uppercase">
                02 // TECHNICAL ARSENAL
              </div>
              {envMode === 'dev' && (
                <button
                  onClick={() => {
                    setShowSkillsRaw(!showSkillsRaw);
                    addDebugLog(`UI_INTERACTION // Toggled Technical Arsenal RAW PAYLOAD: ${!showSkillsRaw}`);
                  }}
                  className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold uppercase hover:bg-amber-500/20 transition-all cursor-pointer"
                >
                  {showSkillsRaw ? '[Hide Payload]' : '[Show Payload]'}
                </button>
              )}
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-6xl font-black font-display ${theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}>VPC Map // Skills Topology.</h2>
            <p className={`max-w-2xl text-sm md:text-base ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
              Explore my skills by group, starting with cloud platforms and containers. Select a node to view the tools in that group.
            </p>
          </div>

          <AnimatePresence>
            {showSkillsRaw && envMode === 'dev' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden font-mono text-[9px] md:text-[10px]"
              >
                <pre className="p-4 rounded-xl border border-amber-500/20 bg-black/95 text-amber-400/90 overflow-x-auto max-h-72 select-text scrollbar-thin scrollbar-thumb-amber-500/20">
                  {JSON.stringify(pipelineStages, null, 2)}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>

          {chaosTarget === 'skills' ? (
            <div className={`w-full min-h-[400px] border rounded-2xl flex flex-col items-center justify-center p-8 text-center font-mono select-none transition-all duration-300 ${
              chaosState === 'crashed' ? 'border-rose-500/40 bg-rose-950/10 text-rose-400' : 'border-amber-500/40 bg-amber-950/10 text-amber-400'
            }`}>
              {chaosState === 'crashed' ? (
                <>
                  <span className="text-rose-500 text-4xl sm:text-5xl font-black mb-3 animate-pulse">⚠️ ERROR_POD_CRASHED</span>
                  <div className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-4">DEPLOYMENT: default/skills-replicaset-7f8a</div>
                  <p className="max-w-md text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                    A severe network disturbance simulation has terminated the pod group container. Health probes returned status <code className="text-rose-400">503 Service Unavailable</code>.
                  </p>
                  <div className="bg-black/60 border border-rose-500/20 p-3 rounded text-[9px] sm:text-[10px] text-zinc-500 max-w-sm w-full text-left space-y-1">
                    <div>[ERROR] Connection reset by peer: port 8080</div>
                    <div>[ERROR] Process terminated with SIGKILL (Exit Code 137 - OOM)</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
                  <span className="text-amber-500 font-black text-lg uppercase tracking-wider mb-2">ReplicaSet Recovering Container...</span>
                  <p className="max-w-md text-xs text-zinc-400 leading-relaxed mb-4">
                    Rescheduling pods onto node pool. Downloading image layers and validating liveness checks.
                  </p>
                  <div className="bg-black/60 border border-amber-500/20 p-3 rounded text-[9px] sm:text-[10px] text-zinc-500 max-w-sm w-full text-left space-y-1">
                    <div>[INFO] Rescheduling deployment replica... OK</div>
                    <div>[INFO] Pulling container layers... OK</div>
                    <div>[INFO] Initializing HTTP health check probes...</div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

            {/* Left Column: Interactive SVG Network Map */}
            <div className="lg:col-span-7 relative w-full aspect-[2/1] min-h-[250px] sm:min-h-[400px] rounded-2xl bg-[#09090b]/90 border border-white/5 overflow-hidden shadow-2xl flex items-center justify-center">

              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

              <div className="absolute top-6 left-6 text-[10px] font-mono tracking-widest text-zinc-500 uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                ACTIVE MONITOR // TELEMETRY LINKED
              </div>

              {/* SVG Connector Lines */}
              <svg viewBox="0 0 800 400" className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <filter id="svg-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Path Connections */}
                {/* 1. CI/CD -> Gateway */}
                <path d="M 120 200 Q 260 100 400 100" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* 2. CI/CD -> Compute */}
                <path d="M 120 200 Q 260 300 400 300" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* 3. Gateway -> Compute */}
                <path d="M 400 100 L 400 300" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* 4. Compute -> Database */}
                <path d="M 400 300 Q 540 300 680 200" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* 5. Gateway -> Database */}
                <path d="M 400 100 Q 540 100 680 200" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Animated Data Packets (constantly flow along the paths) */}
                <circle r="3.5" fill="#a855f7" filter="url(#svg-glow)">
                  <animateMotion dur="4s" repeatCount="indefinite" path="M 120 200 Q 260 100 400 100" />
                </circle>
                <circle r="3.5" fill="#06b6d4" filter="url(#svg-glow)">
                  <animateMotion dur="3.5s" repeatCount="indefinite" path="M 120 200 Q 260 300 400 300" />
                </circle>
                <circle r="3.5" fill="#06b6d4" filter="url(#svg-glow)">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M 400 100 L 400 300" />
                </circle>
                <circle r="3.5" fill="#10b981" filter="url(#svg-glow)">
                  <animateMotion dur="4.2s" repeatCount="indefinite" path="M 400 300 Q 540 300 680 200" />
                </circle>
                <circle r="3.5" fill="#10b981" filter="url(#svg-glow)">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M 400 100 Q 540 100 680 200" />
                </circle>
              </svg>

              {/* Interactive Node Buttons Overlay */}
              <div className="absolute inset-0 w-full h-full">

                {/* Node 1: CI/CD Pipeline */}
                {(() => {
                  const stage = pipelineStages.find(s => s.id === "cicd");
                  const isSelected = selectedSkill.id === stage?.id;
                  return stage ? (
                    <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 sm:gap-2 animate-pulse-slow" style={{ left: "15%", top: "50%" }}>
                      <button
                        onClick={() => setSelectedSkill(stage)}
                        className={`w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center relative transition-all duration-300 border bg-zinc-950/90 ${isSelected ? `${stage.colorTheme.border} ${stage.colorTheme.text} ${stage.colorTheme.glow}` : 'border-white/5 text-zinc-500 hover:border-white/20 hover:text-zinc-300'
                          }`}
                      >
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{ scale: [0.8, 1.4, 1.8], opacity: [0.8, 0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                            className="absolute inset-0 rounded-xl sm:rounded-2xl border border-current"
                          />
                        )}
                        <Activity className="w-4 h-4 sm:w-6 sm:h-6" />
                      </button>
                      <span className={`text-[7px] sm:text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 ${isSelected ? stage.colorTheme.text : 'text-zinc-500'}`}>CLOUD &amp; PLATFORMS</span>
                    </div>
                  ) : null;
                })()}

                {/* Node 2: Gateway */}
                {(() => {
                  const stage = pipelineStages.find(s => s.id === "gateway");
                  const isSelected = selectedSkill.id === stage?.id;
                  return stage ? (
                    <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 sm:gap-2" style={{ left: "50%", top: "25%" }}>
                      <button
                        onClick={() => setSelectedSkill(stage)}
                        className={`w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center relative transition-all duration-300 border bg-zinc-950/90 ${isSelected ? `${stage.colorTheme.border} ${stage.colorTheme.text} ${stage.colorTheme.glow}` : 'border-white/5 text-zinc-500 hover:border-white/20 hover:text-zinc-300'
                          }`}
                      >
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{ scale: [0.8, 1.4, 1.8], opacity: [0.8, 0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                            className="absolute inset-0 rounded-xl sm:rounded-2xl border border-current"
                          />
                        )}
                        <Globe className="w-4 h-4 sm:w-6 sm:h-6" />
                      </button>
                      <span className={`text-[7px] sm:text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 ${isSelected ? stage.colorTheme.text : 'text-zinc-500'}`}>CONTAINERS &amp; CI/CD</span>
                    </div>
                  ) : null;
                })()}

                {/* Node 3: Compute */}
                {(() => {
                  const stage = pipelineStages.find(s => s.id === "compute");
                  const isSelected = selectedSkill.id === stage?.id;
                  return stage ? (
                    <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 sm:gap-2" style={{ left: "50%", top: "75%" }}>
                      <button
                        onClick={() => setSelectedSkill(stage)}
                        className={`w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center relative transition-all duration-300 border bg-zinc-950/90 ${isSelected ? `${stage.colorTheme.border} ${stage.colorTheme.text} ${stage.colorTheme.glow}` : 'border-white/5 text-zinc-500 hover:border-white/20 hover:text-zinc-300'
                          }`}
                      >
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{ scale: [0.8, 1.4, 1.8], opacity: [0.8, 0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                            className="absolute inset-0 rounded-xl sm:rounded-2xl border border-current"
                          />
                        )}
                        <Cpu className="w-4 h-4 sm:w-6 sm:h-6" />
                      </button>
                      <span className={`text-[7px] sm:text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 ${isSelected ? stage.colorTheme.text : 'text-zinc-500'}`}>LANGUAGES &amp; FRAMEWORKS</span>
                    </div>
                  ) : null;
                })()}

                {/* Node 4: Database Store */}
                {(() => {
                  const stage = pipelineStages.find(s => s.id === "database");
                  const isSelected = selectedSkill.id === stage?.id;
                  return stage ? (
                    <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 sm:gap-2" style={{ left: "85%", top: "50%" }}>
                      <button
                        onClick={() => setSelectedSkill(stage)}
                        className={`w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center relative transition-all duration-300 border bg-zinc-950/90 ${isSelected ? `${stage.colorTheme.border} ${stage.colorTheme.text} ${stage.colorTheme.glow}` : 'border-white/5 text-zinc-500 hover:border-white/20 hover:text-zinc-300'
                          }`}
                      >
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{ scale: [0.8, 1.4, 1.8], opacity: [0.8, 0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                            className="absolute inset-0 rounded-xl sm:rounded-2xl border border-current"
                          />
                        )}
                        <Database className="w-4 h-4 sm:w-6 sm:h-6" />
                      </button>
                      <span className={`text-[7px] sm:text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 ${isSelected ? stage.colorTheme.text : 'text-zinc-500'}`}>DATA &amp; LEARNING</span>
                    </div>
                  ) : null;
                })()}

              </div>

            </div>

            {/* Right Column: Node Inspector & Provisioning logs */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#09090b]/90 border border-white/5 text-left flex flex-col justify-between shadow-2xl">

              <div className="flex flex-col h-full justify-between gap-4">

                {/* Tab Header Selector */}
                <div className="flex border-b border-white/5 text-xs font-mono select-none">
                  <button
                    onClick={() => setK8sTab('logs')}
                    className={`pb-2 px-4 border-b-2 font-bold transition-all ${k8sTab === 'logs' ? `border-b-2 border-current ${selectedSkill.colorTheme.text}` : 'border-transparent text-zinc-500 hover:text-zinc-300'
                      }`}
                  >
                    Skill Group
                  </button>
                  <button
                    onClick={() => setK8sTab('yaml')}
                    className={`pb-2 px-4 border-b-2 font-bold transition-all ${k8sTab === 'yaml' ? `border-b-2 border-current ${selectedSkill.colorTheme.text}` : 'border-transparent text-zinc-500 hover:text-zinc-300'
                      }`}
                  >
                    Tool List
                  </button>
                </div>

                {/* Main Console Box */}
                <div className="flex-grow flex flex-col justify-start">
                  {k8sTab === 'logs' ? (
                    <div className="bg-zinc-950 p-5 rounded-xl border border-white/5 font-mono text-[10px] md:text-xs text-zinc-400 min-h-[250px] max-h-[300px] overflow-y-auto relative flex-grow flex flex-col justify-start gap-1">
                      {printedLogs.map((line, idx) => (
                        <motion.div
                          key={`${selectedSkill.id}-log-${idx}`}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                          className={line.startsWith('$') ? 'text-zinc-500 font-bold' : line.startsWith('[OK]') ? 'text-emerald-400 font-bold' : 'text-zinc-300'}
                        >
                          {line}
                        </motion.div>
                      ))}
                      {printedLogs.length < selectedSkill.logs.length && (
                        <div className="text-[10px] md:text-xs text-zinc-600 animate-pulse">Provisioning resources...</div>
                      )}
                      <div className="absolute bottom-2 right-2 text-[8px] text-zinc-600 uppercase font-mono tracking-widest select-none">
                        SKILL GROUP
                      </div>
                    </div>
                  ) : (
                    <div className="bg-zinc-950 p-5 rounded-xl border border-white/5 font-mono text-[10px] md:text-xs text-zinc-400 min-h-[250px] max-h-[300px] overflow-y-auto relative flex-grow flex flex-col justify-start whitespace-pre-wrap select-all">
                      {selectedSkill.yaml.split('\n').map((line, idx) => {
                        if (line.trim().startsWith('- name:') || line.trim().startsWith('- containerPort:') || line.trim().startsWith('- value:') || line.trim().startsWith('metadata:') || line.trim().startsWith('spec:') || line.trim().startsWith('containers:')) {
                          return <div key={idx} className="text-cyan-400">{line}</div>;
                        }
                        if (line.includes(':')) {
                          const colonIdx = line.indexOf(':');
                          const key = line.substring(0, colonIdx);
                          const val = line.substring(colonIdx);
                          return (
                            <div key={idx} className="leading-relaxed">
                              <span className="text-blue-400">{key}</span>
                              <span className="text-emerald-400">{val}</span>
                            </div>
                          );
                        }
                        return <div key={idx} className="leading-relaxed">{line}</div>;
                      })}
                      <div className="absolute bottom-2 right-2 text-[8px] text-zinc-600 uppercase font-mono tracking-widest select-none">
                        yaml config
                      </div>
                    </div>
                  )}
                </div>

                {/* Info Text & Skills Grid */}
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] md:text-xs font-mono tracking-wider text-zinc-500 uppercase font-bold mb-1">Functional Description</div>
                    <p className={`text-xs md:text-sm leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>{selectedSkill.use}</p>
                  </div>

                  <div>
                    <div className="text-[10px] md:text-xs font-mono tracking-wider text-zinc-500 uppercase font-bold mb-2">Integrated Core Skills</div>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedSkill.skills.map((skill, idx) => (
                        <div key={idx} className="p-2.5 rounded bg-zinc-950 border border-white/5 flex items-center justify-between text-[10px] sm:text-xs md:text-sm font-mono">
                          <span className="text-zinc-400">{skill.name}</span>
                          <span className={selectedSkill.colorTheme.text}>INCLUDED</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          )}
        </div>
      </section>

{/* Selected Works Section (DevOps Deployments Registry) */}
      <section id="works" className={`w-full py-16 sm:py-24 min-h-fit sm:min-h-screen flex flex-col justify-center scroll-mt-28 relative ${envMode === 'dev' ? 'border border-dashed border-indigo-500/20' : ''}`}>
        {envMode === 'dev' && (
          <div className="absolute top-2 left-6 z-30 font-mono text-[8px] bg-indigo-950/90 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded uppercase tracking-widest pointer-events-none select-none">
            &lt;DeploymentsRegistry /&gt;
          </div>
        )}
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">

          <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-16 text-left">
            <div className="flex items-center gap-3">
              <div className="inline-block text-xs md:text-sm font-bold font-mono tracking-widest text-indigo-400 uppercase">
                03 // DEPLOYMENTS REGISTRY
              </div>
              {envMode === 'dev' && (
                <button
                  onClick={() => {
                    setShowProjectsRaw(!showProjectsRaw);
                    addDebugLog(`UI_INTERACTION // Toggled Deployments Registry RAW PAYLOAD: ${!showProjectsRaw}`);
                  }}
                  className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold uppercase hover:bg-amber-500/20 transition-all cursor-pointer"
                >
                  {showProjectsRaw ? '[Hide Payload]' : '[Show Payload]'}
                </button>
              )}
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-6xl font-black font-display ${theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}>Microservice Catalog.</h2>
            <p className={`max-w-2xl text-sm md:text-base ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
              Selected projects across cloud deployments, containers, CI/CD, and application development.
            </p>
          </div>

          <AnimatePresence>
            {showProjectsRaw && envMode === 'dev' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden font-mono text-[9px] md:text-[10px]"
              >
                <pre className="p-4 rounded-xl border border-amber-500/20 bg-black/95 text-amber-400/90 overflow-x-auto max-h-72 select-text scrollbar-thin scrollbar-thumb-amber-500/20">
                  {JSON.stringify(projectsList, null, 2)}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>

          {chaosTarget === 'works' ? (
            <div className={`w-full min-h-[400px] border rounded-2xl flex flex-col items-center justify-center p-8 text-center font-mono select-none transition-all duration-300 ${
              chaosState === 'crashed' ? 'border-rose-500/40 bg-rose-950/10 text-rose-400' : 'border-amber-500/40 bg-amber-950/10 text-amber-400'
            }`}>
              {chaosState === 'crashed' ? (
                <>
                  <span className="text-rose-500 text-4xl sm:text-5xl font-black mb-3 animate-pulse">⚠️ ERROR_POD_CRASHED</span>
                  <div className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-4">DEPLOYMENT: default/works-registry-8c2b</div>
                  <p className="max-w-md text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                    A simulate-chaos pipeline event has killed the service deployment group. Virtual container endpoints are currently unreachable.
                  </p>
                  <div className="bg-black/60 border border-rose-500/20 p-3 rounded text-[9px] sm:text-[10px] text-zinc-500 max-w-sm w-full text-left space-y-1">
                    <div>[ERROR] Microservice target host down: works-registry-svc</div>
                    <div>[ERROR] Process exit code: 1 (SIGKILL)</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
                  <span className="text-amber-500 font-black text-lg uppercase tracking-wider mb-2">ReplicaSet Recovering Container...</span>
                  <p className="max-w-md text-xs text-zinc-400 leading-relaxed mb-4">
                    Rescheduling pods onto node pool. Downloading image layers and validating liveness checks.
                  </p>
                  <div className="bg-black/60 border border-amber-500/20 p-3 rounded text-[9px] sm:text-[10px] text-zinc-500 max-w-sm w-full text-left space-y-1">
                    <div>[INFO] Rescheduling deployment replica... OK</div>
                    <div>[INFO] Pulling container layers... OK</div>
                    <div>[INFO] Initializing HTTP health check probes...</div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projectsList.map((project, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                onMouseEnter={() => setHoveredProjectIdx(idx)}
                onMouseLeave={() => setHoveredProjectIdx(null)}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-500 shadow-2xl relative overflow-hidden min-h-[460px] ${hoveredProjectIdx !== null && hoveredProjectIdx !== idx ? 'opacity-40 scale-[0.98] blur-[0.5px]' : 'opacity-100'
                  } ${theme === 'dark' ? 'bg-[#09090b]/90 border-white/5 hover:border-indigo-500/25' : 'bg-white border-zinc-200 hover:border-indigo-500/25'
                  }`}
              >

                {/* Visual Top Highlight bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${idx === 0 ? 'from-cyan-500 to-blue-500' :
                    idx === 1 ? 'from-indigo-500 to-purple-500' :
                      idx === 2 ? 'from-emerald-500 to-teal-500' :
                        'from-purple-500 to-pink-500'
                  }`} />

                <div className="space-y-4 text-left">
                  <div className="space-y-1 border-b border-white/5 pb-3">
                    <div className="text-[10px] md:text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                      {project.category}
                    </div>
                    <h3 className={`text-xl md:text-2xl font-bold font-mono tracking-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                      {project.title}
                    </h3>
                  </div>

                  {project.endpoint && (
                    <a
                      href={project.endpoint}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs md:text-sm font-mono text-indigo-300 hover:text-white underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                    >
                      Live demo <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <p className={`text-xs md:text-sm leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {project.description}
                  </p>

                </div>

                {/* Footer layers & CTA */}
                <div className="space-y-4 pt-4 mt-4 border-t border-white/5 text-left">

                  {/* Container Layer tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`text-[9px] md:text-[11px] font-mono px-2 py-0.5 rounded border ${theme === 'dark' ? 'bg-zinc-950 border-white/5 text-zinc-500' : 'bg-zinc-100 border-zinc-200 text-zinc-600'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className={`flex items-center justify-between w-full p-2.5 rounded-lg text-[10px] md:text-xs font-mono border transition-all duration-300 ${theme === 'dark'
                        ? 'bg-zinc-950 hover:bg-zinc-900 border-white/5 hover:border-indigo-500/30 text-zinc-400 hover:text-white'
                        : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-600 hover:text-zinc-900'
                      }`}
                  >
                    <span className="truncate flex items-center gap-1.5">
                      <span className="text-indigo-400">$</span> GitHub repository
                    </span>
                    <GithubIcon className="w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0" />
                  </a>

                </div>

              </motion.div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* DevOps Lifecycle Section */}
      <section id="metrics" className="w-full py-24 min-h-screen flex flex-col justify-center scroll-mt-28">
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">

          <div className="space-y-4 mb-16 text-center">
            <div className="inline-block text-xs font-bold font-mono tracking-widest text-indigo-400 uppercase">
              04 // ENGINEERING LIFECYCLE
            </div>
            <h2 className={`text-3xl sm:text-5xl font-black font-display ${theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}>DevOps Lifecycle.</h2>
            <p className={`max-w-2xl mx-auto text-sm ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
              A view of the tools and checks used across my containerized applications and cloud deployments.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">

            {/* Left: Step Indicators */}
            <div className="lg:col-span-4 flex flex-col gap-4 justify-between">
              {[
                { step: 1, label: "01 // INTEGRATION", title: "CI and Security Checks" },
                { step: 2, label: "02 // CONTAINERIZE", title: "Docker Build" },
                { step: 3, label: "03 // CLOUD PLATFORMS", title: "Cloud Deployment" },
                { step: 4, label: "04 // DELIVERY", title: "Deploy and Verify" }
              ].map((stage) => {
                const isActive = selectedDevOpsStage === stage.step;
                return (
                  <button
                    key={stage.step}
                    onClick={() => setSelectedDevOpsStage(stage.step)}
                    className={`p-5 rounded-xl border text-left transition-all duration-300 relative overflow-hidden select-none outline-none ${isActive
                        ? 'bg-indigo-600/10 border-indigo-500/50 shadow-md shadow-indigo-600/5'
                        : theme === 'dark'
                          ? 'bg-zinc-900/40 border-white/5 hover:bg-zinc-900/60 hover:border-white/10'
                          : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100 hover:border-zinc-300'
                      }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
                    )}
                    <div className={`text-[9px] font-mono font-bold ${isActive ? 'text-indigo-400' : 'text-zinc-500'}`}>
                      {stage.label}
                    </div>
                    <div className={`text-base font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                      {stage.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Stage Console & Details */}
            <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-white/5 bg-[#09090b]/90 p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left min-h-[400px]">

              {/* Decorative terminal dot highlights */}
              <div className="absolute top-4 right-6 flex gap-1.5 select-none opacity-50">
                <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
              </div>

              {/* Stage description & detail metrics */}
              <div className="space-y-4">

                {/* Active Stage Label */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">
                    STAGE 0{selectedDevOpsStage} ACTIVE
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* Info block */}
                <div className="space-y-2">
                  <h3 className={`text-xl sm:text-2xl font-bold font-mono ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                    {selectedDevOpsStage === 1 && "Continuous Integration"}
                    {selectedDevOpsStage === 2 && "Docker Containerization"}
                    {selectedDevOpsStage === 3 && "Cloud Platforms"}
                    {selectedDevOpsStage === 4 && "Deployment and Checks"}
                  </h3>
                  <p className={`text-xs leading-relaxed max-w-xl ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {selectedDevOpsStage === 1 && "GitHub Actions workflows run project checks such as flake8, pytest, and Trivy vulnerability scanning."}
                    {selectedDevOpsStage === 2 && "Multi-stage Docker builds package applications; the portfolio uses Node for its build stage and Nginx for its runtime."}
                    {selectedDevOpsStage === 3 && "Cloud platforms in my toolkit include Google Cloud Platform services, Firebase, Vercel, and Render."}
                    {selectedDevOpsStage === 4 && "Project deployments use Vercel or Render. Health checks, Redis caching, and Locust load tests are included in Vyamir."}
                  </p>
                </div>

                {/* Core Tooling Badge Row */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">INTEGRATED TOOLCHAIN</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedDevOpsStage === 1 ? ["GitHub Actions", "Git", "flake8", "pytest", "Trivy"] :
                      selectedDevOpsStage === 2 ? ["Docker", "Docker Compose", "Nginx"] :
                        selectedDevOpsStage === 3 ? ["Google Cloud Platform", "Compute Engine", "Cloud Run", "Cloud Functions"] :
                          ["Vercel", "Render", "Health Checks", "Redis", "Locust"]
                    ).map((tool, idx) => (
                      <span key={idx} className="text-[9px] font-mono bg-zinc-950 border border-white/5 text-zinc-400 px-2.5 py-1 rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Mock Terminal Shell Console */}
              <div className="mt-8 pt-4 border-t border-white/5 space-y-3 font-mono text-[11px] leading-relaxed">

                {/* Mock Command line */}
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <span className="text-indigo-400">$</span>
                  <span>
                    {selectedDevOpsStage === 1 && "git push origin main"}
                    {selectedDevOpsStage === 2 && "docker build ."}
                    {selectedDevOpsStage === 3 && "gcloud run deploy"}
                    {selectedDevOpsStage === 4 && "deploy to Vercel or Render"}
                  </span>
                </div>

                {/* Simulated console lines */}
                <div className="bg-black/60 p-4 rounded-lg border border-white/5 space-y-1.5 select-all text-left">
                  {selectedDevOpsStage === 1 && (
                    <>
                      <div className="text-zinc-500">✓ trigger: github-actions workflow initiated</div>
                      <div className="text-zinc-500">✓ project checks: flake8 and pytest</div>
                      <div className="text-zinc-500">✓ Sentinel pipeline: Trivy vulnerability scanning</div>
                      <div className="text-emerald-300 font-bold">✓ GitHub Actions CI</div>
                    </>
                  )}
                  {selectedDevOpsStage === 2 && (
                    <>
                      <div className="text-zinc-500">✓ Docker multi-stage build</div>
                      <div className="text-zinc-500">✓ Docker Compose is part of the toolset</div>
                      <div className="text-emerald-300 font-bold">✓ Nginx runtime for this portfolio</div>
                    </>
                  )}
                  {selectedDevOpsStage === 3 && (
                    <>
                      <div className="text-zinc-500">✓ Google Cloud Platform</div>
                      <div className="text-zinc-500">✓ Compute Engine, Cloud Run, Cloud Functions</div>
                      <div className="text-emerald-300 font-bold">✓ Cloud platforms and services</div>
                    </>
                  )}
                  {selectedDevOpsStage === 4 && (
                    <>
                      <div className="text-zinc-500">✓ Vercel and Render deployments</div>
                      <div className="text-zinc-500">✓ Health checks and Redis caching in Vyamir</div>
                      <div className="text-emerald-300 font-bold">✓ Locust load tests in Vyamir</div>
                    </>
                  )}
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Horizontal Deployment Tracker Timeline Section */}
      <section id="timeline" className={`w-full py-16 sm:py-24 min-h-fit sm:min-h-screen flex flex-col justify-center scroll-mt-28 relative ${envMode === 'dev' ? 'border border-dashed border-indigo-500/20' : ''}`}>
        {envMode === 'dev' && (
          <div className="absolute top-2 left-6 z-30 font-mono text-[8px] bg-indigo-950/90 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded uppercase tracking-widest pointer-events-none select-none">
            &lt;DeploymentTrackerTimeline /&gt;
          </div>
        )}
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">
          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-12 text-left">
            <div className="flex items-center gap-3">
              <div className="inline-block text-xs md:text-sm font-bold font-mono tracking-widest text-indigo-400 uppercase">
                05 // EXPERIENCE
              </div>
              {envMode === 'dev' && (
                <button
                  onClick={() => {
                    setShowTimelineRaw(!showTimelineRaw);
                    addDebugLog(`UI_INTERACTION // Toggled Career Timeline RAW PAYLOAD: ${!showTimelineRaw}`);
                  }}
                  className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold uppercase hover:bg-amber-500/20 transition-all cursor-pointer"
                >
                  {showTimelineRaw ? '[Hide Payload]' : '[Show Payload]'}
                </button>
              )}
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-6xl font-black font-display ${theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}>Experience Tracker.</h2>
            <p className={`max-w-2xl text-base md:text-lg ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
              Professional, community, and program experience, shown newest first.
            </p>
          </div>

          <AnimatePresence>
            {showTimelineRaw && envMode === 'dev' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden font-mono text-[9px] md:text-[10px]"
              >
                <pre className="p-4 rounded-xl border border-amber-500/20 bg-black/95 text-amber-400/90 overflow-x-auto max-h-72 select-text scrollbar-thin scrollbar-thumb-amber-500/20">
                  {JSON.stringify(timelineChapters, null, 2)}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Horizontal progress bar container with horizontal scroll for mobile */}
          <div className="w-full overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            <div className="min-w-[900px] relative py-8 px-6">
              {/* Progress track background */}
              <div className="absolute left-[36px] right-[36px] h-0.5 bg-zinc-800 top-1/2 -translate-y-1/2" />

              {/* Progress track active fill */}
              <div
                className="absolute h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 top-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
                style={{
                  left: "36px",
                  right: `calc(${100 - (selectedChapter / (timelineChapters.length - 1)) * 100}% + 36px)`
                }}
              />

              {/* Step buttons */}
              <div className="flex justify-between items-center relative z-10">
                {timelineChapters.map((item, idx) => {
                  const isSelected = selectedChapter === idx;
                  const isCompleted = idx < selectedChapter;

                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedChapter(idx)}
                      className="flex flex-col items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 w-20 text-center"
                    >
                      {/* Chapter identifier tag */}
                      <span className={`text-[8px] md:text-[10px] font-mono font-bold tracking-wider mb-2.5 uppercase transition-colors duration-200 ${isSelected ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-400'}`}>
                        {item.chapter.split(' ').pop()}
                      </span>

                      {/* Connection node circle */}
                      <div className="h-6 w-6 flex items-center justify-center relative">
                        {isSelected ? (
                          <div className="w-5 h-5 rounded-full bg-zinc-950 border-2 border-indigo-400 flex items-center justify-center relative shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            <span className="absolute -inset-1 rounded-full border border-indigo-500/30 animate-ping" />
                          </div>
                        ) : isCompleted ? (
                          <div className="w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center text-[8px] text-white font-mono font-bold">
                            ✓
                          </div>
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-zinc-700 group-hover:border-zinc-500 transition-colors duration-200" />
                        )}
                      </div>

                      {/* Period year tag */}
                      <span className={`text-[9px] md:text-[11px] font-mono mt-2.5 ${isSelected ? 'text-zinc-200 font-semibold' : 'text-zinc-500 group-hover:text-zinc-400'}`}>
                        {item.period.split(' ').filter((part) => /^\d{4}$/.test(part)).pop()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detailed information card */}
          <div className="max-w-4xl mx-auto mt-6">
            <div className={`p-6 sm:p-8 rounded-2xl border text-left space-y-6 shadow-xl relative transition-all duration-500 ${theme === 'dark'
              ? 'bg-[#0f0f12] border-indigo-500/20 shadow-[0_0_50px_rgba(99,102,241,0.03)]'
              : 'bg-white border-zinc-200 shadow-[0_0_50px_rgba(0,0,0,0.02)]'
              }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="font-mono text-xs md:text-sm text-zinc-400">PROFILE // EXPERIENCE</span>
                </div>
                <div className="font-mono text-xs md:text-sm text-zinc-500">
                  STAGE: <span className="text-indigo-400 font-bold">{timelineChapters[selectedChapter].chapter}</span> // {timelineChapters[selectedChapter].period}
                </div>
              </div>

              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-8 space-y-3">
                  <h3 className={`text-2xl md:text-3xl font-black font-display tracking-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                    {timelineChapters[selectedChapter].title}
                  </h3>
                  <p className="text-sm md:text-base text-indigo-400 font-mono font-medium">
                    {timelineChapters[selectedChapter].role} @ {timelineChapters[selectedChapter].institution}
                  </p>
                  <p className={`text-sm md:text-base leading-relaxed ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {timelineChapters[selectedChapter].description}
                  </p>
                </div>

                <div className="md:col-span-4 bg-zinc-950/40 border border-white/5 rounded-xl p-4 space-y-2.5 font-mono text-[11px] md:text-xs text-zinc-400">
                  <div>
                    <span className="text-zinc-500">ENVIRONMENT:</span>{" "}
                    <span className="text-zinc-300">{timelineChapters[selectedChapter].institution}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">ROLE_TARGET:</span>{" "}
                    <span className="text-zinc-300 font-bold">{timelineChapters[selectedChapter].role}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">PERIOD:</span>{" "}
                    <span className="text-zinc-300">{timelineChapters[selectedChapter].period}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800">
                {timelineChapters[selectedChapter].skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className={`text-[9px] md:text-xs font-mono font-medium px-2 py-0.5 rounded-full border ${theme === 'dark' ? 'bg-zinc-900 border-white/5 text-zinc-400' : 'bg-zinc-100 border-zinc-200 text-zinc-600'
                      }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Contributions Section */}
      <section id="telemetry" className="w-full py-16 sm:py-24 text-center scroll-mt-28">
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">
          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-12">
            <div className="inline-block text-xs md:text-sm font-bold font-mono tracking-widest text-indigo-400 uppercase">
              06 // TELEMETRY
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-6xl font-black font-display ${theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}>GitHub Contributions.</h2>
            <p className={`max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
              View contribution activity from my GitHub profile by year.
            </p>
          </div>

          {/* Calendar Grid Card */}
          <div className={`p-6 sm:p-8 rounded-2xl border shadow-xl relative overflow-hidden text-left mb-4 sm:mb-8 ${theme === 'dark' ? 'bg-[#0f0f12] border-white/5' : 'bg-white border-zinc-200'
            }`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse"></span>
                <h3 className="font-bold text-sm md:text-base">Contributions Graph</h3>
              </div>

              {/* Year Select Tabs & Username */}
              <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm font-mono">
                <div className="flex bg-zinc-950/60 p-0.5 rounded-lg border border-white/5 text-[10px] md:text-xs font-mono">
                  {[2026, 2025, 2024].map((yr) => (
                    <button
                      key={yr}
                      onClick={() => setGithubYear(yr)}
                      className={`px-2.5 py-1 rounded-md transition-all ${githubYear === yr
                          ? 'bg-indigo-600 text-white font-bold shadow'
                          : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
                <a href="https://github.com/medhinibr" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">@medhinibr</a>
              </div>
            </div>

            {/* Real GitHub Calendar */}
            <div className="overflow-x-auto py-2">
              <div className="min-w-[1100px] flex justify-center text-zinc-300">
                <GitHubCalendar
                  username="medhinibr"
                  year={githubYear}
                  colorScheme={theme === 'dark' ? 'dark' : 'light'}
                  theme={{
                    light: ['#ebedf0', '#c7d2fe', '#818cf8', '#4f46e5', '#312e81'],
                    dark: ['#161b22', '#221545', '#4f39a3', '#7d58f3', '#b199ff']
                  }}
                  fontSize={12}
                  blockSize={16}
                  blockMargin={4}
                  showWeekdayLabels
                  tooltips={{
                    activity: {
                      text: (activity) => `${activity.count} contributions on ${activity.date}`,
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* AI Insights and Line Graph */}
          <div className="grid md:grid-cols-12 gap-6 items-stretch">
            {/* Insights Grid */}
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              {[
                { title: "Focus Area", val: "Cloud and DevOps", icon: <Cpu className="w-4 h-4 text-indigo-400" /> },
                { title: "Cloud Platform", val: "Google Cloud", icon: <Globe className="w-4 h-4 text-emerald-400" /> },
                { title: "Containers", val: "Docker", icon: <Activity className="w-4 h-4 text-violet-400" /> },
                { title: "Learning", val: "Kubernetes", icon: <TrendingUp className="w-4 h-4 text-amber-400" /> }
              ].map((insight, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between shadow ${theme === 'dark' ? 'bg-[#0f0f12] border-white/5' : 'bg-white border-zinc-200'
                    }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] md:text-xs font-mono font-bold text-zinc-500">{insight.title}</span>
                    {insight.icon}
                  </div>
                  <span className={`text-sm md:text-base font-bold mt-4 ${theme === 'dark' ? 'text-white' : 'text-zinc-950'
                    }`}>
                    {insight.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Activity Line Graph */}
            <div className={`md:col-span-7 p-6 rounded-2xl border text-left shadow-xl flex flex-col justify-between ${theme === 'dark' ? 'bg-[#0f0f12] border-white/5' : 'bg-white border-zinc-200'
              }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm md:text-base">Activity Graph</h3>
                  {contributionsLoading && (
                    <span className="text-[8px] md:text-[10px] font-mono bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded animate-pulse">SYNCING</span>
                  )}
                </div>
                <span className="text-[10px] md:text-xs font-mono text-zinc-500">Real-Time Velocity // {githubYear}</span>
              </div>

              {/* Custom SVG Line Chart */}
              <div className="h-32 w-full pt-4 relative">
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="5" x2="100" y2="5" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                  <line x1="0" y1="15" x2="100" y2="15" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                  <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

                  {/* Gradient Fill under path */}
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Real-time Area Path */}
                  <path
                    d={areaPath}
                    fill="url(#chartGlow)"
                    className="transition-all duration-500 ease-in-out"
                  />

                  {/* Real-time Line Path */}
                  <motion.path
                    key={githubYear}
                    d={linePath}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#a78bfa" />
                      <stop offset="50%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 pt-2 border-t border-white/5 mt-2">
                <span>JAN {githubYear}</span>
                <span>APR {githubYear}</span>
                <span>JUL {githubYear}</span>
                <span>OCT {githubYear}</span>
                <span>DEC {githubYear}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Contact Section */}
      <section id="contact" className="w-full py-16 sm:py-24 min-h-fit sm:min-h-screen flex flex-col justify-center scroll-mt-28">
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full">
          <div className="w-full relative min-h-[350px] flex flex-col justify-between text-left">

            <AnimatePresence mode="wait">
              {contactStep === 3 ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -30 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-center items-center text-center space-y-6 py-16 w-full"
                >
                  {/* Glowing Pulse Transmission Rings */}
                  <div className="relative flex items-center justify-center mb-4">
                    <span className="absolute w-24 h-24 rounded-full bg-emerald-500/10 animate-ping duration-1500" />
                    <span className="absolute w-16 h-16 rounded-full bg-emerald-500/20 animate-pulse duration-1000" />
                    <div className="relative p-5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className={`text-3xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-950'}`}>
                      Transmission Successful.
                    </h3>
                    <p className={`text-xs font-mono tracking-widest ${theme === 'dark' ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      STATUS // ROUTE_RESOLVED // 200 OK
                    </p>
                  </div>

                  <p className={`text-sm max-w-md leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    Your signals have been routed successfully. I will get back to you at <span className="text-indigo-400 font-bold font-mono">{contactForm.email}</span> shortly.
                  </p>

                  <button
                    onClick={resetContactForm}
                    className="group flex items-center gap-2 px-6 py-2.5 rounded-full border text-[10px] font-mono tracking-wider transition-all duration-300 bg-zinc-950/40 border-white/10 hover:border-emerald-500 text-zinc-400 hover:text-white hover:shadow-[0_0_15px_rgba(16,185,129,0.25)] mt-4"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    <span>TRANSMIT ANOTHER SIGNAL</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={contactStep}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 w-full flex-grow flex flex-col justify-center"
                >
                  <div>
                    <h3 className={`text-2xl md:text-3xl italic font-normal font-serif ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'
                      }`}>
                      {contactStep === 0 ? "Identify yourself." : contactStep === 1 ? "Where should I reply?" : "What are we building?"}
                    </h3>
                  </div>

                  <form onSubmit={handleNextStep} className="w-full">
                    {contactStep === 0 && (
                      <div className="relative w-full group">
                        <input
                          type="text"
                          name="name"
                          aria-label="Your name"
                          value={contactForm.name}
                          onChange={handleContactInput}
                          placeholder="Your name..."
                          className={`w-full py-4 text-2xl sm:text-6xl font-black bg-transparent border-b focus:outline-none transition-colors ${theme === 'dark'
                            ? 'border-white/10 text-white placeholder-zinc-800'
                            : 'border-zinc-200 text-zinc-900 placeholder-zinc-300'
                            }`}
                        />
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-center scale-x-0 transition-transform duration-500 ease-out pointer-events-none group-focus-within:scale-x-100 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                      </div>
                    )}

                    {contactStep === 1 && (
                      <div className="relative w-full group">
                        <input
                          type="email"
                          name="email"
                          aria-label="Your email address"
                          value={contactForm.email}
                          onChange={handleContactInput}
                          placeholder="Your email address..."
                          className={`w-full py-4 text-2xl sm:text-6xl font-black bg-transparent border-b focus:outline-none transition-colors ${theme === 'dark'
                            ? 'border-white/10 text-white placeholder-zinc-800'
                            : 'border-zinc-200 text-zinc-900 placeholder-zinc-300'
                            }`}
                          autoFocus={contactStep > 0}
                        />
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-center scale-x-0 transition-transform duration-500 ease-out pointer-events-none group-focus-within:scale-x-100 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                      </div>
                    )}

                    {contactStep === 2 && (
                      <div className="relative w-full group">
                        <textarea
                          name="message"
                          aria-label="Your message"
                          value={contactForm.message}
                          onChange={handleContactInput}
                          placeholder="Your message details..."
                          rows="2"
                          className={`w-full py-4 text-2xl sm:text-5xl font-black bg-transparent border-b focus:outline-none resize-none transition-colors ${theme === 'dark'
                            ? 'border-white/10 text-white placeholder-zinc-800'
                            : 'border-zinc-200 text-zinc-900 placeholder-zinc-300'
                            }`}
                          autoFocus={contactStep > 0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleNextStep();
                            }
                          }}
                        />
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-center scale-x-0 transition-transform duration-500 ease-out pointer-events-none group-focus-within:scale-x-100 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                      </div>
                    )}

                    {formError && (
                      <p className="text-xs text-rose-500 font-mono mt-2">{formError}</p>
                    )}
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form Actions Footer & Social */}
            {contactStep < 3 && (
              <div className="flex justify-between items-center pt-8 border-t border-white/5 mt-12">
                <span className="text-xs md:text-sm font-mono text-zinc-500">
                  PHASE 0{contactStep + 1} // 03
                </span>

                <button
                  onClick={handleNextStep}
                  disabled={isTransmitting}
                  className="inline-flex items-center gap-1.5 text-xs md:text-sm font-mono font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase"
                >
                  {isTransmitting ? (
                    <span>TRANSMITTING...</span>
                  ) : (
                    <>
                      <span>Press Enter</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer & Social Icons */}
      <footer className={`py-12 border-t w-full ${theme === 'dark' ? 'bg-[#0b0b0d] border-white/5' : 'bg-zinc-50 border-zinc-200'}`}>
        <div className="max-w-full mx-auto px-6 sm:px-16 w-full flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Status Indicators */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[10px] md:text-xs font-mono text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className={theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}>SYSTEM: ONLINE</span>
            </div>
            <span className="text-zinc-800">|</span>
            <span className={theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}>CLOUD AND DEVOPS ENGINEER</span>
          </div>

          {/* Direct Mail & Social Connections */}
          <div className="flex flex-col items-center gap-2">
            <a
              href="mailto:brmedhini@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm font-mono font-bold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-2 tracking-wider group"
            >
              <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:scale-110 transition-transform" />
              <span>DIRECT MAIL // brmedhini@gmail.com</span>
            </a>

            <div className="flex items-center gap-6 text-xs md:text-sm font-mono text-zinc-400 mt-1">
              <a
                href="https://github.com/medhinibr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-all flex items-center gap-1.5 uppercase hover:scale-105"
              >
                <GithubIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-800">•</span>
              <a
                href="https://www.linkedin.com/in/br-medhini/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-all flex items-center gap-1.5 uppercase hover:scale-105"
              >
                <LinkedinIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs md:text-sm font-mono text-zinc-400 mt-1">
              <a href="https://medium.com/@medhinibr" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400">Medium</a>
              <a href="https://www.hackerrank.com/profile/medhinibr" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400">HackerRank</a>
              <a href="https://linktr.ee/brmedhini" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 flex items-center gap-1">
                <LinktreeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                Linktree
              </a>
            </div>
          </div>

          {/* Copyleft & Frameworks */}
          <div className="text-center md:text-right text-[10px] md:text-xs font-mono text-zinc-500">
            <p>© {new Date().getFullYear()} // B R MEDHINI // ALL SIGNALS ROUTED</p>
            <p className="text-[9px] md:text-[11px] text-zinc-600 mt-1">Vite + React + Tailwind v4 + Framer Motion</p>
          </div>

        </div>
      </footer>

      {/* Environment Switcher & Debug logs */}
      <EnvironmentSwitcher 
        envMode={envMode} 
        setEnvMode={setEnvMode} 
        debugLogs={debugLogs} 
        addDebugLog={addDebugLog}
        chaosState={chaosState}
        triggerChaosMonkey={triggerChaosMonkey}
      />
    </div>
  );
}