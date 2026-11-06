import { useEffect, useState } from "react";
import { centerOf, getTheme, switchTheme } from "../theme.js";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getTheme);

  // stay in sync when something else (e.g. the hero Aura button) changes the theme
  useEffect(() => {
    const onChange = (e) => setTheme(e.detail);
    window.addEventListener("themechange", onChange);
    return () => window.removeEventListener("themechange", onChange);
  }, []);

  // new theme spreads out in a circle from the button
  const toggle = (e) => switchTheme(theme === "dark" ? "light" : "dark", ...centerOf(e.currentTarget));

  return (
    <button
      type="button"
      className="nav-pill theme-toggle"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
    >
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
      </svg>
    </button>
  );
}
