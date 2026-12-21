export const siteConfig = {
  name: "Sarah Eatherly",
  email: "sarah@saraheatherly.dev",
  url: "https://saraheatherly.dev",
  github: "https://github.com/SarahE-Dev",
  linkedin: "https://linkedin.com/in/saraheatherlydev",
  resumePath: "/SarahEatherlyResumeAI.pdf",
  twitter: "@SarahEDev",
  location: "Tennessee",
  tagline:
    "I build websites, applications, and AI systems that help people learn, work, and manage their businesses.",
  supporting:
    "Freelance AI and software engineer building voice assistants, RAG systems, education platforms, and polished full-stack products from prototype to production.",
  metaDescription:
    "Sarah Eatherly is a Tennessee-based freelance engineer building websites, web apps, and AI systems: voice assistants, RAG, education platforms, and workflow automation.",
}

export const services = [
  {
    id: "websites",
    title: "Business websites",
    description:
      "Credible company sites with clear messaging, responsive design, and request flows that help customers get in touch.",
    outcomes: ["Marketing & company sites", "Landing pages", "Contact / request forms"],
  },
  {
    id: "web-apps",
    title: "Web applications",
    description:
      "Full-stack products for operations, education, and admissions: dashboards, portals, and workflow tools teams actually use.",
    outcomes: ["Portals & dashboards", "Ops platforms", "Education / cohort tools"],
  },
  {
    id: "ai",
    title: "AI assistants & automation",
    description:
      "Voice and chat systems with retrieval, tool orchestration, evaluation, and deployment, wired into real business workflows.",
    outcomes: ["Voice AI & interview coaching", "RAG / knowledge assistants", "AI grading & automation"],
  },
]

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "Clarify the business goal, users, and constraints. Align on what success looks like before writing code.",
  },
  {
    step: "02",
    title: "Prototype",
    description:
      "Ship a focused prototype fast, so you can click through the experience and course-correct early.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Implement production layers around AI and product: retrieval, tools, conversation state, evaluation, and deployment.",
  },
  {
    step: "04",
    title: "Launch & iterate",
    description:
      "Deploy, gather feedback (including independent beta feedback when it matters), and refine with a clear handoff.",
  },
]

