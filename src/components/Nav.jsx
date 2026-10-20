import { useEffect, useState } from "react";
import { nav } from "../data";
import { smoothAnchor } from "../lib/gsap";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);

  // Hide while scrolling down, come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - last;
        if (y < 80) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
        if (Math.abs(delta) > 6 || y < 80) last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight whichever section is most visible.
  useEffect(() => {
    const ratios = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target.id, e.intersectionRatio));
        const [id, ratio] = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];
        if (ratio > 0) setActive(id);
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.7] }
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={`sticky top-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur-md transition-transform duration-300 ease-pop motion-reduce:transition-none ${
        hidden ? "nav-hidden" : ""
      }`}
    >
      <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-[clamp(1.25rem,4vw,2.5rem)] py-2.5 md:justify-start">
        <a
          href="#home"
          onClick={smoothAnchor}
          aria-label="Bima Afrizal, back to top"
          className="grid size-[2.6rem] place-items-center rounded-full border-[2.5px] border-ink bg-green font-display text-xl font-extrabold text-sun transition-[rotate] duration-400 ease-pop [font-stretch:75%] hover:-rotate-12"
        >
          BA
        </a>
        <nav aria-label="Sections" className="mx-auto hidden gap-1.5 md:flex">
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={smoothAnchor}
              aria-current={active === id ? "true" : undefined}
              className={`rounded-[10px] border-2 px-3.5 py-1.5 text-[0.88rem] font-semibold transition-colors hover:border-ink ${
                active === id ? "border-ink bg-sun shadow-hard-xs" : "border-transparent"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" onClick={smoothAnchor} className="chunky chunky-sm">
          Let's talk
        </a>
      </div>
    </header>
  );
}
