import { useEffect, useRef, useState } from "react";

// Image with a colored placeholder that shows until you add the real file.
export function Media({ src, alt = "", label, colors, className = "" }) {
  const [failed, setFailed] = useState(false);
  const style = colors ? { "--g1": colors[0], "--g2": colors[1] } : undefined;
  return (
    <div className={`media ${className}`} data-label={label} style={style}>
      {!failed && <img src={src} alt={alt} onError={() => setFailed(true)} />}
    </div>
  );
}

export function SectionHead({ title, note, sub }) {
  return (
    <div className="section-head reveal">
      <h2 className="title">{title}</h2>
      {note && <p className="head-note"><span>{note}</span>{sub}</p>}
    </div>
  );
}

// Counts up from 0 when scrolled into view.
export function Counter({ value }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    let timer;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      timer = setInterval(() => {
        i++;
        setN(i);
        if (i >= value) clearInterval(timer);
      }, Math.max(40, 900 / value));
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [value]);
  return <b ref={ref}>{n}</b>;
}

export const Arrow = () => <span className="arrow">↗</span>;
