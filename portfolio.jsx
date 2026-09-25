import { useState, useEffect, useRef } from "react";

/* ────────────────────────────────────────────────────────────────────────
   DESIGN TOKENS
   Deep graphite background, slate borders, signal amber & cyan accents.
   Space Grotesk (display), Inter (body), IBM Plex Mono (code/labels).
   ──────────────────────────────────────────────────────────────────────── */
const TOKENS = {
  bg: "#0B0E14",
  bgAlt: "#10141C",
  surface: "#151A24",
  surfaceLine: "#232A38",
  ink: "#E7E9EE",
  inkMute: "#8B93A7",
  inkFaint: "#565F73",
  amber: "#FF8A3D",
  cyan: "#5ED4D2",
};

/* ────────────────────────────────────────────────────────────────────────
   VERIFIED PORTFOLIO DATA (Zero Placeholders / Authentic Information Only)
   ──────────────────────────────────────────────────────────────────────── */
const PROFILE = {
  name: "Shahid Nabi",
  title: "Full Stack Developer",
  eyebrow: "FULL STACK DEVELOPER",
  tagline: "Full-stack systems with AI woven into the core...",
  statement: "Building intelligent software for the modern web.",
  intro:
    "Software Engineering student at COMSATS University Islamabad. I build full-stack web applications and explore conversational AI systems — connecting responsive user interfaces directly to robust backend pipelines, databases, and containerized services.",
  email: "shahid@gmail.com",
  github: "https://github.com/shahidnabi-exe",
  linkedin: "https://www.linkedin.com/in/shahid-nabi-57b341258/",
  resumeUrl: "/resume.pdf",
  portraitUrl: "/professional-pic.png",
};

const HALO_PIPELINE = [
  {
    id: "input",
    label: "message.received",
    displayName: "User Input",
    detail:
      "Captures text or voice input. Supports English, Urdu, and English/Urdu code-mixed phrasing without requiring rigid phrasing.",
  },
  {
    id: "nlu",
    label: "nlu.parse",
    displayName: "NLU Parsing",
    detail:
      "Tokenizes and normalizes raw conversational text, extracting syntactic cues for the downstream classification engine.",
  },
  {
    id: "intent",
    label: "intent.classify",
    displayName: "Intent & NER",
    detail:
      "Classifies patient intent (book, reschedule, cancel, check availability) and extracts Named Entities: doctor, date, time slot, and clinic.",
  },
  {
    id: "dm",
    label: "dialogue.resolve",
    displayName: "Dialogue Manager",
    detail:
      "Finite-state dialogue management maintains multi-turn state across interruptions, slot clarification, and mid-conversation changes of mind.",
  },
  {
    id: "db",
    label: "db.write",
    displayName: "Database / API",
    detail:
      "Validates slot availability against hospital scheduling rules and persists appointment records in PostgreSQL (Neon).",
  },
  {
    id: "response",
    label: "response.sent",
    displayName: "Generated Response",
    detail:
      "Synthesizes structured confirmation and natural language guidance back to the patient, closing the conversational loop.",
  },
];

const PROJECTS = {
  featured: {
    id: "halo",
    name: "HALO",
    fullTitle: "Hospital AI Liaison And Operation",
    type: "Final Year Project (FYP) / Team Project",
    tagline: "AI-driven hospital appointment and conversational assistance system.",
    liveUrl: "https://halo-fyp.vercel.app/",
    category: "AI",
    role: "Conversational Booking Pipeline Engineer",
    summary:
      "HALO replaces rigid hospital phone queues and static booking forms with a multi-turn conversational AI system that handles English, Urdu, and code-mixed input.",
    problem:
      "Booking, rescheduling, and cancelling hospital appointments typically requires navigating rigid multi-step web forms or waiting in phone queues — creating severe bottlenecks for patients and staff.",
    solution:
      "HALO enables patients to manage appointments naturally through voice or text in English, Urdu, and English/Urdu code-mixed phrasing, resolving requests directly against real-time doctor availability and hospital slot constraints.",
    contribution:
      "Designed and implemented the core conversational booking pipeline: engineered NLU token parsing, intent classification, and Named Entity Recognition (NER) for doctor, date, and slot extraction. Developed a finite-state dialogue manager that maintains conversation state across multi-turn revisions, and integrated the pipeline with PostgreSQL (Neon) and backend APIs.",
    highlights: [
      "Multi-turn conversation management: allows patients to revise dates, doctors, or slots mid-flow without restarting the conversation",
      "Bilingual & code-mixed processing: robust handling of English, Urdu, and Roman Urdu code-mixed inputs",
      "Dynamic constraint resolution: checks real-time slot conflicts and doctor availability before confirmation",
      "Containerized microservices: Docker containerization ensuring reproducible local and cloud deployment",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Docker",
      "AWS",
      "Conversational AI",
      "NLU",
      "Intent Classification",
      "Named Entity Recognition",
    ],
  },
  selected: [
    {
      id: "code-campus",
      name: "Code Campus",
      fullTitle: "Code Campus — Computer Science Education Platform",
      type: "Full-stack Learning Management System (LMS)",
      tagline: "Full-Stack Learning Management & Code Education System",
      liveUrl: "https://codecampusbyshahid.vercel.app/",
      category: "Full Stack",
      role: "Full Stack Developer",
      summary:
        "A full-stack LMS engineered for structured computer science education, featuring role-based workflows, lecture progress tracking, and student interaction.",
      problem:
        "Computer science students and instructors need an integrated learning environment with organized course modules, lecture progression, study notes, and direct course discussion.",
      solution:
        "Engineered a production-ready LMS featuring separate student and instructor workflows, course enrollment, lecture delivery, granular progress persistence, and peer reviews.",
      contribution:
        "Built the full-stack product from database schemas to client UI: implemented Express.js REST APIs with JWT authentication and bcrypt password hashing, designed MongoDB schemas for courses, lectures, progress tracking, reviews, and comments, handled file uploads via Multer, and crafted a responsive React UI.",
      highlights: [
        "Role-based authentication & authorization separating student enrollment from instructor course management",
        "Granular lecture progress tracking allowing learners to resume exact curriculum milestones",
        "Course creation, lecture management, and file upload system using Multer",
        "Interactive course review and rating system alongside lecture-level discussion comments",
      ],
      stack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "JWT",
        "Tailwind CSS",
        "Multer",
      ],
    },
    {
      id: "blogify",
      name: "Blog App",
      branding: "Blogify",
      fullTitle: "Blogify — Dynamic Publishing Platform",
      type: "Personal Full-Stack Project",
      tagline: "Dynamic Content & Publishing Platform",
      liveUrl: "https://blogifybyshahid.vercel.app/",
      category: "Full Stack",
      role: "Full Stack Developer",
      summary:
        "A modern MERN-stack blogging application demonstrating full CRUD lifecycle, authenticated user authoring, content discovery, and responsive reading.",
      problem:
        "Writers need a clean, distraction-free publishing space with fast content creation, immediate editing, and smooth responsive reading across devices.",
      solution:
        "Created Blogify, a modern publishing application where users can securely register, author, edit, delete, and discover articles organized by topic.",
      contribution:
        "Developed the complete application from ground up: implemented user authentication, designed MongoDB article schemas, built REST API endpoints for full CRUD operations, and styled a clean, accessible reading interface in React with Tailwind CSS.",
      highlights: [
        "Complete CRUD lifecycle: publish, update, and manage articles with immediate UI updates",
        "Secure user authentication and protected authoring routes",
        "Categorized content discovery with responsive reading typography",
        "Lightweight, optimized REST API architecture connected to MongoDB",
      ],
      stack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Tailwind CSS",
      ],
    },
  ],
};

