import Topo from "./Topo.jsx";
import { Arrow } from "./ui.jsx";
import { contacts, contactText, profile } from "../data/portfolio.js";

export default function Contact() {
  return (
    <section className="section dark topo-wrap contact" id="contact">
      <Topo seed={37} />
      <div className="container contact-grid">
        <div className="reveal">
          <h2 className="title huge">LET'S<br />WORK.</h2>
          <p className="muted">{contactText}</p>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="btn-solid resume-btn" target="_blank" rel="noopener" download>
              DOWNLOAD RESUME <Arrow />
            </a>
          )}
        </div>
        <div className="contact-list reveal">
          {contacts.map((c) => (
            <a className="bracket contact-row" href={c.href} key={c.label}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
              <span className="label">{c.label}</span>
              <span>{c.value}</span>
              <Arrow />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
