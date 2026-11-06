import Topo from "./Topo.jsx";
import { Arrow, SectionHead } from "./ui.jsx";
import { Carousel } from "./Achievements.jsx";
import { leadership as l } from "../data/portfolio.js";

export default function Leadership() {
  return (
    <section className="section dark topo-wrap leadership" id="leadership">
      <Topo seed={23} />
      <div className="container">
        <SectionHead title="LEADERSHIP" note="PUBLIC SERVICE" sub="SANGGUNIANG KABATAAN" />

        <div className="bracket bracket-lg achievement reveal">
          <Carousel photos={l.photos} badge={l.badge} title={l.title} />
          <div className="achievement-body">
            <p className="label">{l.kicker}</p>
            <h3 className="big">{l.title}</h3>
            <p className="sub-title">{l.subtitle}</p>
            <p className="desc">{l.description}</p>
            <div className="meta-row">
              {l.meta.map((m) => (
                <div key={m.label}><small>{m.label}</small><p>{m.value}</p></div>
              ))}
            </div>
            <div className="chips-outline">{l.tags.map((t) => <span key={t}>{t}</span>)}</div>
            {l.pageUrl && (
              <div className="actions">
                <a href={l.pageUrl} className="btn-solid" target="_blank" rel="noopener">{l.pageLabel} <Arrow /></a>
              </div>
            )}
          </div>
        </div>

        <div className="sub-head reveal">
          <p className="label">WHAT THE ROLE INVOLVES</p>
          <h3>DAY-TO-DAY AS AN SK KAGAWAD</h3>
        </div>
        <div className="duty-grid">
          {l.duties.map((d) => (
            <div className="bracket duty reveal" key={d.title}>
              <p className="label">{d.kicker}</p>
              <h4>{d.title}</h4>
              <p>{d.text}</p>
            </div>
          ))}
        </div>

        <div className="sub-head reveal">
          <p className="label">SKILLS IT BUILT</p>
          <h3>BEYOND THE CODE</h3>
        </div>
        <div className="chips reveal">
          {l.skills.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  );
}
