import Topo from "./Topo.jsx";
import { SectionHead } from "./ui.jsx";
import { about, profile } from "../data/portfolio.js";

export default function About() {
  return (
    <section className="section dark topo-wrap" id="about">
      <Topo seed={7} />
      <div className="container">
        <SectionHead title="ABOUT" note="WHO I AM" sub={profile.location} />
        <div className="about-grid">
          <div className="about-text reveal">
            <p className="lead">{about.lead}</p>
            <p className="muted">{about.sub}</p>
          </div>
          <div className="facts reveal">
            {about.facts.map((f) => (
              <div className="bracket fact" key={f.label}>
                <p className="label">{f.label}</p>
                <p>{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
