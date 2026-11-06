import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";
import { Arrow } from "./ui.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  ["about", "About"],
  ["achievements", "Achievements"],
  ["leadership", "Leadership"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["featured", "Featured"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="nav-pill nav-brand">{profile.firstName} {profile.lastName}</a>
      <nav className={`nav-pill nav-links ${open ? "open" : ""}`}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <ThemeToggle />
        <a href="#contact" className="nav-pill nav-cta">Contact <Arrow /></a>
      </div>
      <button className={`menu-toggle ${open ? "open" : ""}`} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        <span></span><span></span>
      </button>
    </header>
  );
}
