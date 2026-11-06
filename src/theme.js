// Shared theme switching, used by the nav toggle and the hero "Show Aura" button.

export const getTheme = () => document.documentElement.dataset.theme || "light";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#07111f" : "#eef3f8");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage blocked — theme still works for this visit */
  }
  window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
}

// Switch theme with the new one spreading out in a circle from (x, y).
// `update` runs inside the transition so other DOM changes animate with it.
export function switchTheme(next, x, y, update) {
  const run = () => {
    if (next !== getTheme()) applyTheme(next);
    update?.();
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion || next === getTheme()) {
    run();
    return;
  }
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(run);
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 1000, easing: "cubic-bezier(.77, 0, .18, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
}

export const centerOf = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
