import React, { useEffect, useRef, useState } from "react";

/* ────────────────────────────────────────────────────────────────────────
   DESIGN TOKENS
   Console / blueprint concept: graphite console background, amber signal
   (terminal-inspired, ties to "systems" identity) + cool cyan secondary
   for data/links. Space Grotesk for display, IBM Plex Mono for data/labels
   (justified — this person's actual domain is NLU/dialogue systems), Inter
   for body copy.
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
   CONTENT — edit here, not in the components below
   ──────────────────────────────────────────────────────────────────────── */
const PROFILE = {
  name: "Shahid Nabi",
  role: "Software Developer",
  statement: "Building intelligent software for the modern web.",
  sub: "Full-stack systems with AI woven into the core, not bolted on — from conversational interfaces down to the databases underneath.",
  email: "[PLACEHOLDER — ADD EMAIL]",
  github: "[PLACEHOLDER — ADD GITHUB URL]",
  linkedin: "[PLACEHOLDER — ADD LINKEDIN URL]",
  resume: "[PLACEHOLDER — ADD RESUME URL]",
};

const STACK = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "Vite"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "Data",
    items: ["MongoDB", "PostgreSQL", "Oracle Database"],
  },
  {
    label: "Cloud & Infra",
    items: ["AWS", "Docker", "Git", "GitHub", "Vercel"],
  },
  {
    label: "Engineering",
    items: ["C++", "Python", "Data Structures & Algorithms", "OOP", "Software Architecture", "Operating Systems"],
  },
  {
    label: "AI",
    items: ["Conversational AI", "NLP / Intent Classification", "Named Entity Recognition", "Genetic Algorithms", "Ant Colony Optimization"],
  },
];

const HALO_PIPELINE = [
  { id: "input", label: "User Message", detail: "Text or voice, English/Urdu code-mixed input accepted as-is." },
  { id: "nlu", label: "NLU", detail: "Parses raw input into a structured representation for the dialogue layer." },
  { id: "intent", label: "Intent + Entities", detail: "Intent classification and Named Entity Recognition extract what the user wants and the specifics (date, time, doctor)." },
  { id: "dm", label: "Dialogue Manager", detail: "Finite-state dialogue management tracks conversation state across turns — booking, rescheduling, cancelling." },
  { id: "appt", label: "Appointment System", detail: "Business logic resolves the request against real appointment rules and slot constraints." },
  { id: "db", label: "Database / API", detail: "Reads and writes appointment records." },
  { id: "response", label: "Response", detail: "A generated reply is returned to the user, closing the conversational loop." },
];

const PROJECTS = {
  featured: {
    name: "HALO",
    tagline: "AI-driven hospital appointment management system",
    problem:
      "Booking, rescheduling, and cancelling hospital appointments typically means navigating rigid forms or phone queues — slow for patients and staff alike.",
    solution:
      "HALO lets patients book, reschedule, cancel, and check appointment availability through natural conversation — by text or voice, including English/Urdu code-mixed input — instead of clicking through forms.",
    architecture:
      "A conversational pipeline: incoming messages pass through an NLU layer for intent classification and entity extraction, a finite-state dialogue manager tracks context across turns, and the resolved request hits the appointment system and database before a response is generated.",
    technology:
      "Next.js and TypeScript for the application layer, PostgreSQL on Neon for the database, Docker for containerized, reproducible environments, and AWS for deployment — chosen to keep the conversational AI layer decoupled from the appointment system it drives.",
    challenge:
      "Handling code-mixed English/Urdu input reliably in intent classification and entity extraction, and keeping dialogue state consistent across multi-turn conversations (e.g. a user changing their mind mid-booking).",
    result:
      "A working conversational booking experience that replaces multi-step forms with a single natural-language interaction.",
    stack: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "Docker", "AWS", "Conversational AI", "NLU"],
    category: "AI",
    team: "Team project — built with a teammate.",
    github: "[PLACEHOLDER — ADD REPO URL]",
    live: "[PLACEHOLDER — ADD LIVE URL]",
  },
  selected: [
    {
      name: "[PLACEHOLDER — PROJECT NAME]",
      tagline: "[PLACEHOLDER — one-line description]",
      stack: ["Next.js", "PostgreSQL", "REST APIs"],
      category: "Full Stack",
      github: "[PLACEHOLDER — ADD REPO URL]",
    },
    {
      name: "[PLACEHOLDER — PROJECT NAME]",
      tagline: "[PLACEHOLDER — one-line description]",
      stack: ["React", "Node.js", "MongoDB"],
      category: "Full Stack",
      github: "[PLACEHOLDER — ADD REPO URL]",
    },
  ],
  experiments: [
    { name: "[PLACEHOLDER]", stack: ["Python", "Genetic Algorithms"], category: "AI" },
    { name: "[PLACEHOLDER]", stack: ["C++", "DSA"], category: "Backend" },
    { name: "[PLACEHOLDER]", stack: ["React", "Vite"], category: "Frontend" },
  ],
};

