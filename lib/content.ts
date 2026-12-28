export const siteConfig = {
  name: "Sarah Eatherly",
  role: "AI & Software Engineer",
  email: "sarah@saraheatherly.dev",
  url: "https://saraheatherly.dev",
  github: "https://github.com/SarahE-Dev",
  linkedin: "https://linkedin.com/in/saraheatherlydev",
  resumePath: "/Sarah-Eatherly-Resume.pdf",
  twitter: "@SarahEDev",
  location: "Tennessee",
  tagline:
    "I build websites, apps, and AI systems, and genuinely love turning bold ideas into live software.",
  heroSupport:
    "Voice AI, autonomous workflows, and full-stack products crafted from zero to launch.",
  metaDescription:
    "Sarah Eatherly is an AI and full-stack software engineer building websites, web applications, voice assistants, RAG systems, and workflow automation.",
}

export const heroSpecialties = [
  "I love AI. I love to make magic.",
  "Voice AI & Realtime Agents",
  "Smart Workflows & MCP Systems",
  "Websites & Full-Stack Apps",
]

export const currentlyExploring = [
  { label: "Voice AI", note: "Real-time conversational UX" },
  { label: "Agentic MCP", note: "Dynamic tool orchestration" },
  { label: "Workflow Magic", note: "Automating repetitive ops" },
  { label: "3D & Shaders", note: "Tactile, alive web craft" },
]

export const techMarqueeItems = [
  "OpenAI Realtime",
  "AWS Bedrock",
  "Claude API",
  "RAG Pipelines",
  "MCP Tool Discovery",
  "Next.js",
  "React 19",
  "TypeScript",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Three.js",
  "AWS Amplify",
  "App Runner",
  "ChromaDB",
  "XGBoost",
]

export type ProjectScreen = {
  src: string
  caption: string
  provenance?: string
}

export type ProjectCategory = "ai" | "apps" | "web"

export type PortfolioProject = {
  id: string
  code: string
  title: string
  client: string
  domain: string
  headline: string
  summary: string
  details?: string
  highlights?: string[]
  technologies: string[]
  category: ProjectCategory
  featured?: boolean
  screens: ProjectScreen[]
  liveUrl?: string
  githubUrl?: string
}

