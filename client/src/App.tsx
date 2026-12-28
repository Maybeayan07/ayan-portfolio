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
import resume from "./assets/resume.pdf";
import HireModal from "./components/HireModal";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Download,
  Plus,
} from "lucide-react";

const links = ["Projects", "About", "Skills", "Experience", "Contact"];
const work = [...projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured)
);
const demo = work.find(p => p.video)!;
function Projects() {
  const [query, setQuery] = useState("");
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [featured, setFeatured] = useState(false);
  const matches = work.filter(
    p =>
      (!featured || p.featured) &&
      [p.title, ...p.technologies]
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
          Project <em>index</em>
        </h2>
      </div>
      <article className="spot">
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
        <div className="story">
          <small>Featured / Computer vision</small>
          <h3>{demo.title}</h3>
          <p>
            I turned a webcam into a game controller. MediaPipe tracks the
            player’s hand, and the game checks where its path crosses a fruit to
            register each slice.
          </p>
          <small>Python　/　OpenCV　/　MediaPipe</small>
        </div>
      </article>
      <div className="bar tools">
        <input
          type="search"
          placeholder="Search by project or technology"
          aria-label="Search projects"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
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
      </div>
      {!matches.length && (
        <p role="status">
          No matching projects. Try another search or select All work.
        </p>
      )}
      {matches.map((p, i) => (
        <button
          className="entry"
          key={p.id}
          aria-haspopup="dialog"
          onClick={() => {
            setActive(p);
            dialog.current?.showModal();
          }}
        >
          <small>
            0{i + 1}
            {p.featured && <b aria-label="Featured"> ✦</b>}
          </small>
          <strong>{p.title}</strong>
          <span>{p.technologies.slice(0, 2).join(" / ")}</span>
          <Plus />
        </button>
      ))}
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
export default function App() {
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
            AA<span>.</span>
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
          <button className="hire" onClick={open}>
            Hire me <ArrowUpRight />
          </button>
        </div>
      </header>
      <main id="home" className="wrap">
        <div className="intro">
          <div>
            <small className="role">AI / ML Engineer</small>
            <h1>
              Ayan <em>Aleem</em>
            </h1>
            <p>
              I build computer vision systems, voice agents and web apps while
              studying AI at COMSATS University Islamabad.
            </p>
            <div className="actions">
              <a className="pill" href="#projects">
                View work <ArrowDown />
              </a>
              <a download="Ayan-Aleem-Resume.pdf" href={resume}>
                Résumé <Download />
              </a>
            </div>
          </div>
          <figure>
            <img
              src="/ayan.webp"
              alt="Ayan Aleem sitting on a red Jeep at night"
              fetchPriority="high"
            />
            <figcaption>
              <small>Open for internships & freelance</small>
            </figcaption>
          </figure>
        </div>
        <Projects />
        <section id="about" className="split">
          <div>
            <small>02 / About</small>
            <h2>
              My <em>path</em>
            </h2>
          </div>
          <div>
            <p>
              My interest in machine learning started with a question. How does
              a machine make sense of an image? That curiosity led me to deep
              learning, natural language processing and full-stack development.
            </p>
            <p>
              Outside coursework, I explore new tools, contribute to open source
              and share what I learn.
            </p>
            <h3>Education</h3>
            <p>
              BS Artificial Intelligence · 2023–2027
              <br />
              COMSATS University Islamabad · 7th semester
            </p>
            <p>
              HSSC, Pre-Engineering · FBISE · 2022
              <br />
              Army Public College, Attock
            </p>
            <p>
              SSC, Science Group · FBISE
              <br />
              Noble Grammar Public Secondary School
            </p>
          </div>
        </section>
        <section id="skills" className="split">
          <div>
            <small>03 / Skills</small>
            <h2>
              Tech <em>stack</em>
            </h2>
          </div>
          <div>
            {Array.from(new Set(skills.map(s => s.category))).map(c => (
              <div key={c}>
                <small>{c}</small>
                <p>
                  {skills
                    .filter(s => s.category === c)
                    .map(s => s.name)
                    .join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section id="experience" className="split">
          <div>
            <small>04 / Experience</small>
            <h2>
              Field <em>work</em>
            </h2>
          </div>
          <div>
            {experiences.map(e => (
              <div key={e.id}>
                <small>
                  {e.role} {e.duration}
                </small>
                <h3>{e.company}</h3>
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
            ))}
            <h3 id="certifications">Certifications</h3>
            {certifications
              .filter(c => c.id !== "3")
              .map(c => (
                <p key={c.id}>
                  {c.title}
                  <br />
                  <small>
                    {c.issuer} · {c.date}
                  </small>
                </p>
              ))}
          </div>
        </section>
        <section id="contact">
          <small>05 / Contact</small>
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <div className="actions">
            <button className="pill" onClick={open}>
              Send a message <ArrowUpRight />
            </button>
            <a href={socialLinks[2].url}>ayanaleem1992@gmail.com</a>
          </div>
        </section>
      </main>
      <footer className="wrap bar">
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