const EXPERIENCE = [
  {
    company: "Digital Pine",
    role: "MERN Stack Developer Intern",
    period: "2 months",
    location: "On-site / Hybrid",
    description:
      "Worked as a MERN stack developer on real-world web applications, building and integrating full-stack functionality within a collaborative development workflow.",
    bullets: [
      "Developed and integrated full-stack web application features using MongoDB, Express.js, React, and Node.js.",
      "Built and tested RESTful API endpoints for client consumption, data validation, and state management.",
      "Modeled document schemas and executed database queries with MongoDB.",
      "Collaborated within an agile team workflow, understanding production application structure and maintainable code patterns.",
    ],
    skills: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
  },
  {
    company: "NCAI (National Center of Artificial Intelligence / MIDL)",
    role: "Frontend Developer (Intern)",
    period: "2 months",
    location: "On-site / Lab",
    description:
      "Contributed to the frontend engineering of real-world projects, translating specifications into accessible, component-based user interfaces.",
    bullets: [
      "Engineered responsive, component-based user interfaces with React and modern CSS.",
      "Prioritized usability and accessibility across target desktop, tablet, and mobile viewports.",
      "Translated project requirements and design mockups into functional, interactive frontend modules.",
      "Collaborated with project teammates in a fast-paced research and development laboratory environment.",
    ],
    skills: ["React", "JavaScript", "Component Architecture", "UI / UX", "Accessibility"],
  },
];

const EDUCATION = {
  institution: "COMSATS University Islamabad",
  degree: "Bachelor of Science in Software Engineering (BSSE)",
  period: "February 2023 – January 2027",
  graduation: "Expected Graduation: January 2027",
  status: "In Progress (Senior Year)",
  overview:
    "Rigorous four-year engineering curriculum focused on software design, algorithmic complexity, distributed systems, full-stack architecture, and intelligent systems.",
  coreCoursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Systems",
    "Software Architecture & Design",
    "Operating Systems",
    "Computer Networks",
    "Web Engineering",
    "Artificial Intelligence",
  ],
};

const TECH_STACK = [
  {
    category: "Frontend",
    description: "Modern, type-safe, and responsive interfaces",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 / CSS3", "Vite"],
  },
  {
    category: "Backend & APIs",
    description: "Server architecture and API contracts",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Middleware"],
  },
  {
    category: "Databases",
    description: "Relational and document persistence",
    items: ["MongoDB", "PostgreSQL", "Neon DB", "Oracle Database", "Mongoose"],
  },
  {
    category: "DevOps & Cloud",
    description: "Containerization and cloud deployments",
    items: ["Docker", "AWS", "Vercel", "Git", "GitHub"],
  },
  {
    category: "Programming & CS",
    description: "Foundational computer science principles",
    items: ["C++", "Python", "Data Structures & Algorithms", "OOP", "Software Engineering"],
  },
  {
    category: "AI & Intelligent Systems",
    description: "Conversational systems & language processing",
    items: ["Conversational AI", "Natural Language Understanding (NLU)", "Intent Classification", "Named Entity Recognition (NER)"],
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Problem Framing",
    detail:
      "Define the core operational bottleneck and user constraints before writing database schemas or designing interfaces.",
  },
  {
    number: "02",
    title: "Architecture & Data Contracts",
    detail:
      "Model state transitions, API contracts, and database boundaries early so components remain decoupled and maintainable.",
  },
  {
    number: "03",
    title: "Incremental Full-Stack Build",
    detail:
      "Ship working software in end-to-end vertical slices — connecting data models, business logic, and UI incrementally.",
  },
  {
    number: "04",
    title: "State & Constraint Verification",
    detail:
      "Validate edge cases, multi-turn state consistency, and asynchronous errors rather than just checking happy paths.",
  },
  {
    number: "05",
    title: "Deployment & Containerization",
    detail:
      "Containerize dependencies with Docker and deploy to production cloud infrastructure (Vercel, AWS) for real-world testing.",
  },
  {
    number: "06",
    title: "Iterative Refinement",
    detail:
      "Refine performance, responsiveness, and usability based on real deployment metrics and user feedback.",
  },
];

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

