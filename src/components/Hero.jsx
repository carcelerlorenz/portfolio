import { useRef, useState } from "react";
import Topo from "./Topo.jsx";
import { Arrow, Counter } from "./ui.jsx";
import { profile } from "../data/portfolio.js";

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24"><path d={d} /></svg>
);

export default function Hero() {
  const frameRef = useRef(null);
  const [noPhoto, setNoPhoto] = useState(false);
  const [hasAlt, setHasAlt] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [ripple, setRipple] = useState(null); // { x, y, key }

  // Remember where the cursor entered/left so the reveal grows from that exact spot
  const setOrigin = (clientX, clientY) => {
    const r = frameRef.current.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    const y = ((clientY - r.top) / r.height) * 100;
    frameRef.current.style.setProperty("--x", `${x}%`);
    frameRef.current.style.setProperty("--y", `${y}%`);
    setRipple({ x, y, key: Date.now() });
  };

  const show = (next, e) => {
    if (!hasAlt) return;
    if (e) setOrigin(e.clientX, e.clientY);
    else {
      frameRef.current.style.setProperty("--x", "50%");
      frameRef.current.style.setProperty("--y", "50%");
      setRipple({ x: 50, y: 50, key: Date.now() });
    }
    setRevealed(next);
  };

  const portraitClass = ["bracket", "portrait", noPhoto && "no-photo", revealed && "revealed"].filter(Boolean).join(" ");

  return (
    <section className="hero topo-wrap" id="home">
      <Topo seed={3} />

      <div className="hero-left reveal">
        <h1 className="hero-name">{profile.firstName}<br />{profile.lastName}</h1>
        <ul className="hero-meta">
          <li><Icon d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />{profile.location}</li>
          <li><Icon d="M2 9l10-5 10 5-10 5L2 9ZM6 11v5c3 2 9 2 12 0v-5" />{profile.education}</li>
          <li><Icon d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />{profile.focus}</li>
        </ul>
        {hasAlt && (
          <button className="aura-toggle" type="button" onClick={() => show(!revealed)}>
            <span className="aura-icon">⇄</span>
            <span><strong>SWITCH PORTRAIT</strong><small>or hover the photo</small></span>
          </button>
        )}
      </div>

      <div className="hero-photo">
        <div className={portraitClass}>
          <div
            className="portrait-frame"
            ref={frameRef}
            onPointerEnter={(e) => e.pointerType === "mouse" && show(true, e)}
            onPointerLeave={(e) => e.pointerType === "mouse" && show(false, e)}
            onClick={(e) => e.nativeEvent.pointerType !== "mouse" && show(!revealed, e)}
          >
            <img className="portrait-main" src={profile.photo} alt={profile.fullName} onError={() => setNoPhoto(true)} />
            {hasAlt && <img className="portrait-alt" src={profile.photoAlt} alt="" onError={() => setHasAlt(false)} />}
            <svg className="portrait-placeholder" viewBox="0 0 400 520" aria-hidden="true">
              <circle cx="200" cy="170" r="95" />
              <path d="M30 520c0-120 76-200 170-200s170 80 170 200Z" />
            </svg>
            {ripple && <span className="ripple" key={ripple.key} style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }} />}
            <span className="sheen" aria-hidden="true" />
          </div>
        </div>
      </div>

      <aside className="hero-right reveal">
        <div className="bracket card-mini">
          <p className="label">CURRENTLY</p>
          <p className="mini-title">{profile.currently.title}</p>
          <p className="mini-sub">{profile.currently.sub}</p>
        </div>
        <div className="bracket card-mini">
          <p className="label">LATEST PROJECT</p>
          <p className="mini-title">{profile.latestProject.title}</p>
          <p className="mini-sub">{profile.latestProject.sub}</p>
          <svg className="spark" viewBox="0 0 260 40" preserveAspectRatio="none">
            <path d="M0 34 C30 26 50 10 80 8 S120 18 150 20 S210 24 260 34" />
          </svg>
        </div>
        <div className="bracket card-mini">
          <p className="label">AT A GLANCE</p>
          <div className="glance">
            {profile.glance.map((g) => (
              <div key={g.label}><small>{g.label}</small><Counter value={g.value} /></div>
            ))}
          </div>
        </div>
        <a href="#projects" className="btn-outline">VIEW PROJECTS <Arrow /></a>
      </aside>
    </section>
  );
}
