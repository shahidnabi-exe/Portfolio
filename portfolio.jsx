import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, useParams, Navigate } from "react-router-dom";

/* ───────────── TOKENS ───────────── */
const T = {
  bg: "#0B0E14",
  bgAlt: "#10141C",
  surface: "#151A24",
  line: "#232A38",
  ink: "#E7E9EE",
  mute: "#8B93A7",
  faint: "#565F73",
  amber: "#FF8A3D",
  cyan: "#5ED4D2",
};
const display = { fontFamily: "'Space Grotesk', sans-serif" };
const mono = { fontFamily: "'IBM Plex Mono', monospace" };

/* ───────────── CONTENT (edit here) ───────────── */
const PHOTO = "/professional-pic.jpg";

const PROFILE = {
  name: "Shahid Nabi",
  email: "shahidnabi041@gmail.com",
  github: "https://github.com/shahidnabi-exe",
  linkedin: "", // TODO: add LinkedIn URL
  resume: "/resume.pdf", // file lives in /public
  linkedin: "https://www.linkedin.com/in/shahid-nabi-57b341258/",
};

const NAV = [
  { hash: "home", label: "Home" },
  { hash: "about", label: "About" },
  { hash: "projects", label: "Projects" },
  { hash: "experience", label: "Experience" },
  { hash: "contact", label: "Contact" },
];

/* Images sit directly in /public, so no folder prefix.
   If you later move them into /public/projects, change this to "/projects". */
const IMG_DIR = "";

/* Anything in [BRACKETS] is for you to replace. */
const PROJECTS = [
  {
    slug: "halo",
    name: "HALO",
    full: "Hospital AI Liaison & Operations",
    desc: "Final Year Project, built with Ihtisham Ul Islam. A multi-tenant AI assistant for hospitals: patients chat by text or voice, in English or Urdu, to ask questions and manage appointments.",
    overview:
      "HALO is a multi-tenant SaaS platform for AI-driven hospital appointment management, aimed at Pakistani hospitals. Patients talk to it naturally, by text or voice, in English, Urdu or a mix of both, instead of filling in forms or waiting on a phone line.",
    features: [
      "Book, reschedule and cancel appointments through conversation",
      "Check appointment availability",
      "English / Urdu code-mixed input",
      "Voice, web chat and telephony channels",
      "Embeddable white-label chat widget",
      "Multi-tenant: each hospital is a separate tenant",
    ],
    how: [
      ["User message", "Text or voice, English / Urdu"],
      ["NLU", "Intent classification + named entity recognition"],
      ["Dialogue manager", "Finite-state, tracks multi-turn context"],
      ["Appointment system", "Slot lookup and booking logic"],
      ["Database", "PostgreSQL on Neon"],
      ["Response", "Sent back to the patient"],
    ],
    role: "[ADD: what you personally built on HALO — your teammate's part is separate]",
    challenges: "[ADD: 1–2 real technical challenges, e.g. handling Urdu/English mixed input]",
    status: "Final Year Project (active)",
    tags: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "Docker", "AWS", "NLU"],
    image: `${IMG_DIR}/halo-card.png`,
    hero: `${IMG_DIR}/halo-hero.png`,
    github: "", // TODO
    live: "https://halo-fyp.vercel.app",
  },
  {
    slug: "blogify",
    name: "Blogify",
    desc: "Full-stack blogging platform with authentication, post management and image uploads.",
    overview:
      "Blogify is a deployed MERN blogging platform where users sign up, write and manage posts, comment, and upload images.",
    features: [
      "JWT authentication",
      "Create, read, update and delete posts",
      "Comment system",
      "Image uploads via Cloudinary",
      "Redux for client state",
    ],
    how: [],
    role: "[ADD: what you built — likely the full stack, confirm]",
    challenges: "[ADD: 1–2 real challenges, e.g. auth flow or image upload handling]",
    status: "Deployed",
    tags: ["React", "Redux", "Node.js", "Express", "MongoDB", "Cloudinary"],
    image: `${IMG_DIR}/blogify-card.png`,
    hero: `${IMG_DIR}/blogify-hero.png`,
    github: "", // TODO
    live: "https://blogifybyshahid.vercel.app",
  },
  {
    slug: "code-campus",
    name: "Code Campus",
    desc: "MERN learning management system with courses, student registration, authentication and enrollment.",
    overview:
      "Code Campus is a MERN learning management system covering course management, student registration, authentication and enrollment. It is still in progress.",
    features: [
      "Course management",
      "Student registration",
      "Authentication",
      "Course enrollment",
    ],
    how: [],
    role: "[ADD: what you built]",
    challenges: "[ADD: 1–2 real challenges]",
    status: "In progress",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    image: `${IMG_DIR}/code-campus-card.png`,
    hero: `${IMG_DIR}/code-campus-hero.png`,
    github: "", // TODO
    live: "https://codecampusbyshahid.vercel.app",
  },
];