/** Featured homepage case studies: strongest AI / product stories from Sarah's draft + live portfolio */
export const featuredCaseStudies = [
  {
    id: "frankie",
    title: "Frankie: voice interview coaching",
    client: "Fair Chance Futures",
    role: "Lead engineer",
    period: "Voice AI · Interview coaching",
    problem:
      "Fellows need realistic interview practice with scoring and structured feedback, not one-off mock sessions that disappear.",
    built:
      "I lead engineering for Frankie, a voice interview platform with response scoring, structured feedback, and an analytics pipeline. I implement most of the product in collaboration with a small team. Led deployment on AWS Amplify and App Runner. The system conducts behavioral practice interviews, scores responses, and connects interview data to longitudinal analytics.",
    result:
      "Beta rollout designed to gather independent feedback and prevent groupthink. [MEASURED IMPACT METRIC: confirm with Sarah if any]",
    technologies: ["OpenAI Realtime", "FastAPI", "React", "AWS Amplify", "App Runner"],
    highlights: [
      "Voice interview platform with scoring and structured feedback",
      "Analytics pipeline connecting interview data over time",
      "Deployed on AWS Amplify and App Runner",
    ],
    image: "/projects/frankie.webp",
    liveUrl: undefined as string | undefined,
    githubUrl: undefined as string | undefined,
    featured: true,
  },
  {
    id: "hrpr",
    title: "HRPR: HR policy voice assistant",
    client: "Banyan Labs",
    role: "Software Engineer · AI Systems",
    period: "Agentic AI · Knowledge systems",
    problem:
      "HR teams need policy answers and real actions in one conversation, not a chatbot that only retrieves text.",
    built:
      "A production HR voice assistant that connects policy knowledge with real actions, using retrieval, conversational memory, and dynamically discovered tools. At Banyan Labs, I designed the Python orchestration layer, built semantic retrieval with Titan Embeddings and ChromaDB, and architected a ToolRegistry for MCP discovery. I also led the move from OpenAI to Bedrock Nova while preserving latency and accuracy.",
    result:
      "Production assistant on AWS Bedrock with RAG, MCP tool discovery, and conversational memory. [MEASURED IMPACT METRIC: confirm with Sarah if any]",
    technologies: ["AWS Bedrock", "RAG", "MCP", "Python", "ChromaDB", "Titan Embeddings"],
    highlights: [
      "Policy answers and real actions in one conversation",
      "Retrieval with Titan Embeddings and ChromaDB",
      "MCP tool discovery, moved from OpenAI to Bedrock Nova",
    ],
    image: "/projects/hrpr-orb.webp",
    liveUrl: undefined as string | undefined,
    githubUrl: undefined as string | undefined,
    featured: true,
  },
  {
    id: "fcf-application-portal",
    title: "FCF Application Portal",
    client: "Fair Chance Futures",
    role: "Full-stack / AI analysis",
    period: "AI analysis · Workflow integration",
    problem:
      "Admissions teams need assessments (including live coding and AI prompting) connected to review workflows, not scattered forms and spreadsheets.",
    built:
      "I built the complete portal: applicant interface, assessment taker, backend, AI analysis, and Monday.com integration. Assessments include live coding and AI prompting questions, with timed sessions and saved responses. The AI grading service evaluates answers against question-specific rubrics and returns structured scores, feedback, confidence, and review flags. Assessment status and results sync to Monday.com for staff review. Staff make the admissions decisions.",
    result:
      "End-to-end admissions assessment workflow with AI grading and Monday.com sync for staff review. [MEASURED IMPACT METRIC: confirm with Sarah if any]",
    technologies: ["Monday.com API", "Claude", "AI assessment analysis", "Full-stack"],
    highlights: [
      "Applicant portal with live coding and AI prompting assessments",
      "AI grading against question-specific rubrics",
      "Results sync to Monday.com; staff make the decisions",
    ],
    image: "/projects/fcf-application-portal.webp",
    liveUrl: undefined as string | undefined,
    githubUrl: undefined as string | undefined,
    featured: true,
  },
  {
    id: "trailers-website",
    title: "We’ve Got Trailers company website",
    client: "We’ve Got Trailers",
    role: "Website",
    period: "Website · Trailer sourcing",
    problem:
      "A trailer sourcing business needed a public site that introduces services and lets customers request a trailer or discuss a sale.",
    built:
      "I built the company’s website with dedicated Home, About, and Contact pages and a customer request form. This is separate from the trailer operations application. Includes metadata and deployment configuration for launch.",
    result:
      "Launched company site with a direct customer request flow. [TRAFFIC / LEAD METRIC: confirm with Sarah if any]",
    technologies: ["Company website", "Responsive design", "Request form"],
    highlights: [
      "Home, About, and Contact pages",
      "Customer request form for trailer inquiries",
      "Separate from the trailer operations application",
    ],
    image: "/projects/trailers-website.webp",
    liveUrl: undefined as string | undefined,
    githubUrl: undefined as string | undefined,
    featured: true,
  },
]

