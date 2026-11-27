import { useEffect, useRef } from "react";
import { experience, toolSections } from "../data";
import { gsap } from "../lib/gsap";
import { Angkot } from "./Stickers";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="wrap pt-[clamp(5rem,10vw,8rem)] pb-[clamp(4rem,8vw,6rem)]">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 id="exp-title" data-rise className="display text-[clamp(3rem,1.6rem+6vw,7rem)]">
          Where I've{" "}
          <mark className="bg-transparent bg-[linear-gradient(transparent_55%,var(--color-sun)_55%,var(--color-sun)_90%,transparent_90%)] px-[0.05em] text-inherit">worked</mark>
        </h2>
        <div data-slap aria-hidden="true" className="hidden w-[clamp(7rem,5rem+6vw,11rem)] flex-none rotate-6 md:block">
          <Angkot />
        </div>
      </div>

      <ol className="border-t-3 border-ink">
        {experience.map((job) => (
          <li
            key={`${job.place}-${job.when}`}
            data-rise
            className="grid items-start gap-2 border-b-2 border-dashed border-ink/25 py-5 md:grid-cols-[9.5rem_minmax(0,1fr)_minmax(0,1.4fr)] md:gap-[clamp(1rem,3vw,2rem)]"
          >
            <span className="-rotate-2 justify-self-start rounded-md border-2 border-ink bg-white px-2 py-0.5 font-mono text-xs whitespace-nowrap uppercase">{job.when}</span>
            <div>
              <p className="font-display text-[1.35rem] leading-[1.15] font-bold [font-stretch:85%]">{job.role}</p>
              <p className="hand text-[1.45rem] text-green">{job.place}</p>
            </div>
            <p className="text-ink-2">{job.line}</p>
          </li>
        ))}
      </ol>

      <h3 data-rise className="display mt-18 mb-8 text-[clamp(2rem,1.5rem+2vw,3rem)]">
        Tools I reach for
      </h3>
      <div className="grid gap-3">
        {toolSections.map((section, i) => (
          <ToolMarquee key={section.label} section={section} index={i} />
        ))}
      </div>
    </section>
  );
}

// One endless belt of tool chips. The list is rendered twice and the track wraps by exactly
// one copy, so the loop is seamless; short lists are repeated so a copy is wider than the screen.
// It drifts on its own, and can be dragged/swiped or scrolled sideways (trackpad, shift+wheel).
const SPEED = 40; // px per second

function ToolMarquee({ section, index }) {
  const trackRef = useRef(null);

  const seen = new Set();
  const chips = section.groups.flatMap((group) =>
    group.items.filter(([name]) => !seen.has(name) && seen.add(name)).map(([name, icon]) => ({ name, icon, t: group.t, group: group.title }))
  );
  const copy = Array.from({ length: Math.max(1, Math.ceil(16 / chips.length)) }, () => chips).flat();

  useEffect(() => {
    const track = trackRef.current;
    const box = track.parentElement;
    const dir = index % 2 ? 1 : -1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let x = 0;
    let half = track.scrollWidth / 2;
    let fling = 0; // px per frame left over from a drag, decays to 0
    let hovering = false;
    let drag = null;

    const ro = new ResizeObserver(() => (half = track.scrollWidth / 2));
    ro.observe(track);

    const tick = (_time, dt) => {
      if (!drag) {
        const drift = hovering || still.matches ? 0 : (SPEED * dir * dt) / 1000;
        x += drift + fling;
        fling *= 0.92;
        if (Math.abs(fling) < 0.05) fling = 0;
      }
      if (half > 0) x = (((x % half) + half) % half) - half; // keep x in [-half, 0)
      track.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);

    const onDown = (e) => {
      if (e.button !== 0) return;
      drag = { startX: e.clientX, startPos: x, lastX: e.clientX, moved: false };
      fling = 0;
      box.setPointerCapture(e.pointerId);
      box.classList.add("is-dragging");
    };
    const onMove = (e) => {
      if (!drag) return;
      x = drag.startPos + (e.clientX - drag.startX);
      fling = e.clientX - drag.lastX;
      drag.lastX = e.clientX;
    };
    const onUp = () => {
      if (!drag) return;
      drag = null;
      box.classList.remove("is-dragging");
    };
    const onEnter = (e) => (hovering = e.pointerType === "mouse");
    const onLeave = () => (hovering = false);
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical scroll stays with the page
      e.preventDefault();
      x -= e.deltaX;
    };

    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerup", onUp);
    box.addEventListener("pointercancel", onUp);
    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerup", onUp);
      box.removeEventListener("pointercancel", onUp);
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("wheel", onWheel);
    };
  }, [index]);

  return (
    <div>
      <ul className="sr-only">
        {chips.map((c) => (
          <li key={c.name}>
            {c.name} ({c.group})
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="bleed marquee py-2">
        <div ref={trackRef} className="marquee-track">
          {[0, 1].map((half) => (
            <ul key={half} className="flex flex-none gap-3 pr-3 pb-1">
              {copy.map((c, j) => (
                <li
                  key={`${c.name}-${j}`}
                  style={{ "--t": c.t }}
                  className="inline-flex flex-none items-center gap-2 rounded-full border-2 border-ink bg-(--t) py-1.5 pr-4 pl-1.5 text-[1.05rem] font-semibold whitespace-nowrap shadow-hard-sm"
                >
                  <span className="grid size-8 place-items-center rounded-full border-2 border-ink bg-white">
                    <img src={c.icon} alt="" loading="lazy" draggable={false} className="size-5 object-contain" />
                  </span>
                  {c.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