const SKILLS = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { label: "Databases", items: ["MongoDB", "PostgreSQL"] },
  { label: "Languages", items: ["C++", "Python", "TypeScript", "JavaScript"] },
  { label: "Tools", items: ["Git", "GitHub", "Docker", "AWS", "Vercel"] },
];

const EXPERIENCE = [
  {
    company: "NCAI",
    role: "Frontend Developer Intern",
    period: "Sep 2025 – Oct 2025",
    detail:
      "Built responsive, reusable React components from design requirements. Focused on usability, accessibility and consistency across screen sizes.",
  },
  {
    company: "Digital Pine",
    role: "Backend Developer Intern",
    period: "Jul 2025 – Sep 2025",
    detail:
      "Built RESTful APIs with Node.js and Express.js, designed MongoDB schemas, and implemented JWT and cookie-based authentication.",
  },
  {
    company: "Evotech",
    role: "Frontend Developer Intern (Remote)",
    period: "Jul 2025 – Sep 2025",
    detail:
      "Built component-based, responsive user interfaces in an existing codebase, turning application requirements into working frontend features.",
  },

];

const EDUCATION = {
  school: "COMSATS University Islamabad",
  degree: "BS Software Engineering",
  period: "Feb 2023 – Expected Jan 2027",
};

const ACHIEVEMENTS = [
  {
    title: "Zindigi Prize 2026",
    detail: "1st Runner-Up, COMSATS Islamabad campus round. Competed in the Islamabad Regional Round at HITEC University, Taxila.",
  },
];

