import { useEffect, useRef, useState } from "react";
import Topo from "./Topo.jsx";
import { Arrow, Media } from "./ui.jsx";
import { projectDetails } from "../data/portfolio.js";

// Opens when the URL hash is "#project-<id>" (e.g. #project-traiski),
// so any link can open it and the URL can be shared.
const idFromHash = () => {
  const h = window.location.hash;
  return h.startsWith("#project-") ? h.slice("#project-".length) : null;
};

export default function ProjectDetails() {
  const [id, setId] = useState(idFromHash);
  const [tab, setTab] = useState(0);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const p = id ? projectDetails[id] : null;

  useEffect(() => {
    const onHash = () => { setId(idFromHash()); setTab(0); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const close = () => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setId(null);
  };

  useEffect(() => {
    if (!p) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.scrollTo(0, 0);
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [p]);

  if (!p) return null;

  return (
    <div className="pd-overlay" role="dialog" aria-modal="true" aria-label={`${p.title} details`} onClick={close}>
      <div className="pd-panel topo-wrap" ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <Topo seed={41} />
        <button className="pd-close" ref={closeRef} onClick={close} aria-label="Close details">
          <span>✕</span> CLOSE
        </button>

        <div className="pd-inner">
          {/* Header */}
          <header className="pd-head">
            <p className="label teal">{p.kicker}</p>
            <h2 className="title">{p.title}</h2>
            <p className="tagline">{p.tagline}</p>
            <div className="actions">
              {p.liveUrl && <a href={p.liveUrl} className="btn-solid" target="_blank" rel="noopener">VISIT LIVE SITE <Arrow /></a>}
              {p.sourceUrl && <a href={p.sourceUrl} className="btn-outline small" target="_blank" rel="noopener">SOURCE CODE <Arrow /></a>}
            </div>
          </header>

          <a href={p.liveUrl || p.image} target="_blank" rel="noopener" className="pd-shot project-link">
            <Media className="feature-img" src={p.image} alt={`${p.title} screenshot`} label={p.title} />
            <span className="visit-chip">{p.liveUrl ? "VISIT SITE" : "OPEN IMAGE"} <Arrow /></span>
          </a>

          {/* Stats */}
          <div className="pd-stats">
            {p.stats.map((s) => (
              <div className="bracket pd-stat" key={s.label}>
                <b>{s.value}</b>
                <small>{s.label}</small>
              </div>
            ))}
          </div>

          {/* Overview + role */}
          <div className="pd-two">
            <section>
              <p className="label teal">OVERVIEW</p>
              <h3 className="pd-h">WHAT IT IS</h3>
              {p.overview.map((t, i) => <p className="desc pd-p" key={i}>{t}</p>)}
            </section>
            <section>
              <p className="label teal">MY ROLE</p>
              <h3 className="pd-h">WHAT I BUILT</h3>
              <ul className="checks">{p.role.map((r) => <li key={r}>{r}</li>)}</ul>
            </section>
          </div>

          {/* Features per portal */}
          <section className="pd-block">
            <p className="label teal">FEATURES</p>
            <h3 className="pd-h">{p.featuresTitle || `${p.portals.length} PORTALS, ONE SYSTEM`}</h3>
            <div className="pd-tabs" role="tablist">
              {p.portals.map((portal, i) => (
                <button key={portal.name} role="tab" aria-selected={tab === i}
                  className={tab === i ? "active" : ""} onClick={() => setTab(i)}>
                  {portal.name}
                </button>
              ))}
            </div>
            <div className="bracket bracket-lg pd-tabpanel" role="tabpanel" key={tab}>
              <ul className="checks">{p.portals[tab].points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </section>

          {/* Security */}
          <section className="pd-block">
            <p className="label teal">SECURITY</p>
            <h3 className="pd-h">{p.securityTitle || "BUILT TO PROTECT STUDENT DATA"}</h3>
            <div className="pd-sec-grid">
              {p.security.map((s) => (
                <div className="bracket pd-sec" key={s.title}>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tech stack */}
          <section className="pd-block">
            <p className="label teal">TECH STACK</p>
            <h3 className="pd-h">WHAT IT RUNS ON</h3>
            <div className="pd-stack">
              {p.stack.map((g) => (
                <div key={g.group}>
                  <small>{g.group}</small>
                  <div className="chips-outline">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="pd-foot">
            {p.liveUrl && <a href={p.liveUrl} className="btn-solid" target="_blank" rel="noopener">VISIT LIVE SITE <Arrow /></a>}
            <button className="link-under pd-back" onClick={close}>BACK TO PORTFOLIO</button>
          </div>
        </div>
      </div>
    </div>
  );
}