/* ────────────────────────────────────────────────────────────────────────
   ANIMATION & REVEAL HOOK
   ──────────────────────────────────────────────────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, visible]);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }) {
  return (
    <div
      className="uppercase tracking-[0.2em] text-[11px] font-mono mb-3 flex items-center gap-2"
      style={{ color: TOKENS.amber }}
    >
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: TOKENS.amber }} />
      <span>{children}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }) {
  return (
    <Reveal className="max-w-2xl mb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className="text-3xl sm:text-4xl font-semibold tracking-tight"
        style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>
      {sub && (
        <p className="mt-3 text-base leading-relaxed" style={{ color: TOKENS.inkMute }}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   TELEMETRY / PIPELINE WIDGET
   ──────────────────────────────────────────────────────────────────────── */
function SystemTrace({ compact = false }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % HALO_PIPELINE.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const current = HALO_PIPELINE[active];

  if (compact) {
    return (
      <div
        className="rounded-xl border p-3 font-mono text-xs shadow-xl backdrop-blur-md transition-all duration-300"
        style={{
          borderColor: TOKENS.surfaceLine,
          background: "rgba(21, 26, 36, 0.92)",
        }}
        role="region"
        aria-label="Conversational AI pipeline live telemetry"
      >
        <div className="flex items-center justify-between gap-3 pb-2 border-b" style={{ borderColor: TOKENS.surfaceLine }}>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-ping" style={{ background: TOKENS.cyan }} />
            <span className="text-[11px] font-medium" style={{ color: TOKENS.cyan }}>
              LIVE TELEMETRY
            </span>
          </div>
          <span className="text-[10px] tracking-wide" style={{ color: TOKENS.inkFaint }}>
            stage {active + 1}/{HALO_PIPELINE.length}
          </span>
        </div>

        <div className="pt-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: TOKENS.amber }} />
            <span className="truncate font-semibold text-[11px]" style={{ color: TOKENS.ink }}>
              {current.label}
            </span>
          </div>
          <span className="text-[10px] text-right font-normal" style={{ color: TOKENS.inkMute }}>
            {current.displayName}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border overflow-hidden shadow-2xl"
      style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.surface }}
      role="img"
      aria-label="Interactive conversational AI pipeline"
    >
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.bgAlt }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
          <span className="ml-2 font-mono text-[11px]" style={{ color: TOKENS.inkFaint }}>
            halo-core :: pipeline-trace
          </span>
        </div>
        <span
          className="font-mono text-[10px] px-2 py-0.5 rounded border"
          style={{ borderColor: "rgba(94, 212, 210, 0.3)", color: TOKENS.cyan, background: "rgba(94, 212, 210, 0.08)" }}
        >
          ACTIVE RUNNER
        </span>
      </div>

      <div className="p-5 font-mono text-[13px] leading-relaxed space-y-1">
        {HALO_PIPELINE.map((stage, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <div
              key={stage.id}
              className={`flex items-center justify-between py-1.5 px-2 rounded transition-colors duration-200 ${
                isActive ? "bg-[#232A38]/50" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300"
                  style={{
                    background: isActive ? TOKENS.amber : isDone ? TOKENS.cyan : TOKENS.surfaceLine,
                    boxShadow: isActive ? `0 0 10px ${TOKENS.amber}` : "none",
                  }}
                />
                <span
                  style={{
                    color: isActive ? TOKENS.ink : isDone ? TOKENS.inkMute : TOKENS.inkFaint,
                    fontWeight: isActive ? "600" : "400",
                  }}
                >
                  {stage.label}
                </span>
              </div>
              <span className="text-[11px]" style={{ color: isActive ? TOKENS.amber : TOKENS.inkFaint }}>
                {isActive ? "● resolving" : isDone ? "✓ verified" : "idle"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   NAVIGATION
   ──────────────────────────────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? "bg-[#0B0E14]/90 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-[#0B0E14]/75 backdrop-blur-sm"
      }`}
      style={{ borderColor: TOKENS.surfaceLine }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 sm:px-10 py-3.5 sm:py-4">
        {/* Name Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2] rounded py-1"
          style={{ color: TOKENS.ink }}
        >
          <span
            className="w-2 h-2 rounded-full transition-transform group-hover:scale-125"
            style={{ background: TOKENS.amber }}
            aria-hidden="true"
          />
          <span className="font-semibold">{PROFILE.name}</span>
          <span
            className="hidden sm:inline-block text-xs font-normal px-2 py-0.5 rounded border ml-1"
            style={{
              borderColor: TOKENS.surfaceLine,
              color: TOKENS.inkMute,
              background: TOKENS.surface,
            }}
          >
            {PROFILE.title}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-[#E7E9EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2] rounded py-1 px-1"
              style={{ color: TOKENS.inkMute }}
            >
              {link.label}
            </a>
          ))}

          {/* Resume Download CTA */}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-mono font-medium px-3.5 py-1.5 rounded-md border transition-all duration-200 hover:border-[#FF8A3D] hover:text-[#FF8A3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
            style={{
              borderColor: TOKENS.surfaceLine,
              color: TOKENS.ink,
              background: "rgba(21, 26, 36, 0.6)",
            }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Resume (PDF)
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono px-2.5 py-1 rounded border"
            style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.ink }}
          >
            CV
          </a>
          <button
            type="button"
            className="p-2 rounded border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2]"
            style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.ink }}
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          id="mobile-nav"
          className="md:hidden px-6 pt-3 pb-6 flex flex-col gap-3 border-t bg-[#0B0E14]"
          style={{ borderColor: TOKENS.surfaceLine }}
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium py-2 px-2 rounded hover:bg-[#151A24] transition-colors"
              style={{ color: TOKENS.ink }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center text-xs font-mono py-2.5 rounded border font-medium"
            style={{
              borderColor: TOKENS.amber,
              color: TOKENS.amber,
              background: "rgba(255, 138, 61, 0.08)",
            }}
            onClick={() => setOpen(false)}
          >
            Download Resume (PDF)
          </a>
        </nav>
      )}
    </header>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   HERO SECTION (High-Impact Two-Column Layout + Portrait + Telemetry)
   ──────────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex items-center pt-28 sm:pt-32 pb-16 px-6 sm:px-10 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-15"
        style={{ background: TOKENS.cyan }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-40 w-96 h-96 rounded-full blur-3xl opacity-15"
        style={{ background: TOKENS.amber }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        {/* Left Column: Authentic Developer Information */}
        <div className="z-10">
          <Eyebrow>{PROFILE.eyebrow}</Eyebrow>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]"
            style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {PROFILE.name}
          </h1>

          {/* Exact Tagline Preserved As Requested */}
          <div className="mt-4 pt-1">
            <p
              className="text-lg sm:text-xl font-medium tracking-tight"
              style={{ color: TOKENS.cyan, fontFamily: "'Space Grotesk', sans-serif" }}
            >
              "{PROFILE.tagline}"
            </p>
          </div>

          <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: TOKENS.inkMute }}>
            {PROFILE.intro}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF8A3D]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-2 flex items-center gap-2"
              style={{
                background: TOKENS.amber,
                color: "#12100D",
              }}
            >
              View My Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-lg font-medium text-sm border transition-all duration-200 hover:border-[#5ED4D2] hover:text-[#5ED4D2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2] focus-visible:ring-offset-2"
              style={{
                borderColor: TOKENS.surfaceLine,
                color: TOKENS.ink,
                background: TOKENS.surface,
              }}
            >
              Let's Connect
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-lg font-mono text-xs border transition-all duration-200 hover:border-slate-400 focus:outline-none focus-visible:ring-2"
              style={{
                borderColor: TOKENS.surfaceLine,
                color: TOKENS.inkMute,
              }}
              title="Download / View Resume PDF"
            >
              Resume (PDF) ↗
            </a>
          </div>

          {/* Social Icons & Email */}
          <div className="mt-8 pt-6 border-t flex flex-wrap items-center gap-6" style={{ borderColor: TOKENS.surfaceLine }}>
            <span className="font-mono text-xs text-[#565F73]">Reach me at:</span>

            {/* GitHub */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-[#8B93A7] hover:text-[#E7E9EE] transition-colors focus:outline-none focus-visible:ring-1"
              aria-label="GitHub Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-[#8B93A7] hover:text-[#E7E9EE] transition-colors focus:outline-none focus-visible:ring-1"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-1.5 text-xs font-mono text-[#8B93A7] hover:text-[#E7E9EE] transition-colors focus:outline-none focus-visible:ring-1"
              aria-label="Direct Email"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{PROFILE.email}</span>
            </a>
          </div>

          {/* System Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs" style={{ color: TOKENS.inkFaint }}>
            <span className="px-2.5 py-1 rounded border border-[#232A38] bg-[#151A24]/60">
              BSSE @ COMSATS
            </span>
            <span className="px-2.5 py-1 rounded border border-[#232A38] bg-[#151A24]/60">
              Full-Stack Web
            </span>
            <span className="px-2.5 py-1 rounded border border-[#232A38] bg-[#151A24]/60">
              Conversational Systems
            </span>
          </div>
        </div>

        {/* Right Column: Professional Portrait + Ambient Telemetry */}
        <div className="relative flex flex-col items-center lg:items-end w-full">
          {/* Ambient backlight glow */}
          <div
            className="absolute inset-0 max-w-[460px] mx-auto lg:mr-0 h-[480px] rounded-3xl blur-2xl opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${TOKENS.amber}, ${TOKENS.cyan} 70%, transparent 100%)`,
            }}
            aria-hidden="true"
          />

          {/* Portrait Container */}
          <div
            className="relative w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[460px] rounded-2xl border p-2 transition-all duration-300 shadow-2xl group"
            style={{
              borderColor: TOKENS.surfaceLine,
              background: "linear-gradient(180deg, #151A24 0%, #10141C 100%)",
            }}
          >
            {/* Status Chip */}
            <div
              className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md shadow-lg"
              style={{
                background: "rgba(11, 14, 20, 0.85)",
                borderColor: TOKENS.surfaceLine,
              }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#28C840" }} />
              <span className="font-mono text-[11px] font-medium" style={{ color: TOKENS.ink }}>
                Available for opportunities
              </span>
            </div>

            {/* University Tag */}
            <div
              className="absolute top-4 right-4 z-20 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border backdrop-blur-md shadow-lg"
              style={{
                background: "rgba(11, 14, 20, 0.85)",
                borderColor: TOKENS.surfaceLine,
              }}
            >
              <span className="font-mono text-[10px]" style={{ color: TOKENS.cyan }}>
                COMSATS '27
              </span>
            </div>

            {/* Portrait Image Frame */}
            <div className="relative overflow-hidden rounded-xl aspect-[4/4.8] sm:aspect-[4/4.7] bg-[#10141C]">
              <img
                src={PROFILE.portraitUrl}
                alt="Shahid Nabi — Full Stack Developer"
                className="w-full h-full object-cover object-top filter brightness-[0.98] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.02]"
                width="480"
                height="540"
                loading="eager"
              />
              <div
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0B0E14]/80 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Identification overlay */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono px-3 py-2 rounded-lg backdrop-blur-md border border-[#232A38]/80 bg-[#0B0E14]/80">
                <span style={{ color: TOKENS.ink }}>{PROFILE.name}</span>
                <span style={{ color: TOKENS.amber }}>{PROFILE.title}</span>
              </div>
            </div>

            {/* Integrated Compact Pipeline Telemetry */}
            <div className="mt-2.5">
              <SystemTrace compact={true} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ABOUT SECTION
   ──────────────────────────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="01 — About Me"
          title="Engineering full-stack systems from the ground up."
        />

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-16 items-start">
          <div className="space-y-5 text-base sm:text-lg leading-relaxed font-normal" style={{ color: TOKENS.inkMute }}>
            <p>
              I am a Software Engineering student at <span style={{ color: TOKENS.ink }} className="font-medium">COMSATS University Islamabad</span> (BSSE 2023–2027). My focus is on building complete, production-ready web applications rather than isolated interfaces.
            </p>

            <p>
              When building software, I care about the entire system lifecycle: the database schema, API contracts, state management, and containerized deployment before finalizing visual aesthetics. If the architectural foundation underneath isn't solid, even the slickest user interface will fall apart under real workloads.
            </p>

            <p>
              I am particularly fascinated by conversational intelligence and natural language systems. In my Final Year Project, <span style={{ color: TOKENS.cyan }} className="font-mono">HALO</span>, I designed the conversational booking pipeline — uniting Natural Language Understanding, intent classification, and multi-turn state tracking with a real hospital appointment database.
            </p>

            <p>
              Whether structuring role-based learning management in <span style={{ color: TOKENS.ink }} className="font-medium">Code Campus</span> or building performant CRUD architectures in <span style={{ color: TOKENS.ink }} className="font-medium">Blogify</span>, my goal is to write clean, maintainable, and pragmatic code that solves tangible problems.
            </p>
          </div>

          {/* Quick Perspective Card */}
          <div
            className="rounded-2xl border p-6 sm:p-7 space-y-6"
            style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.surface }}
          >
            <div className="font-mono text-xs uppercase tracking-wider pb-3 border-b" style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.cyan }}>
              ENGINEERING PERSPECTIVE
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs font-mono text-[#565F73]">Core Philosophy</div>
                <div className="mt-1 text-sm font-medium" style={{ color: TOKENS.ink }}>
                  Full-stack coherence: frontend, API, database, and infrastructure working as one unified system.
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-[#565F73]">Current Focus</div>
                <div className="mt-1 text-sm font-medium" style={{ color: TOKENS.ink }}>
                  Conversational AI pipelines, multi-turn state management, and modern cloud deployment.
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-[#565F73]">Academic Foundation</div>
                <div className="mt-1 text-sm font-medium" style={{ color: TOKENS.ink }}>
                  BS Software Engineering, COMSATS University Islamabad (Expected Jan 2027).
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-[#565F73]">Location & Availability</div>
                <div className="mt-1 text-sm font-medium flex items-center gap-2" style={{ color: TOKENS.ink }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: "#28C840" }} />
                  Available for opportunities
                </div>
              </div>
            </div>

            <div className="pt-4 border-t" style={{ borderColor: TOKENS.surfaceLine }}>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-xs font-mono font-medium hover:underline underline-offset-4"
                style={{ color: TOKENS.amber }}
              >
                View Professional Experience ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   EXPERIENCE SECTION (Real Internships Only)
   ──────────────────────────────────────────────────────────────────────── */
function Experience() {
  return (
    <section id="experience" className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.bgAlt }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="02 — Professional Experience"
          title="Real-world development & engineering internships."
          sub="Hands-on work developing full-stack features, APIs, and accessible React interfaces within collaborative software engineering environments."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              className="rounded-2xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#5ED4D2]/60 hover:shadow-xl hover:shadow-cyan-950/10 group"
              style={{
                borderColor: TOKENS.surfaceLine,
                background: TOKENS.surface,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b" style={{ borderColor: TOKENS.surfaceLine }}>
                  <span className="font-mono text-xs px-2.5 py-1 rounded border" style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.cyan, background: "rgba(94, 212, 210, 0.05)" }}>
                    {exp.period}
                  </span>
                  <span className="font-mono text-xs text-[#565F73]">
                    {exp.location}
                  </span>
                </div>

                <h3
                  className="text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-[#5ED4D2] transition-colors"
                  style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {exp.role}
                </h3>
                <div className="text-sm font-mono mt-1 font-medium" style={{ color: TOKENS.amber }}>
                  {exp.company}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#8B93A7]">
                  {exp.description}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-[#8B93A7] leading-relaxed">
                  {exp.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="flex items-start gap-2.5">
                      <span className="text-[#FF8A3D] font-mono text-xs mt-0.5">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t flex flex-wrap gap-2" style={{ borderColor: TOKENS.surfaceLine }}>
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md border"
                    style={{
                      borderColor: TOKENS.surfaceLine,
                      color: TOKENS.inkMute,
                      background: TOKENS.bgAlt,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   HALO FLAGSHIP CASE STUDY
   ──────────────────────────────────────────────────────────────────────── */
function HaloCaseStudy() {
  const halo = PROJECTS.featured;
  const [activeStageId, setActiveStageId] = useState(HALO_PIPELINE[0].id);
  const activeStage = HALO_PIPELINE.find((s) => s.id === activeStageId) || HALO_PIPELINE[0];

  return (
    <article
      className="rounded-2xl border overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#FF8A3D]/40"
      style={{
        borderColor: TOKENS.surfaceLine,
        background: TOKENS.surface,
      }}
      aria-labelledby="halo-title"
    >
      {/* Top Banner */}
      <div className="p-8 sm:p-10 border-b relative overflow-hidden" style={{ borderColor: TOKENS.surfaceLine }}>
        <div
          className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: TOKENS.amber }}
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="font-mono text-xs font-semibold px-2.5 py-1 rounded"
              style={{
                background: "rgba(255, 138, 61, 0.15)",
                color: TOKENS.amber,
                border: "1px solid rgba(255, 138, 61, 0.3)",
              }}
            >
              FLAGSHIP FYP
            </span>
            <span className="font-mono text-xs text-[#8B93A7]">
              {halo.type}
            </span>
          </div>

          <a
            href={halo.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-xs font-mono transition-all duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
            style={{
              background: TOKENS.amber,
              color: "#12100D",
            }}
          >
            <span>Live Demo</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        <h3
          id="halo-title"
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight"
          style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {halo.name}
          <span className="block sm:inline sm:ml-3 text-lg sm:text-xl font-normal text-[#8B93A7]">
            — {halo.fullTitle}
          </span>
        </h3>

        <p className="mt-3 text-base sm:text-lg text-[#E7E9EE] max-w-3xl leading-relaxed font-normal">
          {halo.tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#8B93A7]">
          <span>Role: <strong className="text-[#5ED4D2]">{halo.role}</strong></span>
          <span>•</span>
          <span>Scope: Collaborative Capstone Project</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {halo.stack.map((item) => (
            <span
              key={item}
              className="text-xs font-mono px-3 py-1 rounded-full border"
              style={{
                borderColor: TOKENS.surfaceLine,
                color: TOKENS.ink,
                background: "rgba(11, 14, 20, 0.6)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Body: Problem/Solution and Pipeline */}
      <div className="grid lg:grid-cols-12 gap-0">
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-7 border-b lg:border-b-0 lg:border-r" style={{ borderColor: TOKENS.surfaceLine }}>
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: TOKENS.amber }}>
              01 / The Problem
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#8B93A7]">
              {halo.problem}
            </p>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: TOKENS.cyan }}>
              02 / The Solution
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#8B93A7]">
              {halo.solution}
            </p>
          </div>

          <div className="p-5 rounded-xl border" style={{ borderColor: TOKENS.surfaceLine, background: "rgba(16, 20, 28, 0.7)" }}>
            <div className="font-mono text-xs uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: TOKENS.ink }}>
              03 / My Direct Contribution
            </div>
            <p className="text-sm leading-relaxed text-[#E7E9EE]">
              {halo.contribution}
            </p>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] mb-3 text-[#565F73]">
              Key System Highlights
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#8B93A7]">
              {halo.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#5ED4D2] font-mono text-xs mt-0.5">▹</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Architecture Pipeline */}
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between" style={{ background: TOKENS.bgAlt }}>
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b" style={{ borderColor: TOKENS.surfaceLine }}>
              <div className="font-mono text-xs uppercase tracking-[0.18em] font-medium" style={{ color: TOKENS.cyan }}>
                Conversational Pipeline
              </div>
              <span className="font-mono text-[10px] text-[#565F73]">
                Click / Hover stage
              </span>
            </div>

            <p className="text-xs text-[#8B93A7] leading-relaxed mb-6">
              Interactive architecture view of how conversational utterances flow through NLU parsing, multi-turn state resolution, and database persistence:
            </p>

            <div className="space-y-1.5" role="list" aria-label="HALO Conversational Pipeline Stages">
              {HALO_PIPELINE.map((stage, idx) => {
                const isSelected = activeStageId === stage.id;
                return (
                  <div key={stage.id} className="relative">
                    <button
                      type="button"
                      role="listitem"
                      onClick={() => setActiveStageId(stage.id)}
                      onMouseEnter={() => setActiveStageId(stage.id)}
                      className={`w-full text-left flex items-center justify-between py-2.5 px-3 rounded-lg font-mono text-xs transition-all duration-200 border ${
                        isSelected
                          ? "bg-[#232A38] border-[#5ED4D2] text-[#E7E9EE] shadow-md"
                          : "border-transparent text-[#8B93A7] hover:bg-[#151A24] hover:text-[#E7E9EE]"
                      }`}
                      aria-pressed={isSelected}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{
                            background: isSelected ? TOKENS.cyan : TOKENS.surfaceLine,
                            boxShadow: isSelected ? `0 0 8px ${TOKENS.cyan}` : "none",
                          }}
                        />
                        <span className="font-medium truncate">{stage.label}</span>
                      </div>
                      <span className="text-[10px] text-[#565F73]">{idx + 1}</span>
                    </button>

                    {idx < HALO_PIPELINE.length - 1 && (
                      <div className="ml-4 h-2 w-px bg-[#232A38]" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className="mt-6 p-4 rounded-xl border transition-all duration-200"
              style={{
                borderColor: TOKENS.surfaceLine,
                background: TOKENS.surface,
              }}
            >
              <div className="flex items-center gap-2 mb-2 font-mono text-xs font-semibold" style={{ color: TOKENS.cyan }}>
                <span>●</span>
                <span>{activeStage.displayName} ({activeStage.label})</span>
              </div>
              <p className="text-xs leading-relaxed text-[#E7E9EE]">
                {activeStage.detail}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t flex items-center justify-between" style={{ borderColor: TOKENS.surfaceLine }}>
            <span className="font-mono text-xs text-[#565F73]">
              Live Application
            </span>
            <a
              href={halo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#FF8A3D] hover:underline underline-offset-4 flex items-center gap-1.5"
            >
              halo-fyp.vercel.app ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   SELECTED PROJECT CARD (Code Campus & Blogify)
   ──────────────────────────────────────────────────────────────────────── */
function ProjectCard({ project }) {
  return (
    <article
      className="rounded-2xl border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-[#5ED4D2]/60 hover:shadow-2xl hover:shadow-cyan-950/15 group"
      style={{
        borderColor: TOKENS.surfaceLine,
        background: TOKENS.surface,
      }}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="p-7 sm:p-8">
        <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b" style={{ borderColor: TOKENS.surfaceLine }}>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2.5 py-0.5 rounded border" style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.cyan, background: "rgba(94, 212, 210, 0.05)" }}>
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#565F73]">
              {project.type}
            </span>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1.5 rounded-lg border transition-all duration-200 hover:border-[#FF8A3D] hover:text-[#FF8A3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
            style={{
              borderColor: TOKENS.surfaceLine,
              color: TOKENS.ink,
              background: TOKENS.bgAlt,
            }}
          >
            <span>Live Demo</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        <h3
          id={`${project.id}-title`}
          className="text-2xl font-semibold tracking-tight group-hover:text-[#5ED4D2] transition-colors"
          style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {project.name}
          {project.branding && project.branding !== project.name && (
            <span className="ml-2 text-sm font-normal text-[#8B93A7] font-mono">
              ({project.branding})
            </span>
          )}
        </h3>

        <p className="mt-2 text-sm sm:text-base font-medium text-[#E7E9EE] leading-snug">
          {project.tagline}
        </p>

        <p className="mt-4 text-sm text-[#8B93A7] leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-5 p-4 rounded-xl border" style={{ borderColor: TOKENS.surfaceLine, background: "rgba(16, 20, 28, 0.6)" }}>
          <div className="font-mono text-[11px] uppercase tracking-wider mb-1.5 text-[#5ED4D2] font-medium">
            Engineering Scope & Contribution
          </div>
          <p className="text-xs sm:text-sm text-[#8B93A7] leading-relaxed">
            {project.contribution}
          </p>
        </div>

        <div className="mt-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#565F73] mb-2.5">
            Key Implemented Features
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-[#8B93A7]">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#FF8A3D] font-mono text-xs mt-0.5">▹</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-7 sm:p-8 pt-0 mt-2">
        <div className="pt-4 border-t flex flex-wrap gap-1.5" style={{ borderColor: TOKENS.surfaceLine }}>
          {project.stack.map((item) => (
            <span
              key={item}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md border"
              style={{
                borderColor: TOKENS.surfaceLine,
                color: TOKENS.inkMute,
                background: TOKENS.bgAlt,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   PROJECTS SECTION (Filter Bar + HALO + Code Campus + Blogify)
   ──────────────────────────────────────────────────────────────────────── */
function Projects() {
  const [filter, setFilter] = useState("All");

  const filterTabs = [
    { id: "All", label: "All Projects (3)" },
    { id: "AI", label: "AI & Systems (1)" },
    { id: "Full Stack", label: "Full Stack Web (2)" },
  ];

  const showHalo = filter === "All" || filter === "AI";
  const showSelected = filter === "All" || filter === "Full Stack";

  return (
    <section id="work" className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Eyebrow>03 — Featured Projects</Eyebrow>
            <h2
              className="text-3xl sm:text-4xl font-semibold tracking-tight"
              style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Production systems & full-stack applications.
            </h2>
            <p className="mt-3 text-base text-[#8B93A7]">
              Real deployed applications featuring conversational AI pipelines, role-based workflows, and database-backed architectures.
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 p-1.5 rounded-xl border self-start md:self-auto"
            style={{
              borderColor: TOKENS.surfaceLine,
              background: TOKENS.surface,
            }}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] ${
                    isActive
                      ? "bg-[#232A38] text-[#FF8A3D] shadow-sm"
                      : "text-[#8B93A7] hover:text-[#E7E9EE]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* HALO Flagship */}
        {showHalo && (
          <div className="mb-12 transition-opacity duration-300">
            <HaloCaseStudy />
          </div>
        )}

        {/* Code Campus & Blogify */}
        {showSelected && (
          <div>
            {filter === "All" && (
              <div className="flex items-center gap-3 mb-6 pt-4">
                <span className="font-mono text-xs text-[#565F73] uppercase tracking-wider">
                  Full-Stack Product Showcases
                </span>
                <div className="flex-1 h-px bg-[#232A38]" />
              </div>
            )}
            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.selected.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   TECHNICAL COMPETENCIES (Grouped logically without artificial percentages)
   ──────────────────────────────────────────────────────────────────────── */
function TechStack() {
  return (
    <section id="skills" className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.bgAlt }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="04 — Technical Competencies"
          title="Technologies & engineering tools."
          sub="Structured by system tier — from conversational layers and frontend clients down to backend APIs, schemas, and cloud deployment."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#5ED4D2]/40"
              style={{
                borderColor: TOKENS.surfaceLine,
                background: TOKENS.surface,
              }}
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b" style={{ borderColor: TOKENS.surfaceLine }}>
                  <h3 className="font-mono text-xs uppercase tracking-wider font-semibold" style={{ color: TOKENS.cyan }}>
                    {group.category}
                  </h3>
                  <span className="text-[10px] font-mono text-[#565F73]">
                    {group.items.length} tools
                  </span>
                </div>

                <p className="text-xs text-[#8B93A7] mb-5">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-3 py-1.5 rounded-lg border transition-colors hover:border-[#FF8A3D]/50 hover:text-[#E7E9EE]"
                      style={{
                        borderColor: TOKENS.surfaceLine,
                        color: TOKENS.ink,
                        background: "rgba(11, 14, 20, 0.7)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ACADEMIC BACKGROUND (COMSATS University Islamabad)
   ──────────────────────────────────────────────────────────────────────── */
function Education() {
  return (
    <section id="education" className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="05 — Academic Background"
          title="Education & engineering foundations."
        />

        <div
          className="rounded-2xl border p-8 sm:p-10 transition-all duration-300 hover:border-[#5ED4D2]/40"
          style={{
            borderColor: TOKENS.surfaceLine,
            background: TOKENS.surface,
          }}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-mono text-xs px-3 py-1 rounded-full border"
                  style={{
                    borderColor: "rgba(94, 212, 210, 0.3)",
                    color: TOKENS.cyan,
                    background: "rgba(94, 212, 210, 0.08)",
                  }}
                >
                  {EDUCATION.status}
                </span>
                <span className="font-mono text-xs text-[#8B93A7]">
                  {EDUCATION.period}
                </span>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-semibold tracking-tight"
                style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {EDUCATION.institution}
              </h3>

              <div className="text-base sm:text-lg font-mono font-medium" style={{ color: TOKENS.amber }}>
                {EDUCATION.degree}
              </div>

              <p className="text-sm sm:text-base text-[#8B93A7] leading-relaxed pt-2">
                {EDUCATION.overview}
              </p>

              <div className="pt-2 font-mono text-xs text-[#565F73]">
                {EDUCATION.graduation}
              </div>
            </div>

            <div
              className="lg:col-span-5 p-6 rounded-xl border"
              style={{
                borderColor: TOKENS.surfaceLine,
                background: TOKENS.bgAlt,
              }}
            >
              <div className="font-mono text-xs uppercase tracking-wider mb-4 pb-2 border-b" style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.ink }}>
                Core Engineering Coursework
              </div>

              <div className="flex flex-wrap gap-2">
                {EDUCATION.coreCoursework.map((course) => (
                  <span
                    key={course}
                    className="text-xs font-mono px-3 py-1.5 rounded-md border"
                    style={{
                      borderColor: TOKENS.surfaceLine,
                      color: TOKENS.inkMute,
                      background: TOKENS.surface,
                    }}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ENGINEERING METHOD
   ──────────────────────────────────────────────────────────────────────── */
function Process() {
  return (
    <section className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.bgAlt }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="06 — Engineering Method"
          title="How I approach building software."
          sub="A disciplined, contract-first approach to building resilient full-stack systems and intelligent conversational pipelines."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#FF8A3D]/40"
              style={{
                borderColor: TOKENS.surfaceLine,
                background: TOKENS.surface,
              }}
            >
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold mb-3" style={{ color: TOKENS.amber }}>
                  {step.number}
                </div>
                <h3
                  className="text-lg font-semibold tracking-tight mb-2"
                  style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-[#8B93A7] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   CONTACT SECTION (Copy to Clipboard, Mailto, GitHub, LinkedIn, Resume)
   ──────────────────────────────────────────────────────────────────────── */
function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine }}>
      <div className="max-w-4xl mx-auto text-center">
        <Eyebrow>07 — Contact</Eyebrow>

        <h2
          className="text-3xl sm:text-5xl font-semibold tracking-tight"
          style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Let's build something meaningful.
        </h2>

        <p className="mt-4 text-base sm:text-lg text-[#8B93A7] max-w-2xl mx-auto leading-relaxed">
          I'm open to full-stack engineering roles, software development internships, and projects involving conversational AI and system architecture.
        </p>

        <div className="mt-9 flex flex-wrap justify-center items-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="px-6 py-3.5 rounded-xl font-medium text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF8A3D]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] flex items-center gap-2.5"
            style={{
              background: TOKENS.amber,
              color: "#12100D",
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Email Directly
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-5 py-3.5 rounded-xl font-mono text-xs border transition-all duration-200 hover:border-[#5ED4D2] hover:text-[#5ED4D2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2] flex items-center gap-2"
            style={{
              borderColor: TOKENS.surfaceLine,
              color: TOKENS.ink,
              background: TOKENS.surface,
            }}
            aria-label="Copy email address to clipboard"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 text-[#28C840]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-[#28C840] font-semibold">Copied: {PROFILE.email}</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-[#8B93A7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                <span>Copy Email Address</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3.5 rounded-xl font-mono text-xs border transition-all duration-200 hover:border-[#FF8A3D] focus:outline-none focus-visible:ring-2"
            style={{
              borderColor: TOKENS.surfaceLine,
              color: TOKENS.inkMute,
              background: TOKENS.surface,
            }}
          >
            Resume (PDF) ↗
          </a>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-4 max-w-xl mx-auto text-left">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-xl border transition-all duration-200 hover:border-[#5ED4D2] hover:bg-[#151A24] flex items-center justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2]"
            style={{
              borderColor: TOKENS.surfaceLine,
              background: "rgba(21, 26, 36, 0.5)",
            }}
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 rounded-lg bg-[#0B0E14] border border-[#232A38] text-[#E7E9EE] group-hover:text-[#5ED4D2] transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#E7E9EE] group-hover:text-[#5ED4D2] transition-colors">
                  GitHub
                </div>
                <div className="font-mono text-xs text-[#8B93A7]">
                  @shahidnabi-exe
                </div>
              </div>
            </div>
            <span className="text-[#8B93A7] group-hover:text-[#5ED4D2] transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-xl border transition-all duration-200 hover:border-[#5ED4D2] hover:bg-[#151A24] flex items-center justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED4D2]"
            style={{
              borderColor: TOKENS.surfaceLine,
              background: "rgba(21, 26, 36, 0.5)",
            }}
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 rounded-lg bg-[#0B0E14] border border-[#232A38] text-[#E7E9EE] group-hover:text-[#5ED4D2] transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#E7E9EE] group-hover:text-[#5ED4D2] transition-colors">
                  LinkedIn
                </div>
                <div className="font-mono text-xs text-[#8B93A7]">
                  Shahid Nabi
                </div>
              </div>
            </div>
            <span className="text-[#8B93A7] group-hover:text-[#5ED4D2] transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   FOOTER
   ──────────────────────────────────────────────────────────────────────── */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.bgAlt }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-mono text-sm font-semibold tracking-tight" style={{ color: TOKENS.ink }}>
            {PROFILE.name}
          </div>
          <div className="text-xs mt-1 text-[#8B93A7]">
            {PROFILE.title} — Building intelligent software for the modern web.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#8B93A7]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E7E9EE] transition-colors focus:outline-none focus-visible:ring-1"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E7E9EE] transition-colors focus:outline-none focus-visible:ring-1"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#E7E9EE] transition-colors focus:outline-none focus-visible:ring-1"
          >
            Email
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FF8A3D] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-1"
          >
            Resume (PDF)
          </a>
        </div>

        <div className="text-xs font-mono text-[#565F73]">
          © {currentYear} {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ROOT PORTFOLIO
   ──────────────────────────────────────────────────────────────────────── */
export default function Portfolio() {
  return (
    <div id="top" className="min-h-screen bg-[#0B0E14] text-[#E7E9EE] selection:bg-[#FF8A3D]/25 selection:text-[#FF8A3D]">
      <style>{`
        * { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        html { scroll-behavior: smooth; }
        a:focus-visible, button:focus-visible { outline: 2px solid ${TOKENS.cyan}; outline-offset: 2px; }
      `}</style>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Education />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}