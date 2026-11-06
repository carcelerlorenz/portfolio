import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Topo from "./Topo.jsx";
import { Arrow, Counter } from "./ui.jsx";
import { profile } from "../data/portfolio.js";
import { centerOf, getTheme, switchTheme } from "../theme.js";
import { mountPortraitRipple } from "../portraitRipple.js";

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24"><path d={d} /></svg>
);

// load an image and resolve once it's decoded (rejects on error)
const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

export default function Hero() {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const wave = useRef(null);
  const origin = useRef([0.5, 1]); // where the next wave starts (0..1 inside the photo)
  const [noPhoto, setNoPhoto] = useState(false);
  const [hasAlt, setHasAlt] = useState(true);
  const [webgl, setWebgl] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [aura, setAura] = useState(false); // sticky: 2nd photo + dark mode
  const themeBefore = useRef("light");
  const revealed = aura || hovered;

  // Set up the wave reveal once both photos have loaded
  useEffect(() => {
    let cancelled = false;
    Promise.all([loadImage(profile.photo), loadImage(profile.photoAlt)])
      .then(([a, b]) => {
        if (cancelled || !canvasRef.current) return;
        wave.current = mountPortraitRipple(canvasRef.current, a, b);
        if (wave.current) setWebgl(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      wave.current?.destroy();
      wave.current = null;
    };
  }, []);

  useEffect(() => {
    wave.current?.show(revealed, origin.current);
  }, [revealed, webgl]);

  // remember a screen point as the wave origin, relative to the photo
  const originFrom = (clientX, clientY) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (r) origin.current = [(clientX - r.left) / r.width, (clientY - r.top) / r.height];
  };

  // Mouse hover only previews the 2nd photo; it never changes the theme
  const hover = (next, e) => {
    if (!hasAlt || aura) return;
    originFrom(e.clientX, e.clientY);
    setHovered(next);
  };

  // Show Aura: a wave carries in the 2nd photo and dark mode spreads out from the button.
  // Hide Aura: back to the 1st photo and whatever theme the visitor had before.
  const toggleAura = (x, y, fromPhoto) => {
    if (!hasAlt) return;
    // from the button the wave rises from the bottom; from a tap it starts at the finger
    if (fromPhoto) originFrom(x, y);
    else origin.current = [0.5, 1];
    const next = !aura;
    if (next) themeBefore.current = getTheme();
    switchTheme(next ? "dark" : themeBefore.current, x, y, () =>
      flushSync(() => {
        setAura(next);
        setHovered(false);
      })
    );
  };

  const portraitClass = ["bracket", "portrait", noPhoto && "no-photo", revealed && "revealed", webgl && "is-webgl"]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="hero topo-wrap" id="home">
      <Topo seed={3} />

      <div className="hero-left">
        <h1 className="hero-name">
          <span>{profile.firstName}</span>
          <span>{profile.lastName}</span>
        </h1>
        {profile.tagline && <p className="hero-tagline">{profile.tagline}</p>}
        <ul className="hero-meta">
          <li><Icon d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />{profile.location}</li>
          <li><Icon d="M2 9l10-5 10 5-10 5L2 9ZM6 11v5c3 2 9 2 12 0v-5" />{profile.education}</li>
          <li><Icon d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />{profile.focus}</li>
        </ul>
      </div>

      <div className="hero-photo">
        <div className={portraitClass}>
          <div
            className="portrait-frame"
            ref={frameRef}
            onPointerEnter={(e) => e.pointerType === "mouse" && hover(true, e)}
            onPointerLeave={(e) => e.pointerType === "mouse" && hover(false, e)}
            onClick={(e) => e.nativeEvent.pointerType !== "mouse" && toggleAura(e.clientX, e.clientY, true)}
          >
            <img className="portrait-main" src={profile.photo} alt={profile.fullName} onError={() => setNoPhoto(true)} />
            {hasAlt && <img className="portrait-alt" src={profile.photoAlt} alt="" onError={() => setHasAlt(false)} />}
            <canvas ref={canvasRef} className="portrait-canvas" aria-hidden="true" />
            <svg className="portrait-placeholder" viewBox="0 0 400 520" aria-hidden="true">
              <circle cx="200" cy="170" r="95" />
              <path d="M30 520c0-120 76-200 170-200s170 80 170 200Z" />
            </svg>
          </div>
        </div>
      </div>

      <aside className="hero-right">
        <div className="hud">
          <p className="hud-label">CURRENTLY</p>
          <p className="hud-title">{profile.currently.title}</p>
          <p className="hud-sub">{profile.currently.sub}</p>
        </div>
        <a href="#projects" className="hud hud-link">
          <p className="hud-label">LATEST PROJECT</p>
          <p className="hud-title">{profile.latestProject.title}</p>
          <p className="hud-sub">{profile.latestProject.sub}</p>
          <svg className="spark" viewBox="0 0 260 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 34 C30 26 50 10 80 8 S120 18 150 20 S210 24 260 34" />
          </svg>
        </a>
        <div className="hud">
          <p className="hud-label">AT A GLANCE</p>
          <div className="glance">
            {profile.glance.map((g) => (
              <div key={g.label}><small>{g.label}</small><Counter value={g.value} /></div>
            ))}
          </div>
        </div>
      </aside>

      <div className="hero-bar">
        {hasAlt ? (
          <button
            className={`aura-toggle ${aura ? "on" : ""}`}
            type="button"
            aria-pressed={aura}
            onClick={(e) => toggleAura(...centerOf(e.currentTarget.querySelector(".aura-icon")))}
          >
            <span className="aura-icon" aria-hidden="true">⇄</span>
            <span className="aura-label" key={aura ? "on" : "off"}>
              <strong>{aura ? "HIDE AURA" : "SHOW AURA"}</strong>
              <small>{aura ? "Switch back" : "Switch portrait"}</small>
            </span>
          </button>
        ) : <span />}
        <div className="hero-ctas">
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="hero-cta ghost" target="_blank" rel="noopener" download>RESUME <Arrow /></a>
          )}
          <a href="#projects" className="hero-cta">VIEW PROJECTS <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