export const allProjects = [
  {
    id: "frankie",
    title: "Frankie",
    description:
      "Real-time interview practice and feedback. Voice interview platform with response scoring, structured feedback, and an analytics pipeline. Lead engineer; deployed on AWS Amplify and App Runner.",
    image: "/projects/frankie.webp",
    technologies: ["OpenAI Realtime", "FastAPI", "React", "AWS"],
    category: "fullstack" as const,
  },
  {
    id: "hrpr",
    title: "HRPR",
    description:
      "Production HR voice assistant connecting policy knowledge with real actions via retrieval, conversational memory, and MCP tool discovery. Built at Banyan Labs on AWS Bedrock.",
    image: "/projects/hrpr-orb.webp",
    technologies: ["AWS Bedrock", "RAG", "MCP", "Python"],
    category: "fullstack" as const,
  },
  {
    id: "fcf-application-portal",
    title: "FCF Application Portal",
    description:
      "Application and assessment platform with live coding, AI prompting questions, AI grading against rubrics, and Monday.com sync for admissions review.",
    image: "/projects/fcf-application-portal.webp",
    technologies: ["Monday.com API", "Claude", "Full-stack"],
    category: "fullstack" as const,
  },
  {
    id: "fcf-progress-log",
    title: "FCF Progress Log",
    description:
      "Multi-cohort platform for coursework, attendance, weekly academic signals, and staff-raised support. Builds on lessons from an earlier single-cohort AISE Dashboard. Screenshot uses a fictional roster and demonstration metrics.",
    image: "/projects/fcf-progress.webp",
    technologies: ["Next.js", "FastAPI", "PostgreSQL"],
    category: "fullstack" as const,
  },
  {
    id: "world-impact-dashboard",
    title: "World Impact Dashboard",
    description:
      "Dashboard for applicant status, enrollment progress, and admissions pipeline timing across World Impact’s education programs. Portfolio screenshot uses synthetic applicants and demonstration totals.",
    image: "/projects/world-impact.webp",
    technologies: ["Admissions", "Enrollment", "Operational reporting"],
    category: "fullstack" as const,
  },
  {
    id: "trailers-website",
    title: "We’ve Got Trailers Company Website",
    description:
      "Company website for buying, selling, and sourcing trailers, with Home, About, Contact, and a customer request form. Separate from the operations application.",
    image: "/projects/trailers-website.webp",
    technologies: ["Company website", "Responsive design", "Request form"],
    category: "frontend" as const,
  },
  {
    id: "ai-lab-capstone",
    title: "AI Lab Capstone Showcase",
    description:
      "Showcase website for the Fair Chance Futures AI Lab cohort, with fellow profiles, project discovery, coast filters, and event registration. Capstone projects on the site were built by the fellows and their teams.",
    image: "/projects/ai-lab-capstone.webp",
    technologies: ["Showcase website", "Project discovery", "Event registration"],
    category: "frontend" as const,
  },
  {
    id: "bloom-housing",
    title: "Bloom Housing Risk Prediction",
    description:
      "Developed in partnership with Exygy: an XGBoost model that uses housing application data to predict housing instability risk, paired with a dashboard for exploring risk distributions.",
    image: "/projects/bloom-housing.webp",
    technologies: ["Python", "XGBoost", "Machine Learning"],
    category: "fullstack" as const,
    githubUrl: "https://github.com/SarahE-Dev/bloom-housing",
  },
  {
    id: "trailers-ops",
    title: "We’ve Got Trailers Operations Platform",
    description:
      "Trailer sourcing, QC, dispatch, and driver tracking in a shared operations platform built for the desk and the road.",
    image: "/projects/trailers.webp",
    technologies: ["Logistics", "Dispatch", "Operations"],
    category: "fullstack" as const,
  },
  {
    id: "tumi-portals",
    title: "TUMI Student & Mentor Portals",
    description:
      "Dedicated experiences for learners and mentors: courses, degree progress, communication, rosters, and student support.",
    image: "/projects/tumi-student.webp",
    technologies: ["Education", "Mentorship", "Portals"],
    category: "fullstack" as const,
  },
  {
    id: "just-rooms",
    title: "Just Rooms",
    description:
      "A property management dashboard connecting occupancy, rent charges, payments, and day-to-day operational work.",
    image: "/projects/just-rooms-clean.webp",
    technologies: ["Property management", "Operations", "Dashboard"],
    category: "fullstack" as const,
  },
  // Earlier public projects from the live portfolio
  {
    id: "cosmic-portfolio",
    title: "Cosmic Portfolio Site",
    description:
      "Space-themed portfolio website with 3D animations, interactive planets, and optimized performance. Built with modern React and Three.js.",
    image: "/portfolio.webp",
    technologies: ["Next.js", "Framer Motion", "Three.js", "Tailwind", "TypeScript"],
    category: "frontend" as const,
    liveUrl: "https://saraheatherly.dev",
    githubUrl: "https://github.com/SarahE-Dev/space-landing",
  },
  {
    id: "bluezack",
    title: "BlueZack",
    description:
      "A YouTube clone built with the MERN stack. Users can search for videos, watch them, and interact through comments. Integrated YouTube API for seamless video data retrieval and playback.",
    image: "/bluezack.webp",
    technologies: ["React", "Node.js", "MongoDB", "YouTube API"],
    category: "fullstack" as const,
    liveUrl: "https://bluezack.saraheatherly.dev",
    githubUrl: "https://github.com/SarahE-Dev/youtube-frontend",
  },
  {
    id: "fyre-tunes",
    title: "Fyre Tunes",
    description:
      "A music app that integrates with the Spotify API. Users can search for tracks, view detailed album information, and create custom playlists.",
    image: "/fyretunes.webp",
    technologies: ["React", "Spotify API", "Node.js"],
    category: "fullstack" as const,
    liveUrl: "https://fyretunes.saraheatherly.dev",
    githubUrl: "https://github.com/SarahE-Dev/midterm-react-front-end",
  },
  {
    id: "neon-link",
    title: "Neon Link",
    description:
      "A Next.js-powered chat application featuring a sleek, futuristic cyberpunk-inspired front-end design.",
    image: "/neonlink.webp",
    technologies: ["Next.js", "React", "TypeScript"],
    category: "frontend" as const,
    liveUrl: "https://neonlink-chi.vercel.app",
    githubUrl: "https://github.com/SarahE-Dev/neonlink",
  },
  {
    id: "article-elevator",
    title: "Article Elevator",
    description:
      "A Next.js app for creating and managing articles. It allows users to write, edit, and organize articles with a modern interface.",
    image: "/articleelevator.webp",
    technologies: ["Next.js", "React", "Eldora UI"],
    category: "frontend" as const,
    liveUrl: "https://internship-project-cyan-nu.vercel.app/",
    githubUrl: "https://github.com/SarahE-Dev/internship-project",
  },
]