const PROCESS = [
  { step: "01", title: "Understand", detail: "Define the real problem before touching a design or a database schema." },
  { step: "02", title: "Architect", detail: "Decide how the pieces talk to each other before deciding what they look like." },
  { step: "03", title: "Build", detail: "Ship working software in increments, not a single monolithic reveal." },
  { step: "04", title: "Test", detail: "Verify the system does what it claims — not just that it compiles." },
  { step: "05", title: "Deploy", detail: "Get it in front of real conditions: real data, real latency, real load." },
  { step: "06", title: "Iterate", detail: "Treat the first version as a draft the system's real usage will correct." },
];

const JOURNEY = [
  { period: "[PLACEHOLDER — YEAR]", title: "[PLACEHOLDER — Education]", detail: "[PLACEHOLDER — degree / institution]" },
  { period: "[PLACEHOLDER — YEAR]", title: "HALO — AI Appointment System", detail: "Team project — contributed to the conversational booking pipeline described above." },
  { period: "[PLACEHOLDER — YEAR]", title: "[PLACEHOLDER — Milestone]", detail: "[PLACEHOLDER — add internship, freelance work, or technical milestone]" },
];

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

/* ────────────────────────────────────────────────────────────────────────
   HOOKS
   ──────────────────────────────────────────────────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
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
  }, [threshold]);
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

/* ────────────────────────────────────────────────────────────────────────
   SMALL UI PIECES
   ──────────────────────────────────────────────────────────────────────── */
