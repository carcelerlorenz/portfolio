import Topo from "./Topo.jsx";
import { Arrow, Media, SectionHead } from "./ui.jsx";
import { projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <section className="section topo-wrap" id="projects">
      <Topo seed={23} />
      <div className="container">
        <SectionHead title="PROJECTS" note="SELECTED WORK" sub={`${projects.length} PROJECTS`} />
        <div className="projects-grid">
          {projects.map((p) => (
            <article className="project reveal" key={p.title}>
              {p.liveUrl ? (
                <a href={p.liveUrl} target="_blank" rel="noopener" className="project-link" aria-label={`Open ${p.title}`}>
                  <Media className="project-img" src={p.image} alt={`${p.title} screenshot`} label={p.title} colors={p.colors} />
                  <span className="visit-chip">VISIT SITE <Arrow /></span>
                </a>
              ) : (
                <Media className="project-img" src={p.image} alt={`${p.title} screenshot`} label={p.title} colors={p.colors} />
              )}
              <p className="label teal">{p.meta}</p>
              <h3>{p.liveUrl ? <a href={p.liveUrl} target="_blank" rel="noopener" className="title-link">{p.title}</a> : p.title}</h3>
              <p className="desc">{p.description}</p>
              {(p.details || p.sourceUrl || p.liveUrl) && (
                <div className="actions">
                  {p.details && <a href={`#project-${p.details}`} className="btn-solid">DETAILS <Arrow /></a>}
                  {p.liveUrl && <a href={p.liveUrl} className={p.details ? "btn-outline small" : "btn-solid"} target="_blank" rel="noopener">LIVE SITE <Arrow /></a>}
                  {p.sourceUrl && <a href={p.sourceUrl} className="btn-outline small" target="_blank" rel="noopener">SOURCE CODE <Arrow /></a>}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
