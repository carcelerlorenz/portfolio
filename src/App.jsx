import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Achievements from "./components/Achievements.jsx";
import Leadership from "./components/Leadership.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Featured from "./components/Featured.jsx";
import Contact from "./components/Contact.jsx";
import ProjectDetails from "./components/ProjectDetails.jsx";
import { profile } from "./data/portfolio.js";

export default function App() {
  // Fade sections in as they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Achievements />
        <Leadership />
        <Skills />
        <Projects />
        <Featured />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-name">{profile.firstName} {profile.lastName}</span>
          <span>BUILT WITH REACT AND VITE · © {new Date().getFullYear()}</span>
        </div>
      </footer>
      <ProjectDetails />
    </>
  );
}