export const aboutContent = {
  headline: "AI and software engineering for real products",
  paragraphs: [
    "I’m Sarah, an engineer based in Tennessee working across AI systems and full-stack software.",
    "I design and implement the application layers around AI: retrieval, tool integration, conversation state, evaluation, and deployment.",
    "My work spans voice interfaces, retrieval pipelines, tool orchestration, and the full-stack products that bring them together.",
    "When I learned to code, everything clicked: turning ideas into working systems. From AI voice assistants with RAG to education platforms and business websites, I bridge technical complexity with software people can actually use.",
  ],
  quote: "The best code doesn't just solve problems. It creates possibilities.",
  highlights: [
    {
      label: "Fair Chance Futures",
      detail: "Program Solutions Engineer for Frankie, portals, and the AI Lab showcase",
    },
    {
      label: "Banyan Labs",
      detail: "Software Engineer · AI Systems for the HRPR voice assistant with RAG/MCP",
    },
    {
      label: "Freelance",
      detail: "Independent software engineer since 2024: websites, apps, and AI",
    },
    {
      label: "UpUnikSelf",
      detail: "Front-end intern, +30% engagement via responsive UX",
    },
  ],
}

export const experience = [
  {
    year: "2025 - Present",
    title: "Program Solutions Engineer",
    company: "Fair Chance Futures (Columbia University)",
    description:
      "Build and lead engineering across education and AI products, including Frankie (voice interview coaching), the FCF Application Portal with AI assessment analysis and Monday.com integration, Progress Log for multi-cohort tracking, and the AI Lab Capstone Showcase website.",
    technologies: ["React", "FastAPI", "OpenAI Realtime", "Claude", "Next.js", "PostgreSQL"],
  },
  {
    year: "2024 - Present",
    title: "Freelance Software Engineer",
    company: "Independent",
    description:
      "Independent engineering for businesses and organizations: company websites, web applications, and AI-enabled workflows. Example: We’ve Got Trailers company website (Home, About, Contact, request form) and related product work.",
    technologies: ["Next.js", "React", "Full-stack", "AI integration"],
  },
  {
    year: "2025 - 2026",
    title: "Software Engineer · AI Systems",
    company: "Banyan Labs",
    description:
      "Designed the Python orchestration layer for HRPR, a production HR voice assistant. Built semantic retrieval with Titan Embeddings and ChromaDB, architected a ToolRegistry for MCP discovery, and led the move from OpenAI to Bedrock Nova while preserving latency and accuracy.",
    technologies: ["AWS Bedrock", "RAG", "MCP", "Python", "ChromaDB"],
  },
  {
    year: "Aug 2025 - Present",
    title: "Teaching Team Assistant for Applied AI Solutions Engineering",
    company: "Justice Through Code",
    description:
      "Mentor 12+ mid-career professionals transitioning into AI engineering roles through intensive 40-week program focused on Python, machine learning, and production-grade system development. Deliver 9+ hours weekly of live technical instruction support across virtual classrooms.",
    technologies: [
      "Python",
      "Machine Learning",
      "AI Engineering",
      "Technical Mentorship",
    ],
  },
  {
    year: "2024 - 2025",
    title: "Front End Developer Intern",
    company: "UpUnikSelf",
    description:
      "Improved user engagement by 30% through responsive design optimizations for mobile and desktop platforms using React and Tailwind CSS. Collaborated with a team of 15 developers to build scalable React components, achieving a 95% approval rate from senior developers and stakeholders.",
    technologies: ["React", "Tailwind CSS", "React Hooks", "Responsive Design"],
  },
  {
    year: "Sep 2024 - Jun 2025",
    title: "Justice Through Code, Columbia University",
    company: "Software Engineering",
    description:
      "Advanced coursework in full stack development, data science fundamentals, and AI technologies. Specialized training in AI, MLOps, and serverless computing. Applied machine learning techniques to real-world challenges including housing risk prediction (Bloom Housing with Exygy).",
    technologies: ["AI/ML", "MLOps", "Serverless", "Full Stack", "Data Science"],
  },
]