export const projects: PortfolioProject[] = [
  {
    id: "frankie",
    code: "01",
    title: "Frankie",
    client: "Fair Chance Futures",
    domain: "Voice AI",
    headline: "Real-time AI voice interview coaching and scoring.",
    summary:
      "Lead engineer. Behavioral voice interviews with live scoring, feedback, and longitudinal analytics on AWS.",
    details:
      "Built on OpenAI Realtime API, FastAPI, and React, deployed via AWS Amplify and App Runner with an independent beta rollout designed to avoid groupthink.",
    highlights: [
      "OpenAI Realtime voice interviews",
      "Automated response scoring & analytics",
      "AWS Amplify & App Runner deployment",
    ],
    technologies: ["OpenAI Realtime", "FastAPI", "React", "AWS"],
    category: "ai",
    featured: true,
    screens: [
      {
        src: "/projects/frankie.webp",
        caption: "Interview coaching dashboard, practice sessions, and feedback history.",
        provenance: "Actual application with demonstration data",
      },
    ],
  },
  {
    id: "fcf-application-portal",
    code: "02",
    title: "FCF Application Portal",
    client: "Fair Chance Futures",
    domain: "AI Assessment & Sync",
    headline: "Live coding, AI prompting tests, and Monday.com sync.",
    summary:
      "Built end to end: timed coding and prompting assessments graded by Claude against rubrics, synced straight to Monday.com.",
    details:
      "Claude returns structured scores, feedback, confidence, and review flags while admissions staff make final decisions.",
    highlights: [
      "Timed live coding & AI prompting runner",
      "Rubric-based Claude evaluation",
      "Automated Monday.com pipeline sync",
    ],
    technologies: ["Claude API", "Monday.com", "Next.js", "TypeScript"],
    category: "ai",
    featured: true,
    screens: [
      {
        src: "/projects/fcf-application-portal.webp",
        caption: "Applicant workflow from written application through technical assessment.",
        provenance: "Actual application with demonstration data",
      },
      {
        src: "/projects/fcf-assessment.png",
        caption: "Timed skills assessment runner with saved responses.",
        provenance: "Actual application with demonstration data",
      },
    ],
  },
  {
    id: "hrpr",
    code: "03",
    title: "HRPR",
    client: "Banyan Labs",
    domain: "Agentic AI",
    headline: "HRPR was an AI agent that could be an expert in anything.",
    summary:
      "Voice-first agent combining semantic retrieval, conversational memory, and dynamic MCP tool discovery.",
    highlights: [
      "AWS Bedrock, Titan Embeddings & ChromaDB RAG",
      "Dynamic MCP tool discovery",
      "Multi-turn voice interface",
    ],
    technologies: ["AWS Bedrock", "RAG", "MCP", "Python"],
    category: "ai",
    featured: true,
    screens: [
      {
        src: "/projects/hrpr-orb.webp",
        caption: "HRPR voice-first orb interface.",
        provenance: "Preserved from earlier portfolio",
      },
      {
        src: "/projects/hrpr-voice.png",
        caption: "Voice interaction screen for live agent queries.",
        provenance: "Preserved from earlier portfolio",
      },
    ],
  },
  {
    id: "trailers-website",
    code: "04",
    title: "We've Got Trailers",
    client: "We've Got Trailers",
    domain: "Business Website",
    headline: "Fast, conversion-focused company site for trailer sourcing.",
    summary:
      "Dedicated Home, About, and Contact pages with a direct trailer request flow, SEO metadata, and launch setup.",
    highlights: [
      "Responsive service & company pages",
      "Direct trailer sourcing request form",
      "SEO metadata & launch deployment",
    ],
    technologies: ["Next.js", "Responsive UI", "SEO", "Lead Form"],
    category: "web",
    featured: true,
    screens: [
      {
        src: "/projects/trailers-website.webp",
        caption: "We've Got Trailers public website.",
        provenance: "Company website capture",
      },
    ],
  },
  {
    id: "fcf-progress-log",
    code: "05",
    title: "FCF Progress Log",
    client: "Fair Chance Futures",
    domain: "Data Platform",
    headline: "Multi-cohort coursework, attendance, and support tracking.",
    summary:
      "Weekly academic signals, attendance, and staff support across cohorts.",
    technologies: ["Next.js", "FastAPI", "PostgreSQL"],
    category: "apps",
    screens: [
      {
        src: "/projects/fcf-progress.webp",
        caption: "Weekly progress and cohort support overview.",
        provenance: "Fictional roster and demonstration metrics",
      },
    ],
  },
  {
    id: "world-impact-dashboard",
    code: "06",
    title: "World Impact Dashboard",
    client: "World Impact",
    domain: "Operations",
    headline: "Admissions and enrollment pipeline in one shared view.",
    summary:
      "Tracks applicant status, enrollment milestones, and pipeline timing.",
    technologies: ["Next.js", "Reporting", "Admissions"],
    category: "apps",
    screens: [
      {
        src: "/projects/world-impact.webp",
        caption: "Admissions pipeline and enrollment totals.",
        provenance: "Synthetic applicants and demonstration totals",
      },
    ],
  },
  {
    id: "ai-lab-capstone",
    code: "07",
    title: "AI Lab Capstone Showcase",
    client: "Fair Chance Futures",
    domain: "Showcase Site",
    headline: "Fellow profiles, project discovery, and event registration.",
    summary:
      "Interactive cohort showcase with coast filters and event signup.",
    technologies: ["Next.js", "Filtering", "Events"],
    category: "web",
    screens: [
      {
        src: "/projects/ai-lab-capstone.webp",
        caption: "AI Lab 2026 showcase website.",
        provenance: "Fellow capstone projects credited to their teams",
      },
    ],
  },
  {
    id: "bloom-housing",
    code: "08",
    title: "Bloom Housing Risk ML",
    client: "Exygy Partnership",
    domain: "Machine Learning",
    headline: "XGBoost housing instability predictor and dashboard.",
    summary:
      "Predictive risk model paired with an interactive distribution dashboard.",
    technologies: ["Python", "XGBoost", "ML"],
    category: "ai",
    githubUrl: "https://github.com/SarahE-Dev/bloom-housing",
    screens: [
      {
        src: "/projects/bloom-housing.webp",
        caption: "Bloom Housing risk prediction dashboard.",
        provenance: "Preserved from earlier portfolio",
      },
    ],
  },
  {
    id: "trailers-ops",
    code: "09",
    title: "Trailers Ops Platform",
    client: "We've Got Trailers",
    domain: "Logistics App",
    headline: "Dispatch, QC, and driver tracking for desk and mobile.",
    summary:
      "Shared operations app for sourcing, dispatch trips, and live driver updates.",
    technologies: ["Full-Stack", "Dispatch", "Mobile Web"],
    category: "apps",
    screens: [
      {
        src: "/projects/trailers.webp",
        caption: "Desktop dispatch overview and active trips.",
        provenance: "Actual application with demonstration data",
      },
      {
        src: "/projects/trailers-mobile.png",
        caption: "Mobile field view for drivers and dispatch.",
        provenance: "Actual application with demonstration data",
      },
    ],
  },
  {
    id: "tumi-portals",
    code: "10",
    title: "TUMI Portals",
    client: "World Impact",
    domain: "Education Portals",
    headline: "Role-based portals for learners and mentors.",
    summary:
      "Courses, degree progress, rosters, and communication in Next.js + FastAPI.",
    technologies: ["Next.js", "FastAPI", "PostgreSQL"],
    category: "apps",
    screens: [
      {
        src: "/projects/tumi-student.webp",
        caption: "Student home with active courses and progress.",
        provenance: "Actual application with demonstration data",
      },
      {
        src: "/projects/tumi-mentor.png",
        caption: "Mentor home with teaching schedule and rosters.",
        provenance: "Actual application with demonstration data",
      },
    ],
  },
  {
    id: "just-rooms",
    code: "11",
    title: "Just Rooms",
    client: "Just Rooms LLC",
    domain: "Property Tech",
    headline: "Automated occupancy, rent charges, and operations.",
    summary:
      "Property management dashboard uniting collections and daily workflows.",
    technologies: ["Full-Stack", "Automation", "Dashboard"],
    category: "apps",
    screens: [
      {
        src: "/projects/just-rooms-clean.webp",
        caption: "Property operations and monthly collections.",
        provenance: "Demonstration screenshot",
      },
    ],
  },
  {
    id: "cosmic-portfolio",
    code: "12",
    title: "Cosmic Space v1",
    client: "Personal Lab",
    domain: "3D Web",
    headline: "Original 3D galaxy portfolio built with Three.js.",
    summary:
      "Interactive space-themed portfolio with planets and starfields.",
    technologies: ["Next.js", "Three.js", "Framer Motion"],
    category: "web",
    liveUrl: "https://saraheatherly.dev",
    githubUrl: "https://github.com/SarahE-Dev/space-landing",
    screens: [
      {
        src: "/portfolio.webp",
        caption: "Original 3D space portfolio.",
      },
    ],
  },
  {
    id: "neon-link",
    code: "13",
    title: "Neon Link",
    client: "Personal Lab",
    domain: "Cyberpunk UI",
    headline: "Futuristic cyberpunk chat interface in Next.js.",
    summary:
      "Sleek neon messaging UI exploring dark glass and responsive chat UX.",
    technologies: ["Next.js", "React", "TypeScript"],
    category: "web",
    liveUrl: "https://neonlink-chi.vercel.app",
    githubUrl: "https://github.com/SarahE-Dev/neonlink",
    screens: [
      {
        src: "/neonlink.webp",
        caption: "Neon Link cyberpunk chat UI.",
      },
    ],
  },
  {
    id: "bluezack",
    code: "14",
    title: "BlueZack",
    client: "Full-Stack Lab",
    domain: "Media App",
    headline: "MERN video platform with YouTube API playback.",
    summary:
      "Search, watch, and comment on videos powered by the YouTube API.",
    technologies: ["React", "Node.js", "MongoDB"],
    category: "apps",
    liveUrl: "https://bluezack.saraheatherly.dev",
    githubUrl: "https://github.com/SarahE-Dev/youtube-frontend",
    screens: [
      {
        src: "/bluezack.webp",
        caption: "BlueZack video discovery interface.",
      },
    ],
  },
  {
    id: "fyre-tunes",
    code: "15",
    title: "Fyre Tunes",
    client: "Full-Stack Lab",
    domain: "Music App",
    headline: "Spotify track search and custom playlist builder.",
    summary:
      "Discover tracks, view albums, and assemble custom Spotify playlists.",
    technologies: ["React", "Node.js", "Spotify API"],
    category: "apps",
    liveUrl: "https://fyretunes.saraheatherly.dev",
    githubUrl: "https://github.com/SarahE-Dev/midterm-react-front-end",
    screens: [
      {
        src: "/fyretunes.webp",
        caption: "Fyre Tunes playlist app.",
      },
    ],
  },
  {
    id: "article-elevator",
    code: "16",
    title: "Article Elevator",
    client: "Internship",
    domain: "Publishing",
    headline: "Clean workspace for writing and organizing articles.",
    summary:
      "Next.js editorial dashboard built with React and Eldora UI.",
    technologies: ["Next.js", "React", "Eldora UI"],
    category: "web",
    liveUrl: "https://internship-project-cyan-nu.vercel.app/",
    githubUrl: "https://github.com/SarahE-Dev/internship-project",
    screens: [
      {
        src: "/articleelevator.webp",
        caption: "Article Elevator workspace.",
      },
    ],
  },
]

