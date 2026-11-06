import Topo from "./Topo.jsx";
import { SectionHead } from "./ui.jsx";
import { skills } from "../data/portfolio.js";

export default function Skills() {
  return (
    <section className="section topo-wrap" id="skills">
      <Topo seed={19} />
      <div className="container">
        <SectionHead title="SKILLS" note="WHAT I WORK WITH" sub={`${skills.length} AREAS`} />
        <div className="skills-grid">
          {skills.map((s) => (
            <div className={`bracket skill-col reveal ${s.featured ? "featured" : ""}`} key={s.title}>
              <p className="label teal">{s.kicker}</p>
              <h3>{s.title}</h3>
              <p className="desc">{s.description}</p>
              <div className="chips">
                {s.items.map(([name, icon]) => (
                  <span key={name}>
                    {icon && <img src={icon} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />}
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
