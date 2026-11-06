import { useEffect, useState } from "react";
import Topo from "./Topo.jsx";
import { Arrow, Media, SectionHead } from "./ui.jsx";
import { achievements, achievementsHead, courseCerts } from "../data/portfolio.js";

export function Carousel({ photos, badge, title }) {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + photos.length) % photos.length);
  const many = photos.length > 1;

  // auto-advance; restarts whenever the slide changes
  useEffect(() => {
    if (!many) return;
    const t = setTimeout(() => go(i + 1), 5000);
    return () => clearTimeout(t);
  }, [i, many]);

  return (
    <div className="carousel">
      <span className="badge-champ">{badge}</span>
      <div className="slides">
        {photos.map((src, n) => (
          <a key={src} href={src} target="_blank" rel="noopener" className={`slide ${n === i ? "active" : ""}`} tabIndex={n === i ? 0 : -1}>
            <Media src={src} alt={`${title} — image ${n + 1}`} label={`PHOTO ${n + 1}`} className="contain" />
          </a>
        ))}
      </div>
      {many && (
        <>
          <button className="car-btn prev" aria-label="Previous image" onClick={() => go(i - 1)}>‹</button>
          <button className="car-btn next" aria-label="Next image" onClick={() => go(i + 1)}>›</button>
          <div className="dots">
            {photos.map((_, n) => (
              <button key={n} className={n === i ? "active" : ""} aria-label={`Show image ${n + 1}`} onClick={() => go(n)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Achievements() {
  return (
    <section className="section topo-wrap" id="achievements">
      <Topo seed={11} />
      <div className="container">
        <SectionHead title="ACHIEVEMENTS" note={achievementsHead.note} sub={achievementsHead.sub} />

        {achievements.map((a, n) => {
          const hasPhotos = a.photos && a.photos.length > 0;
          return (
            <div
              className={`bracket bracket-lg achievement reveal ${n % 2 ? "reverse" : ""} ${hasPhotos ? "" : "no-media"}`}
              key={a.title + a.subtitle}
            >
              {hasPhotos && <Carousel photos={a.photos} badge={a.badge} title={a.title} />}
              <div className="achievement-body">
                <p className="label teal">{a.kicker}</p>
                <h3 className="big">{a.title}</h3>
                <p className="sub-title">{a.subtitle}</p>
                <p className="desc">{a.description}</p>
                <div className="meta-row">
                  {a.meta.map((m) => (
                    <div key={m.label}><small>{m.label}</small><p>{m.value}</p></div>
                  ))}
                </div>
                <div className="chips-outline">{a.tags.map((t) => <span key={t}>{t}</span>)}</div>
                {(a.primaryUrl || a.secondaryUrl) && (
                  <div className="actions">
                    {a.primaryUrl && <a href={a.primaryUrl} className="btn-solid" target="_blank" rel="noopener">{a.primaryLabel} <Arrow /></a>}
                    {a.secondaryUrl && <a href={a.secondaryUrl} className="link-under" target="_blank" rel="noopener">{a.secondaryLabel}</a>}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {courseCerts.items.length > 0 && (
          <div className="course-certs">
            <div className="sub-head reveal">
              <p className="label teal">{courseCerts.kicker}</p>
              <h3>{courseCerts.title} <small>{courseCerts.small}</small></h3>
            </div>
            <div className="cert-grid">
              {courseCerts.items.map((c) => (
                <article className="cert-card reveal" key={c.title}>
                  <a href={c.image} target="_blank" rel="noopener" className="cert-thumb">
                    <Media src={c.image} alt={`${c.title} certificate`} label={c.title} className="contain" />
                  </a>
                  <p className="label teal">{c.date}</p>
                  <h4>{c.title}</h4>
                  {c.verifyUrl && <a href={c.verifyUrl} className="link-under" target="_blank" rel="noopener">VERIFY <Arrow /></a>}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
