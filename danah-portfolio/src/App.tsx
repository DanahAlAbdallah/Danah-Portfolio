import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, skills, experience, education, photography } from "./data";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Layers3,
  Sparkles,
  MoveUpRight,
  Award,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const navItems = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Project", id: "project" },
  { label: "Journey", id: "journey" },
  { label: "Photography", id: "photography" },
  { label: "Contact", id: "contact" },
];
const sectionIds = ["home", ...navItems.map((n) => n.id)];

/* Smooth scroll that understands GSAP's pin-spacer, so "Project"
   always lands at the START of the horizontal section. */
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const target = el.parentElement?.classList.contains("pin-spacer")
    ? el.parentElement
    : el;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                             */
/* ------------------------------------------------------------------ */
function Navbar() {
  const [active, setActive] = useState("home");
  const [hover, setHover] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ x: 0, w: 0 });

  const progressRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const target = hover ?? active;
  const showIndicator = navItems.some((n) => n.id === target);

  const measure = useCallback(() => {
    const el = linkRefs.current[target];
    if (el && el.offsetWidth)
      setIndicator({ x: el.offsetLeft, w: el.offsetWidth });
  }, [target]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty(
        "--progress",
        String(max > 0 ? Math.min(1, y / max) : 0),
      );

      setScrolled(y > 40);
      if (y > lastY + 6 && y > 240) setHidden(true);
      else if (y < lastY - 6 || y < 240) setHidden(false);
      lastY = y;

      const probe = window.innerHeight * 0.4;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      if (max > 0 && y >= max - 4) current = "contact";
      setActive(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 900 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const go = (e: ReactMouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  const wrapClass = [
    "nav-wrap",
    scrolled && "is-scrolled",
    hidden && !menuOpen && "is-hidden",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div className="page-progress" ref={progressRef} aria-hidden="true" />
      <header className={wrapClass}>
        <div className="nav-inner">
          <div className="nav-bar">
            <a
              className="nav-brand"
              href="#home"
              onClick={(e) => go(e, "home")}
              aria-label="Danah Al-Abdallah, back to top"
            >
              <span className="brand-mark">d.</span>
              <span className="nav-name">DANAH AL-ABDALLAH</span>
            </a>

            <nav
              className="nav-links"
              aria-label="Primary"
              onMouseLeave={() => setHover(null)}
            >
              <span
                className="nav-indicator"
                aria-hidden="true"
                style={{
                  transform: `translateX(${indicator.x}px)`,
                  width: indicator.w,
                  opacity: showIndicator ? 1 : 0,
                }}
              />
              {navItems.map(({ label, id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  ref={(el) => {
                    linkRefs.current[id] = el;
                  }}
                  className={active === id ? "is-active" : undefined}
                  aria-current={active === id ? "true" : undefined}
                  onClick={(e) => go(e, id)}
                  onMouseEnter={() => setHover(id)}
                  onFocus={() => setHover(id)}
                  onBlur={() => setHover(null)}
                >
                  {label}
                </a>
              ))}
            </nav>

            <a
              className="nav-cta"
              href="#contact"
              onClick={(e) => go(e, "contact")}
            >
              Let’s talk <ArrowUpRight size={15} />
            </a>

            <button
              className="nav-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="nav-panel"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <div
            id="nav-panel"
            className={menuOpen ? "nav-panel open" : "nav-panel"}
          >
            {navItems.map(({ label, id }, i) => (
              <a
                key={id}
                href={`#${id}`}
                style={{ ["--i" as string]: i }}
                className={active === id ? "is-active" : undefined}
                onClick={(e) => go(e, id)}
              >
                <span>{label}</span>
                <ArrowUpRight size={20} />
              </a>
            ))}
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="nav-scrim" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */
function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const cleanups: Array<() => void> = [];
    const loader = root.querySelector<HTMLElement>(".loader");

    const ctx = gsap.context(() => {
      /* ---------- Intro: loader curtain → hero ---------- */
      if (reduceMotion) {
        if (loader) loader.style.display = "none";
      } else {
        document.body.style.overflow = "hidden";
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            document.body.style.overflow = "";
          },
        });
        tl.fromTo(
          ".loader-mark",
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7 },
        )
          .from(".loader-text", { opacity: 0, y: 10, duration: 0.5 }, "-=0.3")
          .to(
            ".loader",
            { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
            "+=0.45",
          )
          .set(".loader", { display: "none" })
          .from(
            ".hero h1 .line > span",
            { yPercent: 110, duration: 1.1, stagger: 0.12 },
            "-=0.45",
          )
          .from(
            ".hero-copy > *:not(h1)",
            { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 },
            "-=0.9",
          )
          .from(
            ".orb-wrap",
            { scale: 0.8, opacity: 0, rotate: -14, duration: 1.4 },
            "-=1.2",
          );

        /* ---------- Scroll reveals ---------- */
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 45, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        /* Photo parallax */
        gsap.utils.toArray<HTMLElement>(".photo-card").forEach((card) => {
          const img = card.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.18,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        /* Timeline line draws as you scroll */
        const timeline = root.querySelector<HTMLElement>(".timeline");
        if (timeline) {
          gsap.fromTo(
            timeline,
            { "--line": 0 },
            {
              "--line": 1,
              ease: "none",
              scrollTrigger: {
                trigger: timeline,
                start: "top 70%",
                end: "bottom 70%",
                scrub: true,
              },
            },
          );
          gsap.from(".timeline-marker", {
            scale: 0,
            duration: 0.5,
            ease: "back.out(2)",
            stagger: 0.15,
            scrollTrigger: { trigger: timeline, start: "top 75%", once: true },
          });
        }
      }

      /* ---------- Horizontal pinned project (desktop only; stacked on ≤900px) ---------- */
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const track = root.querySelector<HTMLElement>(".project-track");
        const section = root.querySelector<HTMLElement>(".project-section");
        if (!track || !section) return;
        const distance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
      cleanups.push(() => mm.revert());

      /* ---------- Pointer-driven polish (mouse devices only) ---------- */
      if (finePointer && !reduceMotion) {
        const hero = root.querySelector<HTMLElement>(".hero");
        const photo = root.querySelector<HTMLElement>(".hero-photo");
        if (hero && photo) {
          const px = gsap.quickTo(photo, "x", {
            duration: 0.8,
            ease: "power3.out",
          });
          const py = gsap.quickTo(photo, "y", {
            duration: 0.8,
            ease: "power3.out",
          });
          const move = (e: PointerEvent) => {
            px((e.clientX / window.innerWidth - 0.5) * 26);
            py((e.clientY / window.innerHeight - 0.5) * 26);
          };
          const leave = () => {
            px(0);
            py(0);
          };
          hero.addEventListener("pointermove", move);
          hero.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            hero.removeEventListener("pointermove", move);
            hero.removeEventListener("pointerleave", leave);
          });
        }

        document
          .querySelectorAll<HTMLElement>(
            ".button, .nav-cta, .contact-email, .back-top",
          )
          .forEach((el) => {
            const xTo = gsap.quickTo(el, "x", {
              duration: 0.5,
              ease: "power3.out",
            });
            const yTo = gsap.quickTo(el, "y", {
              duration: 0.5,
              ease: "power3.out",
            });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.25);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });

        root
          .querySelectorAll<HTMLElement>(
            ".skill-card, .timeline-item, .education-card",
          )
          .forEach((el) => {
            if (getComputedStyle(el).position === "static")
              el.style.position = "relative";
            const glow = document.createElement("span");
            glow.className = "spotlight";
            glow.setAttribute("aria-hidden", "true");
            el.appendChild(glow);
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              el.style.setProperty("--mx", `${e.clientX - r.left}px`);
              el.style.setProperty("--my", `${e.clientY - r.top}px`);
            };
            el.addEventListener("pointermove", move);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              glow.remove();
            });
          });
      }
    }, mainRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      cleanups.forEach((fn) => fn());
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div ref={mainRef}>
      <div className="loader" aria-hidden="true">
        <div className="loader-mark">d.</div>
        <span className="loader-text">LOADING PORTFOLIO</span>
      </div>

      <Navbar />

      <main>
        <section className="hero section-dark" id="home">
          <div className="hero-grain" />
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> {profile.availability}
            </p>
            <p className="hero-kicker">
              INDEPENDENT DEVELOPER / BEIRUT, LEBANON
            </p>
            <h1>
              <span className="line">
                <span>Building</span>
              </span>
              <span className="line">
                <span>
                  <em>with purpose.</em>
                </span>
              </span>
            </h1>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a
                className="button button-light"
                href="#project"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("project");
                }}
              >
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a
                className="text-link light-link"
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("about");
                }}
              >
                A little about me <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="orb-wrap">
              <div className="hero-photo">
                <img src="/images/danah.jpeg" alt="Danah Al-Abdallah" />
              </div>
              <span className="code-float code-a">{"{ }"}</span>
              <span className="code-float code-b">01 / 10</span>
              <span className="code-float code-c">{"</>"}</span>
              <span className="orb-star">✳</span>
            </div>
            <p className="art-caption">
              LOGIC MEETS CREATIVITY <span>✳</span>
            </p>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 — 06</span>
          </div>
        </section>

        <section className="intro-section section-ivory" id="about">
          <div className="section-label reveal">
            <span>01 / A LITTLE INTRODUCTION</span>
            <span>ABOUT</span>
          </div>
          <div className="intro-grid">
            <h2 className="display-heading reveal">
              I care about
              <br />
              <em>how things work</em>
              <br />
              and how they feel.
            </h2>
            <div className="intro-copy reveal">
              <p className="large-copy">
                I’m Danah, a full-stack developer who enjoys turning ideas into
                useful, welcoming digital experiences.
              </p>
              <p>
                I work across frontend and backend development, bringing
                together thoughtful interfaces, practical functionality, and
                reliable application structure. I’m especially interested in the
                details that make a product easier and more pleasant to use.
              </p>
              <p>
                For me, good development is a balance: understanding the
                problem, making considered decisions, and building something
                people can actually use.
              </p>
              <a
                className="text-link dark-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((half) => (
                <div className="marquee-half" key={half}>
                  <span>Thoughtful by design</span>
                  <i>✳</i>
                  <span>Built with care</span>
                  <i>✳</i>
                  <span>Logic meets creativity</span>
                  <i>✳</i>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-dark" id="skills">
          <div className="section-label light-label reveal">
            <span>02 / MY TOOLKIT</span>
            <span>TECHNICAL UNIVERSE</span>
          </div>
          <div className="skills-heading reveal">
            <h2 className="display-heading">
              Different layers.
              <br />
              <em>One connected system.</em>
            </h2>
            <p>
              From the interface to the database, these are the tools I use to
              bring an idea to life.
            </p>
          </div>
          <div className="skill-orbit">
            <div className="skill-core">
              <Code2 size={27} />
              <span>BUILD</span>
            </div>
            {skills.map((group, index) => {
              const Icons = [Layers3, Code2, Database, Sparkles];
              const Icon = Icons[index % Icons.length];
              return (
                <article
                  className={`skill-card skill-card-${index + 1} reveal`}
                  key={group.label}
                >
                  <div className="skill-card-top">
                    <span>{group.number}</span>
                    <Icon size={20} />
                  </div>
                  <h3>{group.label}</h3>
                  <p>{group.description}</p>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="skills-note">
            A practical toolkit, always evolving <span>↗</span>
          </p>
        </section>

        <section className="project-section section-moss" id="project">
          <div className="project-track">
            <div className="project-intro-panel">
              <div className="section-label light-label">
                <span>03 / SELECTED WORK</span>
                <span>FEATURED PROJECT</span>
              </div>
              <p className="project-index">01 — CURRENTLY BUILDING</p>
              <h2 className="project-title">
                EUPHORIA<span>®</span>
              </h2>
              <p className="project-subtitle">
                A full-stack mental-health platform that connects therapists and
                clients, with separate experiences for admins, therapists, and
                clients.
              </p>
              <div className="project-meta">
                <span>SOLO PROJECT · 2026 — PRESENT</span>
                <span>REACT / NODE.JS / POSTGRESQL</span>
              </div>
              <div className="project-scroll-hint">
                <span>SCROLL TO EXPLORE</span>
                <ArrowDown size={15} />
              </div>
            </div>

            <article className="project-panel project-panel-feature">
              <div className="panel-number">01 / THE IDEA</div>

              <div className="euphoria-window">
                <img
                  src="/images/EUPHORIA-home.png"
                  alt="Screenshot of the EUPHORIA home page"
                  className="euphoria-screenshot"
                />
              </div>

              <h3>A calmer way to connect.</h3>
              <p>
                EUPHORIA brings mental-health articles and therapist discovery
                into one approachable platform, with separate roles for admins,
                therapists, and clients.
              </p>
            </article>

            <article className="project-panel">
              <div className="panel-number">02 / THE EXPERIENCE</div>

              <div className="feature-illustration">
                <div className="feature-tile">
                  <img
                    src="/images/EUPHORIA-articles.png"
                    alt="EUPHORIA articles and therapist discovery screen"
                    className="tile-image"
                  />
                  <span>01</span>
                  <b>Discover</b>
                  <small>
                    Read mental-health articles written by therapists.
                  </small>
                </div>

                <div className="feature-tile tile-offset">
                  <img
                    src="/images/EUPHORIA-therapist.png"
                    alt="EUPHORIA therapist availability and booking screen"
                    className="tile-image"
                  />
                  <span>02</span>
                  <b>Connect</b>
                  <small>
                    Book therapy sessions based on therapist availability.
                  </small>
                </div>

                <div className="feature-tile">
                  <img
                    src="/images/EUPHORIA-sessions.png"
                    alt="EUPHORIA sessions and profile dashboard"
                    className="tile-image"
                  />
                  <span>03</span>
                  <b>Manage</b>
                  <small>
                    Keep track of your sessions and edit your profile.
                  </small>
                </div>
              </div>

              <h3>Designed around real journeys.</h3>
              <p>
                Clients can read articles, book therapy sessions, and edit their
                profile. Therapists get a dashboard with an overview page,
                availability and session management, article creation and
                management, and profile editing.
              </p>

              <a
                href="https://mental-community.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="live-link"
              >
                Visit the live app ↗
              </a>
            </article>

            <article className="project-panel project-panel-stack">
              <div className="panel-number">03 / UNDER THE HOOD</div>
              <div className="stack-visual">
                <div>
                  <span>01</span>
                  <b>React.js + Tailwind CSS</b>
                  <small>Responsive frontend experience</small>
                </div>
                <div>
                  <span>02</span>
                  <b>Node.js + Express.js</b>
                  <small>API, JWT and bcrypt authentication</small>
                </div>
                <div>
                  <span>03</span>
                  <b>PostgreSQL + Prisma</b>
                  <small>
                    Schema for users, sessions, availability, and articles
                  </small>
                </div>
              </div>
              <h3>Full-stack, end to end.</h3>
              <p>
                Secure sign up and login with JWT and bcrypt, plus email
                verification for new accounts. Includes role-based experiences,
                article management, therapist availability, and session booking.
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/DanahAlAbdallah/Mental-Health-Frontend"
                  target="_blank"
                  rel="noreferrer"
                >
                  Frontend repository <ArrowUpRight size={15} />
                </a>
                <a
                  href="https://github.com/DanahAlAbdallah/Mental-Health-backend"
                  target="_blank"
                  rel="noreferrer"
                >
                  Backend repository <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          </div>
          <div className="project-mobile-note">
            A closer look at EUPHORIA — scroll down to explore each part.
          </div>
        </section>

        <section className="journey-section section-ivory" id="journey">
          <div className="section-label reveal">
            <span>04 / THE PATH SO FAR</span>
            <span>EXPERIENCE & EDUCATION</span>
          </div>
          <div className="journey-grid">
            <div>
              <h2 className="display-heading reveal">
                Learning by
                <br />
                <em>making things.</em>
              </h2>
              <p className="journey-lead reveal">
                Each experience has added a new perspective — from building
                interfaces to helping others discover technology.
              </p>
              <div className="education-card reveal">
                <span className="tiny-label">EDUCATION</span>
                <h3>{education.degree}</h3>
                <p>
                  {education.institution} · {education.faculty}
                </p>
                <span className="date-label">{education.date}</span>
                <div className="certificate-list">
                  <span className="tiny-label">CERTIFICATES</span>
                  <ul>
                    {education.certificates.map((item) => {
                      const [title, rest = ""] = item.split(" — ");
                      const [issuer, year] = rest.split(/,\s*(?=\d{4}$)/);
                      return (
                        <li className="certificate" key={item}>
                          <span className="certificate-icon">
                            <Award size={20} />
                          </span>
                          <div className="certificate-text">
                            <b>{title}</b>
                            {issuer && <small>{issuer}</small>}
                          </div>
                          {year && (
                            <span className="certificate-year">{year}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
            <div className="timeline">
              {experience.map((item, i) => (
                <article className="timeline-item reveal" key={item.company}>
                  <div className="timeline-marker">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="date-label">{item.date}</span>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">
                    {item.company} <span>·</span> {item.place}
                  </p>
                  <p className="timeline-description">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="photography-section section-sage" id="photography">
          <div className="section-label reveal">
            <span>05 / BEYOND THE SCREEN</span>
            <span>PHOTOGRAPHY</span>
          </div>
          <div className="photo-heading reveal">
            <h2 className="display-heading">
              A different way
              <br />
              <em>of paying attention.</em>
            </h2>
            <p>
              When I’m away from code, I like looking for good light, quiet
              details, and moments worth keeping.
            </p>
          </div>
          <div className="photo-grid">
            {photography.map((photo) => (
              <figure
                className={`photo-card photo-${photo.shape} reveal`}
                key={photo.src}
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} — ${photo.detail}`}
                  loading="lazy"
                />
                <figcaption>
                  <span>{photo.title}</span>
                  <small>{photo.detail}</small>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="photo-footnote">
            A small collection of places and moments.
          </p>
        </section>

        <footer className="contact-section section-dark" id="contact">
          <div className="contact-top section-label light-label">
            <span>06 / LET’S CONNECT</span>
            <span>END OF PAGE · START OF SOMETHING</span>
          </div>
          <div className="contact-content">
            <p className="eyebrow">
              <span className="status-dot" /> OPEN TO NEW OPPORTUNITIES
            </p>
            <h2>
              Have an idea?
              <br />
              <em>Let’s build it.</em>
            </h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <ArrowUpRight />
            </a>
          </div>
          <div className="footer-bottom">
            <a
              className="brand footer-brand"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
            >
              <span className="brand-mark">d.</span>
              <span>DANAH AL-ABDALLAH</span>
            </a>
            <div className="social-links">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail />
              </a>
            </div>
            <span className="copyright">
              © {new Date().getFullYear()} DANAH AL-ABDALLAH
            </span>
            <a
              className="back-top"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
            >
              BACK TO TOP <MoveUpRight size={14} />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
