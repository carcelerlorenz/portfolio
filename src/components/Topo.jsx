import { useMemo } from "react";

// Background "currents": two calm bands of flowing wave lines, drawn as SVG.
// Each band is a few parallel lines that fan out slightly, like ripples on the sea.
function seeded(seed) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

export default function Topo({ seed = 1 }) {
  const paths = useMemo(() => {
    const rand = seeded(seed);
    const W = 1600, H = 1000, out = [];
    const bands = [
      { y: 0.18 + rand() * 0.14 }, // upper current
      { y: 0.66 + rand() * 0.14 }, // lower current
    ];
    for (const band of bands) {
      const lines = 5 + Math.floor(rand() * 2);
      const gap = 16 + rand() * 6;
      const amp = 38 + rand() * 30;
      const k = (Math.PI * 2) / (900 + rand() * 400);
      const p1 = rand() * 6.28, p2 = rand() * 6.28;
      for (let i = 0; i < lines; i++) {
        let d = "";
        for (let x = -40; x <= W + 40; x += 20) {
          // a long swell plus a smaller, faster wave; each line drifts a little in phase
          const y = band.y * H + i * gap
            + amp * Math.sin(k * x + p1 + i * 0.12)
            + amp * 0.35 * Math.sin(k * 2.3 * x + p2 - i * 0.08);
          d += `${x === -40 ? "M" : "L"}${x} ${y.toFixed(1)}`;
        }
        out.push(d);
      }
    }
    return out;
  }, [seed]);

  return (
    <div className="topo" aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        {paths.map((d, i) => <path key={i} d={d} />)}
      </svg>
    </div>
  );
}