export const services = [
  {
    id: "websites",
    code: "01",
    title: "Business Websites",
    description: "Fast, memorable sites built to convert visitors into leads.",
    outcomes: ["Company & service sites", "Technical SEO setup", "Custom request flows"],
  },
  {
    id: "web-apps",
    code: "02",
    title: "Web Applications",
    description: "Custom portals, dashboards, and internal ops tools.",
    outcomes: ["Role-based portals", "Operations dashboards", "CRM & API integrations"],
  },
  {
    id: "ai",
    code: "03",
    title: "AI Assistants & Automation",
    description: "Voice AI, RAG search, and agentic workflows wired to your stack.",
    outcomes: ["Voice & chat assistants", "RAG & MCP agents", "Automated AI grading"],
  },
]

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "Free call to lock in goals and scope.",
  },
  {
    step: "02",
    title: "Prototype",
    description: "Working preview early so we iterate fast.",
  },
  {
    step: "03",
    title: "Build",
    description: "Production UI, APIs, and AI layers.",
  },
  {
    step: "04",
    title: "Launch",
    description: "Deploy, polish, and optional Care Plan.",
  },
]

export const pricingPackages = [
  {
    id: "starter",
    name: "Starter Site",
    price: "$750",
    pricePrefix: "Starting at",
    description: "A clean, mobile-friendly site to get online fast.",
    features: [
      "1-3 pages",
      "Mobile-friendly layout",
      "Contact form",
      "Hosting setup",
      "No SEO included",
    ],
    addOn: {
      name: "Basic SEO Setup",
      price: "+$300",
      detail: "Titles/meta, headings, Google indexing, business schema",
    },
    recommended: false,
  },
  {
    id: "business",
    name: "Business Site + SEO",
    price: "$1,500",
    pricePrefix: "Starting at",
    description: "Most popular package for established businesses.",
    features: [
      "3-5 pages",
      "Contact form",
      "On-page SEO included",
      "Two revision rounds",
    ],
    recommended: true,
  },
  {
    id: "growth",
    name: "Growth Site",
    price: "$2,750",
    pricePrefix: "Starting at",
    description: "More pages and stronger SEO for growing teams.",
    features: [
      "8-12 pages",
      "Service / area pages",
      "Booking or quote form",
      "Fuller SEO",
    ],
    recommended: false,
  },
  {
    id: "site-ai",
    name: "Site + AI Assistant",
    price: "$3,000",
    pricePrefix: "Starting at",
    description: "Business Site plus an AI assistant trained on your content.",
    features: [
      "Everything in Business Site + SEO",
      "AI chatbot/assistant on your content",
      "Custom RAG, voice, or apps quoted after a scoping call",
    ],
    recommended: false,
  },
]

