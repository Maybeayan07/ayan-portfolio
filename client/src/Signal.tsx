import { useRef, useState } from "react";
import { ArrowDownRight, Download, ScanLine } from "lucide-react";
import resume from "./assets/resume.pdf";

// Compute a Sobel map once on load. Dragging only changes the compositor clip.
function edges(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width,
    h = canvas.height;
  ctx.drawImage(image, 0, 0, w, h);
  const frame = ctx.getImageData(0, 0, w, h),
    d = frame.data;
  const l = new Uint8Array(w * h);
  for (let i = 0; i < l.length; i++)
    l[i] = (d[i * 4] + 2 * d[i * 4 + 1] + d[i * 4 + 2]) / 4;
  for (let i = w + 1; i < l.length - w - 1; i++) {
    const x =
      l[i - w + 1] +
      2 * l[i + 1] +
      l[i + w + 1] -
      l[i - w - 1] -
      2 * l[i - 1] -
      l[i + w - 1];
    const y =
      l[i + w - 1] +
      2 * l[i + w] +
      l[i + w + 1] -
      l[i - w - 1] -
      2 * l[i - w] -
      l[i - w + 1];
    const v = Math.min(255, (Math.abs(x) + Math.abs(y)) * 1.65);
    d[i * 4] = 5 + v * 0.35;
    d[i * 4 + 1] = 12 + v * 0.94;
    d[i * 4 + 2] = 36 + v * 1.5;
  }
  ctx.putImageData(frame, 0, 0);
}
export default function Signal() {
  const map = useRef<HTMLCanvasElement>(null);
  const [position, setPosition] = useState(83);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  return (
    <div className="signal">
      <div className="stage">
        <h1 aria-label="Ayan Aleem">
          <svg viewBox="0 0 1200 245" aria-hidden="true">
            <text y="222" textLength="456" lengthAdjust="spacingAndGlyphs">
              AYAN
            </text>
            <text
              x="716"
              y="222"
              textLength="484"
              lengthAdjust="spacingAndGlyphs"
            >
              ALEEM
            </text>
          </svg>
        </h1>
        <div className="subject">
          <svg className="mask" viewBox="0 0 380 512" aria-hidden="true">
            <defs>
              <clipPath id="outline" clipPathUnits="objectBoundingBox">
                <path
                  transform="scale(.00263158 .001953125)"
                  d="M0 512V388L19 321Q20 313 28 311L114 278Q133 270 140 253L134 218L123 199L110 164L103 143Q103 106 129 77L156 56L211 48Q241 48 257 77Q279 98 276 137L265 169L254 196L239 230L239 251Q250 269 265 274L355 311Q363 312 365 324L380 381V512Z"
                />
              </clipPath>
            </defs>
          </svg>
          <div className="cut">
            <img
              src="/portrait.webp"
              alt="Ayan Aleem in a black suit and glasses"
              fetchPriority="high"
              onLoad={e => {
                if (map.current) {
                  edges(e.currentTarget, map.current);
                  setReady(true);
                }
              }}
            />
            <canvas
              className={ready && !touched ? "sweep" : ""}
              aria-hidden="true"
              width={760}
              height={1024}
              ref={map}
              style={{ clipPath: "inset(0 0 0 " + position + "%)" }}
            />
          </div>
        </div>
        <div className="labels">
          <small>AI / ML Engineer</small>
          <small>COMSATS · BS AI</small>
        </div>
        <div className="meta">
          <div>
            <small>Available for internships & freelance</small>
            <p className="statement">
              I build vision systems, voice agents and web applications.
            </p>
            <div className="kinetic" aria-hidden="true">
              I build
              <div className="reel">
                <span>vision systems.</span>
                <span>voice agents.</span>
                <span>web applications.</span>
                <span>vision systems.</span>
              </div>
            </div>
          </div>
          <div className="actions">
            <a className="pill" href="#projects">
              Explore work <ArrowDownRight />
            </a>
            <a href={resume} download="Ayan-Aleem-Resume.pdf">
              Résumé <Download />
            </a>
          </div>
        </div>
      </div>
      <div className="console">
        <label htmlFor="scan">
          <ScanLine /> Edge scan
        </label>
        <input
          id="scan"
          type="range"
          min="0"
          max="100"
          value={position}
          aria-valuetext={100 - position + "% edge view"}
          onChange={e => {
            setTouched(true);
            setPosition(+e.target.value);
          }}
        />
        <small>
          Drag to reveal <b> / Sobel</b>
        </small>
      </div>
    </div>
  );
}
