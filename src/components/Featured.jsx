import Topo from "./Topo.jsx";
import { Arrow, Media, SectionHead } from "./ui.jsx";
import { featured, featuredHead } from "../data/portfolio.js";

export default function Featured() {
  return (
    <section className="section topo-wrap" id="featured">
      <Topo seed={29} />
      <div className="container">
        <SectionHead title="FEATURED" note={featuredHead.note} sub={featuredHead.sub} />
        <div className="sub-head reveal">
          <p className="label teal">{featuredHead.kicker}</p>
          <h3>{featuredHead.title} <small>{featuredHead.small}</small></h3>
        </div>

        {featured.map((f, i) => (
          <div className={`feature reveal ${i % 2 ? "reverse" : ""}`} key={f.title}>
            <div className="feature-visual">
              <span className="pill-badge">{f.badge}</span>
              {f.siteUrl ? (
                <a href={f.siteUrl} target="_blank" rel="noopener" className="project-link" aria-label={`Open ${f.title}`}>
                  <Media className="feature-img" src={f.image} alt={`${f.title} screenshot`} label="PRODUCT MOCKUP" colors={f.colors} />
                  <span className="visit-chip">VISIT SITE <Arrow /></span>
                </a>
              ) : (
                <Media className="feature-img" src={f.image} alt={`${f.title} screenshot`} label="PRODUCT MOCKUP" colors={f.colors} />
              )}
            </div>
            <div className="feature-body">
              <p className="label teal">{f.kicker}</p>
              <h3 className="big-md">{f.title}</h3>
              <p className="tagline">{f.tagline}</p>
              <p className="desc">{f.description}</p>
              <ul className="checks">{f.features.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="chips-outline">{f.tags.map((t) => <span key={t}>{t}</span>)}</div>
              {(f.details || f.siteUrl) && (
                <div className="feature-foot">
                  {f.details ? <a href={`#project-${f.details}`} className="link-under">FULL CASE STUDY</a> : <span />}
                  {f.siteUrl && <a href={f.siteUrl} className="btn-solid" target="_blank" rel="noopener">VISIT SITE <Arrow /></a>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