export const carePlan = {
  id: "care",
  name: "Care Plan",
  price: "$75",
  priceSuffix: "/month",
  pricePrefix: "Starting at",
  description: "Keep your site healthy after launch.",
  features: ["Hosting", "Backups", "Small edits"],
}

export const pricingNote =
  "Every project starts with a free call. Payment is 50% to start and 50% before launch."

export const skillGroups = [
  {
    code: "AI",
    title: "AI & Agents",
    items: [
      "AWS Bedrock",
      "OpenAI Realtime",
      "Claude API",
      "RAG & ChromaDB",
      "MCP Tools",
      "Voice AI",
      "XGBoost",
    ],
  },
  {
    code: "UI",
    title: "Frontend & 3D",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
      "Flutter",
    ],
  },
  {
    code: "API",
    title: "Backend & Data",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "REST & Webhooks",
    ],
  },
  {
    code: "OPS",
    title: "Cloud & Shipping",
    items: [
      "AWS Amplify",
      "App Runner",
      "EC2",
      "Docker",
      "Vercel",
      "CI/CD",
      "Technical SEO",
    ],
  },
]

export const aboutContent = {
  headline: "I love what I do. I love AI, and I love to make magic.",
  paragraphs: [
    "By day, I love my work at Fair Chance Futures: Program Manager for AI Lab (and previously AISE), Program Solutions Engineer for internal tools like the Progress Log, and Lead Engineer on Frankie.",
    "I'm always reading up on the latest tech, testing new AI tools, and taking on select freelance projects to turn bold ideas into live websites, apps, and AI systems.",
  ],
  quote: "The best code doesn't just solve problems. It creates possibilities.",
}

