import { useEffect, useState } from "react";

// Cycles through short phrases; pauses on hover and respects reduced motion.
export default function Rotator({ items, every = 3200, className = "" }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), every);
    return () => clearInterval(id);
  }, [items.length, every, paused]);

  const item = items[index];
  return (
    <span className={`rotator ${className}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <span key={index} className="rotator-line" title={item.gloss}>
        {item.text}
      </span>
    </span>
  );
}