function Eyebrow({ children }) {
  return (
    <div
      className="uppercase tracking-[0.2em] text-[11px] font-mono mb-4"
      style={{ color: TOKENS.amber }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }) {
  return (
    <Reveal className="max-w-2xl mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className="text-3xl sm:text-4xl font-semibold tracking-tight"
        style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>
      {sub && (
        <p className="mt-4 text-base leading-relaxed" style={{ color: TOKENS.inkMute }}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

function Tag({ children }) {
  return (
    <span
      className="text-[11px] font-mono px-2.5 py-1 rounded-full border"
      style={{ color: TOKENS.inkMute, borderColor: TOKENS.surfaceLine }}
    >
      {children}
    </span>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   HERO — signature interactive element: a live "system trace" panel that
   mirrors the HALO pipeline, cycling through pipeline stages so the very
   first thing a visitor sees is the shape of real systems work, not a
   decorative illustration.
   ──────────────────────────────────────────────────────────────────────── */
function SystemTrace() {
  const stages = ["message.received", "nlu.parse", "intent.classify", "dialogue.resolve", "db.write", "response.sent"];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.surface }}
      role="img"
      aria-label="Animated diagram showing a message moving through a conversational-AI pipeline: received, parsed by NLU, classified, resolved by the dialogue manager, written to the database, and returned as a response."
    >
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: TOKENS.surfaceLine }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
        <span className="ml-3 font-mono text-[11px]" style={{ color: TOKENS.inkFaint }}>
          system-trace — halo/pipeline
        </span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-relaxed">
        {stages.map((s, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <div key={s} className="flex items-center gap-3 py-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{
                  background: isActive ? TOKENS.amber : isDone ? TOKENS.cyan : TOKENS.surfaceLine,
                  boxShadow: isActive ? `0 0 8px ${TOKENS.amber}` : "none",
                  transition: "background 0.3s ease",
                }}
              />
              <span style={{ color: isActive ? TOKENS.ink : isDone ? TOKENS.inkMute : TOKENS.inkFaint }}>
                {s}
              </span>
              {isActive && (
                <span className="text-[11px]" style={{ color: TOKENS.amber }}>
                  ●
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="min-h-[92vh] flex items-center pt-28 pb-16 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center w-full">
        <div>
          <Eyebrow>{PROFILE.role}</Eyebrow>
          <h1
            className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05]"
            style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {PROFILE.statement}
          </h1>
          <p className="mt-6 text-lg leading-relaxed max-w-lg" style={{ color: TOKENS.inkMute }}>
            {PROFILE.sub}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="px-6 py-3 rounded-lg font-medium text-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ background: TOKENS.amber, color: "#12100D", "--tw-ring-color": TOKENS.amber, "--tw-ring-offset-color": TOKENS.bg }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg font-medium text-sm border transition-colors hover:border-[#5ED4D2] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.ink, "--tw-ring-color": TOKENS.cyan, "--tw-ring-offset-color": TOKENS.bg }}
            >
              Let's Connect
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 font-mono text-[12px]" style={{ color: TOKENS.inkFaint }}>
            <span>full-stack</span>
            <span aria-hidden="true">·</span>
            <span>ai-assisted systems</span>
            <span aria-hidden="true">·</span>
            <span>cloud-deployed</span>
          </div>
        </div>
        <Reveal>
          <SystemTrace />
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   NAVIGATION
   ──────────────────────────────────────────────────────────────────────── */
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b"
      style={{ background: "rgba(11,14,20,0.75)", borderColor: TOKENS.surfaceLine }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 sm:px-10 py-4">
        <a
          href="#top"
          className="font-mono text-sm tracking-tight focus:outline-none focus-visible:ring-2 rounded"
          style={{ color: TOKENS.ink }}
        >
          {PROFILE.name}
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm transition-colors focus:outline-none focus-visible:ring-2 rounded"
              style={{ color: TOKENS.inkMute }}
              onMouseEnter={(e) => (e.currentTarget.style.color = TOKENS.ink)}
              onMouseLeave={(e) => (e.currentTarget.style.color = TOKENS.inkMute)}
            >
              {n.label}
            </a>
          ))}
          {PROFILE.resume && !PROFILE.resume.startsWith("[PLACEHOLDER") && (
            <a
              href={PROFILE.resume}
              className="text-sm px-4 py-1.5 rounded-md border"
              style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.ink }}
            >
              Resume
            </a>
          )}
        </nav>
        <button
          className="md:hidden text-sm font-mono px-3 py-1.5 rounded border focus:outline-none focus-visible:ring-2"
          style={{ borderColor: TOKENS.surfaceLine, color: TOKENS.ink }}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "close" : "menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm"
              style={{ color: TOKENS.inkMute }}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ABOUT
   ──────────────────────────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-14">
        <SectionHeading eyebrow="01 — About" title="How I build" />
        <Reveal delay={100} className="max-w-2xl">
          <p className="text-lg leading-relaxed" style={{ color: TOKENS.ink }}>
            I like building software that does something real — not demos that only work in a
            controlled environment. That usually means going past the interface: understanding
            the data model, the API contracts, and the deployment story before I decide what a
            screen looks like.
          </p>
          <p className="mt-5 text-base leading-relaxed" style={{ color: TOKENS.inkMute }}>
            AI is a working part of that toolkit, not a headline feature. On HALO, a team project,
            that meant intent classification and dialogue management sitting alongside ordinary
            CRUD and infrastructure work — the conversational layer only matters if the
            appointment system underneath it is solid.
          </p>
          <p className="mt-5 text-base leading-relaxed" style={{ color: TOKENS.inkMute }}>
            I care about the same things whether I'm working on a database schema or a genetic
            algorithm: is the system correct, is it explainable, and can someone other than me
            maintain it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   TECHNICAL IDENTITY
   ──────────────────────────────────────────────────────────────────────── */
function Stack() {
  return (
    <section id="stack" className="py-28 px-6 sm:px-10" style={{ background: TOKENS.bgAlt }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="02 — Technical Identity"
          title="What I build with"
          sub="Grouped by where each piece sits in a system, not ranked by an invented proficiency score."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STACK.map((group, i) => (
            <Reveal key={group.label} delay={i * 60}>
              <div
                className="rounded-xl border p-6 h-full"
                style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.surface }}
              >
                <div
                  className="font-mono text-[11px] uppercase tracking-[0.15em] mb-4"
                  style={{ color: TOKENS.cyan }}
                >
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((it) => (
                    <Tag key={it}>{it}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   HALO — featured case study with interactive architecture diagram
   ──────────────────────────────────────────────────────────────────────── */
function HaloCaseStudy() {
  const [activeNode, setActiveNode] = useState(HALO_PIPELINE[0].id);
  const active = HALO_PIPELINE.find((n) => n.id === activeNode);

  return (
    <Reveal>
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.surface }}
      >
        <div className="p-8 sm:p-10 border-b" style={{ borderColor: TOKENS.surfaceLine }}>
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-[11px] px-2 py-1 rounded" style={{ background: "rgba(255,138,61,0.12)", color: TOKENS.amber }}>
              FEATURED
            </span>
            <span className="font-mono text-[11px]" style={{ color: TOKENS.inkFaint }}>
              {PROJECTS.featured.category}
            </span>
          </div>
          <h3
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {PROJECTS.featured.name}
          </h3>
          <p className="mt-2 text-base" style={{ color: TOKENS.inkMute }}>
            {PROJECTS.featured.tagline}
          </p>
          {PROJECTS.featured.team && (
            <p className="mt-1 font-mono text-[12px]" style={{ color: TOKENS.inkFaint }}>
              {PROJECTS.featured.team}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {PROJECTS.featured.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-0">
          <div className="p-8 sm:p-10 grid gap-6">
            {[
              ["Problem", PROJECTS.featured.problem],
              ["Solution", PROJECTS.featured.solution],
              ["Engineering challenge", PROJECTS.featured.challenge],
              ["Result", PROJECTS.featured.result],
            ].map(([label, text]) => (
              <div key={label}>
                <div className="font-mono text-[11px] uppercase tracking-[0.15em] mb-1.5" style={{ color: TOKENS.cyan }}>
                  {label}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: TOKENS.inkMute }}>
                  {text}
                </p>
              </div>
            ))}
          </div>

          <div className="p-8 sm:p-10 border-t lg:border-t-0 lg:border-l" style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.bgAlt }}>
            <div className="font-mono text-[11px] uppercase tracking-[0.15em] mb-1.5" style={{ color: TOKENS.cyan }}>
              Architecture
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: TOKENS.inkMute }}>
              {PROJECTS.featured.architecture}
            </p>

            <div role="list" aria-label="HALO pipeline stages, select a stage to see detail">
              {HALO_PIPELINE.map((node, i) => (
                <React.Fragment key={node.id}>
                  <button
                    role="listitem"
                    onClick={() => setActiveNode(node.id)}
                    onMouseEnter={() => setActiveNode(node.id)}
                    className="w-full text-left flex items-center gap-3 py-2.5 px-3 rounded-lg transition-colors focus:outline-none focus-visible:ring-2"
                    style={{
                      background: activeNode === node.id ? "rgba(94,212,210,0.08)" : "transparent",
                      "--tw-ring-color": TOKENS.cyan,
                    }}
                    aria-pressed={activeNode === node.id}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: activeNode === node.id ? TOKENS.cyan : TOKENS.surfaceLine }}
                    />
                    <span className="font-mono text-sm" style={{ color: activeNode === node.id ? TOKENS.ink : TOKENS.inkMute }}>
                      {node.label}
                    </span>
                  </button>
                  {i < HALO_PIPELINE.length - 1 && (
                    <div className="ml-[15px] h-3 w-px" style={{ background: TOKENS.surfaceLine }} aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>

            <div
              className="mt-5 p-4 rounded-lg text-sm leading-relaxed"
              style={{ background: TOKENS.surface, border: `1px solid ${TOKENS.surfaceLine}`, color: TOKENS.inkMute, minHeight: "64px" }}
            >
              {active?.detail}
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10 border-t flex flex-wrap gap-4" style={{ borderColor: TOKENS.surfaceLine }}>
          <a
            href={PROJECTS.featured.github}
            className="font-mono text-sm underline underline-offset-4"
            style={{ color: TOKENS.inkMute }}
          >
            {PROJECTS.featured.github}
          </a>
        </div>
      </div>
    </Reveal>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   SELECTED WORK + EXPERIMENTS
   ──────────────────────────────────────────────────────────────────────── */
function ProjectCard({ project, size = "md" }) {
  return (
    <div
      className="rounded-xl border p-6 h-full flex flex-col justify-between transition-colors hover:border-[#5ED4D2]"
      style={{ borderColor: TOKENS.surfaceLine, background: TOKENS.surface }}
    >
      <div>
        <div className="font-mono text-[11px] mb-3" style={{ color: TOKENS.inkFaint }}>
          {project.category}
        </div>
        <h4 className="text-lg font-semibold" style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}>
          {project.name}
        </h4>
        {project.tagline && (
          <p className="mt-2 text-sm leading-relaxed" style={{ color: TOKENS.inkMute }}>
            {project.tagline}
          </p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </div>
  );
}

function Work() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "AI", "Full Stack", "Frontend", "Backend"];
  const allProjects = [PROJECTS.featured, ...PROJECTS.selected, ...PROJECTS.experiments];
  const filtered = filter === "All" ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="03 — Work"
          title="Selected projects"
          sub="Presented as what problem they solve and how they work — not just a stack list."
        />

        <Reveal className="mb-10">
          <HaloCaseStudy />
        </Reveal>

        <Reveal delay={100} className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="font-mono text-[12px] px-3.5 py-1.5 rounded-full border transition-colors focus:outline-none focus-visible:ring-2"
              style={{
                borderColor: filter === c ? TOKENS.amber : TOKENS.surfaceLine,
                color: filter === c ? TOKENS.amber : TOKENS.inkMute,
                "--tw-ring-color": TOKENS.amber,
              }}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered
            .filter((p) => p !== PROJECTS.featured)
            .map((p, i) => (
              <Reveal key={p.name + i} delay={i * 60}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ENGINEERING PROCESS
   ──────────────────────────────────────────────────────────────────────── */
function Process() {
  return (
    <section className="py-28 px-6 sm:px-10" style={{ background: TOKENS.bgAlt }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="04 — Process" title="How I approach a problem" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-xl overflow-hidden" style={{ background: TOKENS.surfaceLine }}>
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 60}>
              <div className="p-7 h-full" style={{ background: TOKENS.bgAlt }}>
                <div className="font-mono text-2xl mb-3" style={{ color: TOKENS.amber }}>
                  {p.step}
                </div>
                <div className="text-lg font-semibold mb-2" style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}>
                  {p.title}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: TOKENS.inkMute }}>
                  {p.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   JOURNEY
   ──────────────────────────────────────────────────────────────────────── */
function Journey() {
  return (
    <section id="journey" className="py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="05 — Journey" title="Timeline" sub="Milestones marked with [PLACEHOLDER] are waiting on real dates/details to fill in." />
        <div className="max-w-2xl">
          {JOURNEY.map((j, i) => (
            <Reveal key={j.title + i} delay={i * 80}>
              <div className="flex gap-6 pb-10 relative">
                <div className="flex flex-col items-center flex-shrink-0 w-24">
                  <span className="font-mono text-[12px]" style={{ color: TOKENS.inkFaint }}>
                    {j.period}
                  </span>
                </div>
                <div className="pl-6 border-l" style={{ borderColor: TOKENS.surfaceLine }}>
                  <div className="text-base font-semibold" style={{ color: TOKENS.ink }}>
                    {j.title}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: TOKENS.inkMute }}>
                    {j.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   CONTACT
   ──────────────────────────────────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-28 px-6 sm:px-10" style={{ background: TOKENS.bgAlt }}>
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <Eyebrow>06 — Contact</Eyebrow>
          <h2
            className="text-3xl sm:text-5xl font-semibold tracking-tight"
            style={{ color: TOKENS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Have an idea worth building?
          </h2>
          <p className="mt-5 text-base leading-relaxed" style={{ color: TOKENS.inkMute }}>
            I'm open to full-stack and AI-driven projects — reach out and let's talk through what
            you're building.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={PROFILE.email.startsWith("[PLACEHOLDER") ? "#" : `mailto:${PROFILE.email}`}
              className="px-6 py-3 rounded-lg font-medium text-sm"
              style={{ background: TOKENS.amber, color: "#12100D" }}
            >
              {PROFILE.email}
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 font-mono text-sm" style={{ color: TOKENS.inkMute }}>
            <a href={PROFILE.github.startsWith("[PLACEHOLDER") ? "#" : PROFILE.github}>{PROFILE.github}</a>
            <a href={PROFILE.linkedin.startsWith("[PLACEHOLDER") ? "#" : PROFILE.linkedin}>{PROFILE.linkedin}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   FOOTER
   ──────────────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-10 px-6 sm:px-10 border-t" style={{ borderColor: TOKENS.surfaceLine }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-mono text-sm" style={{ color: TOKENS.ink }}>
            {PROFILE.name}
          </div>
          <div className="text-[12px] mt-0.5" style={{ color: TOKENS.inkFaint }}>
            Software developer — full-stack + AI systems
          </div>
        </div>
        <div className="flex gap-6 font-mono text-[12px]" style={{ color: TOKENS.inkFaint }}>
          <a href={PROFILE.github.startsWith("[PLACEHOLDER") ? "#" : PROFILE.github}>GitHub</a>
          <a href={PROFILE.linkedin.startsWith("[PLACEHOLDER") ? "#" : PROFILE.linkedin}>LinkedIn</a>
        </div>
        <div className="text-[12px]" style={{ color: TOKENS.inkFaint }}>
          © {new Date().getFullYear()} {PROFILE.name}
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   ROOT
   ──────────────────────────────────────────────────────────────────────── */
export default function Portfolio() {
  return (
    <div id="top" style={{ background: TOKENS.bg, color: TOKENS.ink, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { font-family: 'Inter', sans-serif; }
        html { scroll-behavior: smooth; }
        a:focus-visible, button:focus-visible { outline: 2px solid ${TOKENS.cyan}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
      <Nav />
      <main>
        <Hero />
        <About />
        <Stack />
        <Work />
        <Process />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}