import { useMemo } from "react";

// Generates topographic contour lines as SVG, so no background image is needed.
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
    for (let c = 0; c < 4; c++) {
      const cx = rand() * W, cy = rand() * H;
      const rings = 6 + Math.floor(rand() * 6);
      const p1 = rand() * 6.28, p2 = rand() * 6.28, p3 = rand() * 6.28;
      const a1 = 0.12 + rand() * 0.12, a2 = 0.06 + rand() * 0.08;
      for (let r = 1; r <= rings; r++) {
        const base = r * (34 + rand() * 6);
        let d = "";
        for (let i = 0; i <= 90; i++) {
          const t = (i / 90) * Math.PI * 2;
          const w = 1 + a1 * Math.sin(3 * t + p1 + r * 0.15) + a2 * Math.sin(5 * t + p2) + 0.04 * Math.sin(9 * t + p3 + r * 0.3);
          d += `${i ? "L" : "M"}${(cx + Math.cos(t) * base * w * 1.25).toFixed(1)} ${(cy + Math.sin(t) * base * w).toFixed(1)}`;
        }
        out.push(d + "Z");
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
