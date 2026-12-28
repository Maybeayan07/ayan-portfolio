import { useState, useEffect, useRef } from "react";
import { Analytics } from "@vercel/analytics/react";
import {
  projects,
  skills,
  certifications,
  experiences,
  socialLinks,
  type Project,
} from "./data";
import Signal from "./Signal";
import HireModal from "./components/HireModal";
import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  Search,
  Award,
  Pause,
  Play,
} from "lucide-react";

const links = ["Projects", "About", "Skills", "Experience", "Contact"];
const work = [...projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured)
);
const demo = work.find(p => p.video)!;
const archive = [
  ["8", "IoT"],
  ["9", "Conversational AI"],
  ["4", "Regression"],
  ["6", "Mobile"],
  ["5", "Desktop"],
  ["3", "Voice"],
  ["7", "Gestures"],
  ["1", "Vision"],
] as const;
function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState([true, false]);
  function measure() {
    const el = track.current;
    if (el)
      setEnds([
        el.scrollLeft < 2,
        el.scrollWidth - el.scrollLeft - el.clientWidth < 2,
      ]);
  }
  function shift(direction: number) {
    const el = track.current;
    if (el?.firstElementChild)
      el.scrollBy({
        left: direction * (el.firstElementChild.clientWidth + 18),
      });
  }

  const [query, setQuery] = useState("");
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [featured, setFeatured] = useState(false);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [query, featured]);
  const matches = archive
    .map(([id, category]) => ({
      project: work.find(p => p.id === id)!,
      category,
    }))
    .filter(
      ({ project: p, category }) =>
        (!featured || p.featured) &&
        [p.title, category, ...p.technologies]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase())
    );

  const [active, setActive] = useState<Project>();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section id="projects">
      <small>01 / Portfolio</small>
      <div className="bar">
        <h2>
          Selected <em>work</em>
        </h2>
      </div>
      <div className="spot">
        {[
          work.find(p => p.id === "3")!,
          demo,
          work.find(p => p.id === "1")!,
        ].map((project, index) => (
          <article className="raft" key={project.id}>
            <div className="float">
              {project.video ? (
                <div className="clip">
                  <video
                    ref={player}
                    controls={started}
                    poster="/ninja.webp"
                    preload="none"
                    playsInline
                    muted

                    aria-label="A hand movement slices virtual fruit on a laptop screen"
                    onEnded={() => setStarted(false)}
                  >
                    <source src="/ninja.webm" type="video/webm" />
                    <source src={demo.video} type="video/mp4" />
                  </video>
                  {!started && (
                    <button
                      onClick={() => {
                        setStarted(true);
                        player.current?.play().catch(() => setStarted(false));
                      }}
                    >
                      ▶　Play demo
                    </button>
                  )}
                </div>
              ) : (
                <div aria-hidden="true" className="art">
                  {index === 0 ? (
                    <svg viewBox="0 0 320 180">
                      {Array.from({ length: 61 }, (_, i) => {
                        const height =
                          6 +
                          Math.abs(Math.sin(i * 0.41) * Math.cos(i * 0.12)) *
                            128 *
                            Math.sin((i * Math.PI) / 60);
                        return (
                          <rect
                            key={i}
                            x={9 + 5 * i}
                            y={90 - height / 2}
                            width="2.8"
                            height={height}
                            rx="1"
                            style={{ animationDelay: -i * 0.073 + "s" }}
                          />
                        );
                      })}
                    </svg>
                  ) : (
                    <div className="patches">
                      {Array.from({ length: 64 }, (_, i) => (
                        <i
                          key={i}
                          style={{
                            opacity: 0.18 + 0.82 * Math.abs(Math.sin(i * 8.14)),
                            animationDelay: -i * 0.14 + "s",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
              <button
                className="notes"
                aria-haspopup="dialog"
                onClick={() => {
                  setActive(project);
                  dialog.current?.showModal();
                }}
              >
                <small>
                  {
                    ["Voice / RAG", "Gesture tracking", "Image classification"][
                      index
                    ]
                  }
                </small>
                <strong>{project.title}</strong>
                <ArrowUpRight />
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="archive">
        <div className="tools">
          <h3>Project library</h3>
          <label className="find">
            <Search aria-hidden="true" />
            <input
              type="search"
              placeholder="Search projects or tools"
              aria-label="Search projects"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </label>
          <div className="filters">
            {["All work", "Featured"].map((label, i) => (
              <button
                key={label}
                aria-pressed={featured === !!i}
                onClick={() => setFeatured(!!i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="paging">
            <button
              aria-label="Previous projects"
              disabled={ends[0]}
              onClick={() => shift(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next projects"
              disabled={ends[1]}
              onClick={() => shift(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          className="track"
          ref={track}
          onScroll={measure}
          role="group"
          aria-label="Browse projects"
        >
          {matches.map(({ project: p }) => (
            <button
              className="entry"
              key={p.id}
              aria-haspopup="dialog"
              onClick={() => {
                setActive(p);
                dialog.current?.showModal();
              }}
            >
              <span className="cover">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  src={p.video ? "/ninja.webp" : p.image}
                />
              </span>
              <strong>{p.title}</strong>
              <span className="tech">
                {p.technologies.slice(0, 2).join(" · ")}
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
        {!matches.length && (
          <p role="status">
            No matching projects. Try another search or select All work.
          </p>
        )}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => setActive(undefined)}
      >
        <div className="bar">
          <small>Project notes</small>
          <button
            className="close"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {active && (
          <>
            <h3 id="project-title">{active.title}</h3>
            {active.video ? (
              <video
                controls
                playsInline
                muted

                aria-label="Webcam hand tracking game demonstration"
              >
                <source src="/ninja.webm" type="video/webm" />
                <source src={active.video} type="video/mp4" />
              </video>
            ) : (
              <img
                alt=""
                src={active.image}
                onError={e => (e.currentTarget.hidden = true)}
                key={active.id}
              />
            )}
            <h3>{active.question}</h3>
            <p>{active.longDescription}</p>
            <small>Built with</small>
            <p>{active.technologies.join(" · ")}</p>
            {active.live && <a href={active.live}>Live project ↗</a>}
          </>
        )}
      </dialog>
    </section>
  );
}
const examples: Record<string, string> = {
  "AI/ML":
    "I use OpenCV for live camera input and TensorFlow for image classification.",
  Languages:
    "Python connects my computer vision projects, from blood smear classification to gesture tracking.",
  Frontend:
    "My chatbot pairs a React interface with TypeScript and Tailwind CSS.",
  Backend:
    "FastAPI is part of my real-time voice support agent, alongside LiveKit and Deepgram.",
  Databases: "I work with relational databases and document stores.",
  Tools:
    "My development toolkit covers version control, containers, API testing and interface design.",
};
export default function App() {
  const [layer, setLayer] = useState("AI/ML");
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("arrive");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 }
    );
    document
      .querySelectorAll(
        "section h2, .raft, .archive, .snapshot, .schools li, .matrix, .job, .proof article, #contact .actions"
      )
      .forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const hire = useRef<HTMLDialogElement>(null);
  const open = () => {
    setMenu(false);
    hire.current?.showModal();
  };
  useEffect(() => {
    const close = () => setMenu(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <header
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
        }}
        onKeyDown={e => {
          if (e.key === "Escape") {
            setMenu(false);
            toggle.current?.focus();
          }
        }}
      >
        <div className="wrap bar">
          <a className="logo" href="#home" onClick={() => setMenu(false)}>
            A<span>/</span>A
          </a>
          <button
            className="toggle"
            ref={toggle}
            aria-controls="navigation"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav id="navigation" className={menu ? "open" : ""}>
            {links.map(l => (
              <a
                key={l}
                href={"#" + l.toLowerCase()}
                onClick={() => setMenu(false)}
              >
                {l}
              </a>
            ))}
          </nav>
          <button
            className="motion"
            aria-label={paused ? "Resume motion" : "Pause motion"}
            title={paused ? "Resume motion" : "Pause motion"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <button className="hire" onClick={open}>
            Hire me <ArrowUpRight />
          </button>
        </div>
      </header>
      <main id="home" className={paused ? "wrap paused" : "wrap"}>
        <Signal />
        <Projects />
        <section id="about">
          <small>02 / About me</small>
          <div className="bio">
            <div className="snapshot">
              <img
                loading="lazy"
                src="/ayan.webp"
                alt="Ayan on a red Jeep at night"
              />
              <small>AYAN ALEEM　 /　 BS AI</small>
            </div>
            <div>
              <h2>
                How does a machine <em>see?</em>
              </h2>
              <p>
                That question got me into machine learning. Today I work with
                images, language and the web, from tracking a hand in a webcam
                feed to building a voice agent that can hand a call to a human.
              </p>
              <p>
                Outside coursework, I explore new tools, contribute to open
                source and share what I learn.
              </p>
            </div>
          </div>
          <h3>Education</h3>
          <ol className="schools">
            <li>
              <small>2023–2027 · 7th semester</small>
              <strong>BS Artificial Intelligence</strong>COMSATS University
              Islamabad
            </li>
            <li>
              <small>2022 · FBISE</small>
              <strong>HSSC · Pre-Engineering</strong>Army Public College, Attock
            </li>
            <li>
              <small>FBISE</small>
              <strong>SSC · Science Group</strong>Noble Grammar Public Secondary
              School
            </li>
          </ol>
        </section>
        <section id="skills">
          <h2>Tech <em>stack</em></h2>
          <div className="matrix">
            <div className="layers" role="group" aria-label="Skill categories">
              {Array.from(new Set(skills.map(s => s.category))).map(c => (
                <button
                  key={c}
                  aria-pressed={layer === c}
                  aria-controls="stack"
                  onClick={() => setLayer(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div id="stack" aria-live="polite">
              <div key={layer} className="change">
                <p>{examples[layer]}</p>
                <ul>
                  {skills
                    .filter(s => s.category === layer)
                    .map(s => (
                      <li key={s.name}>{s.name}</li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="experience">
          <small>04 / Experience</small>
          <h2>Experience <em>in practice.</em></h2>
          {experiences.map((e, i) => (
            <article className="job" key={e.id}>
              <div>
                <small>
                  0{i + 1} / {e.role}
                </small>
                <h3>{e.company}</h3>
                <small>{e.duration}</small>
              </div>
              <div>
                <p>{e.description}</p>
                <details>
                  <summary>Responsibilities</summary>
                  <ul>
                    {e.achievements.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </article>
          ))}
          <h3 id="certifications">Certifications</h3>
          <div className="proof">
            {certifications
              .filter(c => c.id !== "3")
              .map(c => (
                <article key={c.id}>
                  <Award aria-hidden="true" />
                  <div>
                    <small>
                      {c.issuer} / {c.date}
                    </small>
                    <strong>{c.title.replace(c.issuer + " ", "")}</strong>
                  </div>
                </article>
              ))}
          </div>
        </section>
        <section id="contact">
          <div className="contact-panel">
            <div className="contact-story">
              <small className="contact-kicker">05 / Get in touch</small>
              <h2>What are you<br className="wide-break" /> building?</h2>
              <p>I'm interested in the problem behind the idea. Tell me what you're working on.</p>
              <button className="pill" onClick={open}>
                Start a conversation <ArrowUpRight />
              </button>
            </div>
            <div className="contact-aside">
              <div className="contact-mark" aria-hidden="true">
                <svg viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="72" />
                  <circle cx="90" cy="90" r="54" />
                  <circle cx="90" cy="90" r="36" />
                  <path d="M90 4v172M4 90h172M29 29l122 122M151 29L29 151" />
                  <g className="contact-needle">
                    <path d="M90 90L144 36" />
                    <circle cx="144" cy="36" r="6" />
                  </g>
                  <circle cx="90" cy="90" r="5" className="contact-center" />
                </svg>
              </div>
              <div className="contact-availability"><span aria-hidden="true" /> Available for internships & freelance</div>
              <a className="contact-email" href={socialLinks[2].url}>
                <span><small>Email me directly</small>ayanaleem1992@gmail.com</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap bar">
        <strong>Ayan Aleem</strong>
        {socialLinks.map(s => (
          <a key={s.label} href={s.url}>
            {s.label} ↗
          </a>
        ))}
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
      <HireModal dialog={hire} />
      <Analytics />
    </>
  );
}