/* ───────────── HELPERS ───────────── */
const linkOk = (u) => !!u && u.length > 0;

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateY(14px)",
        transition: `opacity .5s ease ${delay}ms, transform .5s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Section({ id, label, title, children, alt }) {
  return (
    <section id={id} className="py-24 px-6 sm:px-10" style={{ background: alt ? T.bgAlt : "transparent" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-12">
          <div className="text-[11px] uppercase tracking-[0.2em] mb-3" style={{ ...mono, color: T.amber }}>
            {label}
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight" style={{ ...display, color: T.ink }}>
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

const Tag = ({ children }) => (
  <span className="text-[11px] px-2.5 py-1 rounded-full border" style={{ ...mono, color: T.mute, borderColor: T.line }}>
    {children}
  </span>
);

function IconLink({ href, label, children }) {
  if (!linkOk(href)) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="p-2 rounded-md transition-colors"
      style={{ color: T.mute }}
      onMouseEnter={(e) => (e.currentTarget.style.color = T.ink)}
      onMouseLeave={(e) => (e.currentTarget.style.color = T.mute)}
    >
      {children}
    </a>
  );
}

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.1V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4V9.75Z" />
  </svg>
);

/* Scroll to hash on the home page, or to top on a new route */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

/* ───────────── NAV ───────────── */
function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.hash);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  const current = onHome ? active : pathname.startsWith("/projects") ? "projects" : "";

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b"
      style={{ background: "rgba(11,14,20,.8)", borderColor: T.line }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 sm:px-10 h-16">
        <Link to="/" className="text-sm" style={{ ...mono, color: T.ink }}>
          shahid<span style={{ color: T.amber }}>.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.hash}
              to={n.hash === "home" ? "/" : `/#${n.hash}`}
              className="text-sm transition-colors"
              style={{ color: current === n.hash ? T.ink : T.mute }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-1">
          <IconLink href={PROFILE.github} label="GitHub"><GithubIcon /></IconLink>
          <IconLink href={PROFILE.linkedin} label="LinkedIn"><LinkedinIcon /></IconLink>
          {linkOk(PROFILE.resume) && (
            <a
              href={PROFILE.resume}
              download
              className="ml-3 text-sm px-4 py-1.5 rounded-md border"
              style={{ borderColor: T.line, color: T.ink }}
            >
              Resume
            </a>
          )}
        </div>

        <button
          className="md:hidden text-sm px-3 py-1.5 rounded border"
          style={{ ...mono, borderColor: T.line, color: T.ink }}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-1" aria-label="Mobile">
          {NAV.map((n) => (
            <Link
              key={n.hash}
              to={n.hash === "home" ? "/" : `/#${n.hash}`}
              onClick={() => setOpen(false)}
              className="py-3 text-base border-b"
              style={{ color: T.ink, borderColor: T.line }}
            >
              {n.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 pt-4">
            <IconLink href={PROFILE.github} label="GitHub"><GithubIcon /></IconLink>
            <IconLink href={PROFILE.linkedin} label="LinkedIn"><LinkedinIcon /></IconLink>
          </div>
        </nav>
      )}
    </header>
  );
}

/* ───────────── HERO ───────────── */
function Photo() {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border flex items-center justify-center"
      style={{ borderColor: T.line, background: T.surface }}
    >
      {failed ? (
        <span className="text-5xl" style={{ ...display, color: T.faint }} aria-hidden="true">
          SN
        </span>
      ) : (
        <img src={PHOTO} alt="Shahid Nabi" className="w-full h-full object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="min-h-[88vh] flex items-center pt-24 pb-16 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
        <div className="order-2 md:order-1">
          <div className="text-sm mb-6" style={{ ...mono, color: T.amber }}>
            Hey, I'm Shahid Nabi.
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]"
            style={{ ...display, color: T.ink }}
          >
            I build full-stack applications and intelligent software.
          </h1>
          <p className="mt-7 text-lg max-w-xl leading-relaxed" style={{ color: T.mute }}>
            Software Engineering student at COMSATS University Islamabad, building practical
            digital products with modern web technologies.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/#projects"
              className="px-6 py-3 rounded-lg text-sm font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: T.amber, color: "#12100D" }}
            >
              View Projects
            </Link>
            {linkOk(PROFILE.resume) && (
              <a
                href={PROFILE.resume}
                download
                className="px-6 py-3 rounded-lg text-sm font-medium border transition-colors hover:border-[#5ED4D2]"
                style={{ borderColor: T.line, color: T.ink }}
              >
                Download Resume
              </a>
            )}
            <div className="flex items-center gap-4">
              <IconLink href={PROFILE.github} label="GitHub"><GithubIcon size={30} /></IconLink>
              <IconLink href={PROFILE.linkedin} label="LinkedIn"><LinkedinIcon size={30} /></IconLink>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <Photo />
        </div>
      </div>
    </section>
  );
}

/* ───────────── ABOUT ───────────── */
function About() {
  return (
    <Section id="about" label="01 — About" title="About me" alt>
      <Reveal className="max-w-2xl">
        <p className="text-lg leading-relaxed" style={{ color: T.ink }}>
          I'm a final-year Software Engineering student who likes building things end to end: the
          interface, the API and the database behind it. I've worked on frontend and backend
          internships, and I'm especially interested in AI-powered applications like HALO, my final
          year project.
        </p>
        <p className="mt-5 text-base" style={{ color: T.mute }}>
          I also do graphic design and animation.
        </p>
      </Reveal>
    </Section>
  );
}

/* ───────────── PROJECTS (home list) ───────────── */
/* Shows the image; if the file is missing or fails to load, shows a placeholder instead. */
function Shot({ project, src, min = 180 }) {
  const url = src ?? project.image;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  if (url && !failed) {
    return (
      <img
        src={url}
        alt={`${project.name} cover`}
        loading="lazy"
        className="w-full h-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-2 text-center px-4"
      style={{
        background: `repeating-linear-gradient(45deg, ${T.surface}, ${T.surface} 12px, ${T.bgAlt} 12px, ${T.bgAlt} 24px)`,
        minHeight: min,
      }}
    >
      <span className="text-[11px] uppercase tracking-widest" style={{ ...mono, color: T.amber }}>
        {project.name}
      </span>
      <span className="text-xs" style={{ ...mono, color: T.faint }}>
        Image not found
      </span>
    </div>
  );
}

/* External links sit above the "stretched" card link so they stay clickable */
function ProjectLinks({ p }) {
  return (
    <div className="relative z-10 flex items-center gap-5 text-sm" style={mono}>
      {linkOk(p.live) && (
        <a href={p.live} target="_blank" rel="noreferrer" style={{ color: T.cyan }}>
          Live demo ↗
        </a>
      )}
      {linkOk(p.github) && (
        <a href={p.github} target="_blank" rel="noreferrer" style={{ color: T.mute }}>
          GitHub ↗
        </a>
      )}
    </div>
  );
}

function ViewMore() {
  return (
    <span className="text-sm" style={{ ...mono, color: T.amber }}>
      View details →
    </span>
  );
}

function Projects() {
  const [halo, ...rest] = PROJECTS;
  return (
    <Section id="projects" label="02 — Projects" title="Selected work">
      <Reveal>
        <article
          className="relative grid lg:grid-cols-[1.2fr_1fr] rounded-2xl border overflow-hidden transition-colors hover:border-[#5ED4D2]"
          style={{ borderColor: T.line, background: T.surface }}
        >
          <div className="aspect-video lg:aspect-auto">
            <Shot project={halo} min={280} />
          </div>
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <span
              className="self-start text-[11px] px-2 py-1 rounded mb-4"
              style={{ ...mono, background: "rgba(255,138,61,.12)", color: T.amber }}
            >
              FEATURED · FINAL YEAR PROJECT
            </span>
            <h3 className="text-3xl font-semibold" style={{ ...display, color: T.ink }}>
              <Link to={`/projects/${halo.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {halo.name}
              </Link>
            </h3>
            <div className="text-sm mt-1" style={{ color: T.faint }}>{halo.full}</div>
            <p className="mt-4 text-[15px] leading-relaxed" style={{ color: T.mute }}>{halo.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {halo.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
            <div className="mt-6 flex items-center gap-6">
              <ViewMore />
              <ProjectLinks p={halo} />
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <article
              className="relative rounded-2xl border overflow-hidden h-full flex flex-col transition-colors hover:border-[#5ED4D2]"
              style={{ borderColor: T.line, background: T.surface }}
            >
              <div className="aspect-video"><Shot project={p} /></div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold" style={{ ...display, color: T.ink }}>
                    <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {p.name}
                    </Link>
                  </h3>
                  {p.status === "In progress" && (
                    <span className="text-[11px]" style={{ ...mono, color: T.faint }}>In progress</span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: T.mute }}>{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
                <div className="mt-auto pt-5 flex items-center gap-6">
                  <ViewMore />
                  <ProjectLinks p={p} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────────── SKILLS ───────────── */
function Skills() {
  return (
    <Section id="skills" label="03 — Skills" title="What I work with" alt>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-xl overflow-hidden" style={{ background: T.line }}>
        {SKILLS.map((g, i) => (
          <Reveal key={g.label} delay={i * 50}>
            <div className="p-6 h-full" style={{ background: T.bgAlt }}>
              <div className="text-[11px] uppercase tracking-[0.15em] mb-3" style={{ ...mono, color: T.cyan }}>
                {g.label}
              </div>
              <p className="text-sm leading-loose" style={{ color: T.ink }}>
                {g.items.join("  ·  ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────────── EXPERIENCE ───────────── */
function Experience() {
  return (
    <Section id="experience" label="04 — Experience" title="Internships & education">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-14">
        <div>
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.company} delay={i * 60}>
              <div className="grid sm:grid-cols-[150px_1fr] gap-x-6 gap-y-1 py-6 border-t" style={{ borderColor: T.line }}>
                <div className="text-xs pt-1" style={{ ...mono, color: T.faint }}>{e.period}</div>
                <div>
                  <div className="text-lg font-semibold" style={{ ...display, color: T.ink }}>{e.company}</div>
                  <div className="text-sm" style={{ color: T.cyan }}>{e.role}</div>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: T.mute }}>{e.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-10 content-start">
          <Reveal>
            <div className="text-[11px] uppercase tracking-[0.15em] mb-3" style={{ ...mono, color: T.amber }}>Education</div>
            <div className="text-lg font-semibold" style={{ ...display, color: T.ink }}>{EDUCATION.school}</div>
            <div className="text-sm mt-1" style={{ color: T.mute }}>{EDUCATION.degree}</div>
            <div className="text-xs mt-1" style={{ ...mono, color: T.faint }}>{EDUCATION.period}</div>
          </Reveal>

          <Reveal delay={80}>
            <div className="text-[11px] uppercase tracking-[0.15em] mb-3" style={{ ...mono, color: T.amber }}>Achievements</div>
            {ACHIEVEMENTS.map((a) => (
              <div key={a.title}>
                <div className="text-lg font-semibold" style={{ ...display, color: T.ink }}>{a.title}</div>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: T.mute }}>{a.detail}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ───────────── CONTACT ───────────── */
function Contact() {
  const base =
    "h-14 w-full rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2.5 border transition-all duration-200 hover:-translate-y-0.5";
  const outline = `${base} hover:border-[#5ED4D2] hover:bg-[#151A24]`;
  const filled = `${base} border-transparent hover:brightness-110`;

  return (
    <section id="contact" className="py-28 px-6 sm:px-10" style={{ background: T.bgAlt }}>
      <Reveal className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight" style={{ ...display, color: T.ink }}>
          Have an idea or opportunity? Let's connect.
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          {linkOk(PROFILE.github) && (
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className={outline}
              style={{ borderColor: T.line, color: T.ink }}
            >
              <GithubIcon /> GitHub
            </a>
          )}
          {linkOk(PROFILE.linkedin) && (
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className={outline}
              style={{ borderColor: T.line, color: T.ink }}
            >
              <LinkedinIcon /> LinkedIn
            </a>
          )}
          <a
            href={`mailto:${PROFILE.email}`}
            className={filled}
            style={{ background: T.amber, color: "#12100D" }}
          >
            {PROFILE.email}
          </a>
          {linkOk(PROFILE.resume) && (
            <a
              href={PROFILE.resume}
              download
              className={outline}
              style={{ borderColor: T.line, color: T.ink }}
            >
              Download Resume
            </a>
          )}
        </div>
      </Reveal>
    </section>
  );
}
function Footer() {
  return (
    <footer className="py-8 px-6 sm:px-10 border-t" style={{ borderColor: T.line }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-2 text-xs" style={{ ...mono, color: T.faint }}>
        <span>© {new Date().getFullYear()} Shahid Nabi</span>
        <span>Built with React + Tailwind</span>
      </div>
    </footer>
  );
}

/* ───────────── PAGES ───────────── */
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}

function DetailBlock({ title, children }) {
  return (
    <Reveal className="mt-14">
      <h2 className="text-[11px] uppercase tracking-[0.2em] mb-4" style={{ ...mono, color: T.amber }}>
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/" replace />;

  const p = PROJECTS[index];
  const how = p.how || [];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="pt-28 pb-24 px-6 sm:px-10">
      <div className="max-w-4xl mx-auto">
        <Link to="/#projects" className="text-sm" style={{ ...mono, color: T.mute }}>
          ← All projects
        </Link>

        <header className="mt-8">
          <div className="text-[11px] uppercase tracking-[0.2em] mb-3" style={{ ...mono, color: T.amber }}>
            {p.status}
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight" style={{ ...display, color: T.ink }}>
            {p.name}
          </h1>
          {p.full && <div className="mt-2 text-base" style={{ color: T.faint }}>{p.full}</div>}
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <div className="mt-6"><ProjectLinks p={p} /></div>
        </header>

        <div className="mt-10 aspect-video rounded-2xl overflow-hidden border" style={{ borderColor: T.line }}>
          <Shot project={p} src={p.hero} min={300} />
        </div>

        <DetailBlock title="Overview">
          <p className="text-lg leading-relaxed" style={{ color: T.ink }}>{p.overview}</p>
        </DetailBlock>

        <DetailBlock title="Key features">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] leading-relaxed" style={{ color: T.mute }}>
                <span style={{ color: T.cyan }} aria-hidden="true">▸</span>
                {f}
              </li>
            ))}
          </ul>
        </DetailBlock>

        {how.length > 0 && (
          <DetailBlock title="How it works">
            <ol className="rounded-xl border overflow-hidden" style={{ borderColor: T.line }}>
              {how.map(([step, note], i) => (
                <li
                  key={step}
                  className="flex items-baseline gap-4 px-5 py-3.5 border-t first:border-t-0"
                  style={{ borderColor: T.line, background: T.surface }}
                >
                  <span className="text-xs w-5" style={{ ...mono, color: T.amber }}>{i + 1}</span>
                  <span className="font-medium w-44 shrink-0" style={{ ...display, color: T.ink }}>{step}</span>
                  <span className="text-sm" style={{ color: T.mute }}>{note}</span>
                </li>
              ))}
            </ol>
          </DetailBlock>
        )}

        <DetailBlock title="My role">
          <p className="text-[15px] leading-relaxed" style={{ color: T.mute }}>{p.role}</p>
        </DetailBlock>

        <DetailBlock title="Challenges">
          <p className="text-[15px] leading-relaxed" style={{ color: T.mute }}>{p.challenges}</p>
        </DetailBlock>

        <div className="mt-20 pt-8 border-t flex items-center justify-between" style={{ borderColor: T.line }}>
          <span className="text-xs" style={{ ...mono, color: T.faint }}>Next project</span>
          <Link
            to={`/projects/${next.slug}`}
            className="text-xl font-semibold"
            style={{ ...display, color: T.ink }}
          >
            {next.name} →
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ───────────── ROOT ───────────── */
export default function Portfolio() {
  return (
    <BrowserRouter>
      <div style={{ background: T.bg, color: T.ink, minHeight: "100vh" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
          html { scroll-behavior: smooth; scroll-padding-top: 72px; }
          body { font-family: 'Inter', sans-serif; margin: 0; }
          a:focus-visible, button:focus-visible { outline: 2px solid ${T.cyan}; outline-offset: 2px; }
          @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
          }
        `}</style>
        <ScrollManager />
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}