export const experience = [
  {
    year: "Sep 2025 - Present",
    title: "Program Manager & Program Solutions Engineer",
    company: "Fair Chance Futures, Columbia University",
    description:
      "Program Manager for AI Lab (and previously AISE), Program Solutions Engineer building internal tools like FCF Progress Log and the Application Portal, and Lead Engineer on Frankie (real-time AI voice interview coaching).",
    technologies: ["OpenAI Realtime", "Claude", "Next.js", "FastAPI", "AWS"],
  },
  {
    year: "Jan 2024 - Present",
    title: "Freelance Software Engineer",
    company: "Independent",
    description:
      "Ship custom websites, portals, and AI tools for clients including World Impact, Just Rooms, and We've Got Trailers.",
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "AI", "SEO"],
  },
  {
    year: "May 2025 - Mar 2026",
    title: "Software Engineer, AI Systems",
    company: "Banyan Labs",
    description:
      "HRPR was an AI agent that could be an expert in anything.",
    technologies: ["AWS Bedrock", "RAG", "MCP", "Python"],
  },
  {
    year: "Aug 2025 - Present",
    title: "Teaching Team Assistant, AI Engineering",
    company: "Justice Through Code",
    description:
      "Mentor 12+ engineers transitioning into production AI, Python, and machine learning systems.",
    technologies: ["Python", "ML", "System Design"],
  },
  {
    year: "Sep 2024 - Mar 2025",
    title: "Front End Developer Intern",
    company: "UpUnikSelf",
    description:
      "Boosted engagement 30% via responsive React/Tailwind redesigns and reusable component systems.",
    technologies: ["React", "Tailwind", "UX"],
  },
  {
    year: "Sep 2024 - Jun 2025",
    title: "Applied AI Software Engineering",
    company: "Columbia University (JTC)",
    description:
      "Full-stack, applied ML, and MLOps training including the Bloom Housing XGBoost risk model with Exygy.",
    technologies: ["AI/ML", "XGBoost", "MLOps"],
  },
]

export const navItems = [
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
]

export const packageOptions = [
  "Starter Site ($750+)",
  "Business Site + SEO ($1,500+)",
  "Growth Site ($2,750+)",
  "Site + AI Assistant ($3,000+)",
  "Care Plan ($75/mo)",
  "Custom AI / App Build",
  "Something Else",
]