/** Confirmed client quotes only. Leave empty until Sarah provides real testimonials. */
export const testimonials: {
  quote: string
  name: string
  role: string
}[] = []

/** Draft placeholders retained for confirmation. Not rendered on the public site. */
export const testimonialPlaceholders = [
  {
    quote:
      "[TESTIMONIAL: confirm with Sarah: quote about clarity, delivery speed, or AI quality]",
    name: "[CLIENT NAME: confirm with Sarah]",
    role: "[ROLE / COMPANY: confirm with Sarah]",
  },
  {
    quote:
      "[TESTIMONIAL: confirm with Sarah: quote about business impact or collaboration]",
    name: "[CLIENT NAME: confirm with Sarah]",
    role: "[ROLE / COMPANY: confirm with Sarah]",
  },
  {
    quote:
      "[TESTIMONIAL: confirm with Sarah: quote about product polish or reliability]",
    name: "[CLIENT NAME: confirm with Sarah]",
    role: "[ROLE / COMPANY: confirm with Sarah]",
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
    description: "The most popular package for established businesses.",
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
    description: "More pages and stronger SEO for growing service businesses.",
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
    description:
      "Business Site plus an AI chatbot/assistant trained on your own content.",
    features: [
      "Everything in Business Site + SEO",
      "AI chatbot/assistant on your content",
      "Larger AI, RAG, voice, or custom-app work quoted after a scoping call",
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

/** Trimmed primary nav: five destinations + Book a call CTA in the header */
export const navItems = [
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Pricing", href: "#pricing" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "/projects" },
]
