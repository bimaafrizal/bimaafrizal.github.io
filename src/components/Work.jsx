import { useRef, useState } from "react";
import { asset, Draggable, gsap, useGSAP } from "../lib/gsap";
import { projects } from "../data";
import Road from "./Road";

const pad = (n) => String(n).padStart(2, "0");
const host = (url) => (url ? new URL(url).hostname.replace(/^www\./, "") : null);
const tapes = [
  ["var(--color-sun)", "var(--color-mint)"],
  ["var(--color-pink)", "var(--color-sky)"],
  ["var(--color-mint)", "var(--color-lilac)"],
];

function Page({ p, i }) {
  const [tapeA, tapeB] = tapes[i % tapes.length];
  const domain = host(p.url);
  return (
    <article
      id={`page-${p.slug}`}
      aria-label={p.name}
      style={{ "--c": p.c }}
      className="page ruled absolute top-1/2 left-1/2 grid h-[min(74svh,40rem)] w-[86vw] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] content-start gap-6 rounded-[18px] border-3 border-ink bg-paper p-[clamp(1.25rem,2.5vw,2rem)] text-ink shadow-[0_34px_60px_-30px_rgb(10_6_30/0.75)] [backface-visibility:hidden] [background-image:repeating-linear-gradient(to_bottom,transparent_0_27px,var(--color-line)_27px_28px)] will-change-transform min-[901px]:aspect-[16/9.4] min-[901px]:h-auto min-[901px]:w-[min(62rem,84vw)] min-[901px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-[901px]:grid-rows-1 min-[901px]:content-stretch min-[901px]:gap-[clamp(1.25rem,3vw,2.5rem)]"
    >
      <div className="relative w-[78%] self-center min-[901px]:w-auto">
        <span className="tape top-[-12px] left-[18%] w-[84px] -rotate-12" style={{ "--t": tapeA }} />
        <span className="tape top-auto bottom-[-10px] left-[84%] w-[84px] rotate-10" style={{ "--t": tapeB }} />
        <div className="-rotate-2 bg-white p-[0.45rem] shadow-[0_16px_24px_-16px_rgb(20_18_24/0.5)]">
          <div aria-hidden="true" className="flex items-center gap-1 rounded-t bg-[#efecf6] px-2 pt-1 pb-1.5">
            <i className="size-[0.45rem] rounded-full bg-tangerine" />
            <i className="size-[0.45rem] rounded-full bg-sun" />
            <i className="size-[0.45rem] rounded-full bg-leaf" />
            <span className="ml-1.5 min-w-0 flex-1 truncate rounded-full bg-white px-2.5 py-px font-mono text-[0.62rem] text-muted">{domain ?? p.slug}</span>
          </div>
          <img src={asset(p.img)} alt={`${p.name} screenshot`} loading="lazy" className="block aspect-[16/10] w-full rounded-b object-cover object-top" />
        </div>
        {/* little colour swatch card peeking from behind the screenshot */}
        <div
          aria-hidden="true"
          className="absolute -right-[18%] -bottom-[14%] grid aspect-square w-[34%] rotate-7 place-items-center rounded-xl border-3 border-ink bg-(--c) shadow-hard min-[901px]:-right-[7%] min-[901px]:w-[26%]"
        >
          <span className="display text-[clamp(2rem,5vw,3.6rem)] [text-shadow:0.05em_0.05em_0_var(--color-paper)]">{pad(i + 1)}</span>
        </div>
      </div>

      <div className="grid min-w-0 content-start gap-2 min-[901px]:content-center min-[901px]:gap-3">
        <p className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.04em] text-muted uppercase">
          <span className="rounded-full border-2 border-ink bg-(--c) px-2 text-ink">{pad(i + 1)}</span>
          {p.kind}
        </p>
        <h3 className="font-display text-[2.4rem] leading-[0.85] font-extrabold uppercase [font-stretch:75%] min-[901px]:text-[clamp(2.4rem,1.4rem+3vw,4.4rem)]">{p.name}</h3>
        <p className="text-[0.92rem] leading-[1.45] text-ink-2 min-[901px]:text-base">{p.blurb}</p>
        <div className="flex gap-2 min-[901px]:flex-wrap">
          <p className="grid -rotate-[1.5deg] bg-pink px-2.5 pt-1.5 pb-2 text-[0.78rem] leading-[1.35] shadow-note min-[901px]:text-[0.85rem]">
            <b className="font-mono text-[0.65rem] font-medium tracking-[0.06em] uppercase opacity-70">Type</b>
            {p.kind}
          </p>
          <p className="grid min-w-0 flex-1 rotate-[1.5deg] bg-sky px-2.5 pt-1.5 pb-2 text-[0.78rem] leading-[1.35] shadow-note min-[901px]:flex-none min-[901px]:text-[0.85rem]">
            <b className="font-mono text-[0.65rem] font-medium tracking-[0.06em] uppercase opacity-70">Stack</b>
            {p.stack}
          </p>
        </div>
        {p.url && (
          <a className="page-link chunky chunky-sm justify-self-start text-[0.8rem]" href={p.url} target="_blank" rel="noreferrer" tabIndex={-1}>
            Visit {domain} ↗
          </a>
        )}
      </div>
      <span aria-hidden="true" className="page-shade pointer-events-none absolute -inset-[3px] rounded-[18px] bg-asphalt opacity-0" />
    </article>
  );
}

export default function Work() {
  const journal = useRef(null);
  const stage = useRef(null);
  const flip = useRef(null); // set while the animated journal is live
  const [active, setActive] = useState(0);
  const n = projects.length;

  const goTo = (target) => {
    const i = gsap.utils.clamp(0, n - 1, target);
    if (flip.current) flip.current(i);
    else document.getElementById(`page-${projects[i].slug}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + (e.key === "ArrowRight" ? 1 : -1));
    }
  };

  useGSAP(
    () => {
      const pages = gsap.utils.toArray(".page", journal.current);
      const shades = pages.map((p) => p.querySelector(".page-shade"));

      // Lay the pages out like a fanned notebook around the current (fractional) position.
      const layout = (pos) => {
        const wide = window.innerWidth > 900;
        const spread = wide ? 0.56 : 0.86;
        pages.forEach((page, i) => {
          const off = i - pos;
          const dist = Math.min(Math.abs(off), 3);
          gsap.set(page, {
            xPercent: -50 + Math.sign(off) * dist * spread * 100,
            yPercent: -50,
            rotationY: -gsap.utils.clamp(-1, 1, off) * (wide ? 42 : 30),
            z: -dist * (wide ? 220 : 140),
            scale: 1 - dist * 0.05,
            zIndex: 100 - Math.round(dist * 10),
            opacity: dist > 2.4 ? 0 : 1,
            pointerEvents: dist < 0.5 ? "auto" : "none",
          });
          gsap.set(shades[i], { opacity: Math.min(dist, 1) * 0.4 });
          const link = page.querySelector(".page-link");
          if (link) link.tabIndex = dist < 0.5 ? 0 : -1;
        });
      };

      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
        if (conditions.still) {
          journal.current.classList.add("is-static");
          return () => journal.current?.classList.remove("is-static");
        }
        const state = { p: 0 };
        layout(0);
        const show = (i) => {
          setActive(i);
          gsap.to(state, { p: i, duration: 0.7, ease: "power3.out", overwrite: true, onUpdate: () => layout(state.p) });
        };
        flip.current = show;

        // Drag / swipe sideways to flip; vertical swipes still scroll the page.
        const proxy = document.createElement("div");
        let startP = 0;
        const [drag] = Draggable.create(proxy, {
          trigger: stage.current,
          type: "x",
          onPress() {
            gsap.killTweensOf(state);
            startP = state.p;
          },
          onDrag() {
            const pageWidth = stage.current.offsetWidth * (window.innerWidth > 900 ? 0.5 : 0.8);
            state.p = gsap.utils.clamp(-0.3, n - 0.7, startP - (this.x - this.startX) / pageWidth);
            layout(state.p);
          },
          onRelease() {
            const moved = state.p - startP;
            let i = Math.round(state.p);
            // a short flick still turns one page
            if (i === Math.round(startP) && Math.abs(moved) > 0.12) i += Math.sign(moved);
            show(gsap.utils.clamp(0, n - 1, i));
          },
        });

        const onResize = () => layout(state.p);
        window.addEventListener("resize", onResize);
        return () => {
          flip.current = null;
          drag.kill();
          window.removeEventListener("resize", onResize);
        };
      });
    },
    { scope: journal }
  );

  return (
    <section id="work" aria-labelledby="work-title" className="band band-sun bg-sun pt-[clamp(3rem,8vw,5rem)]">
      <Road id="road-work" d="M-80 170 C200 80 360 300 600 240 S960 70 1280 190" viewBox="0 0 1200 800" className="h-[clamp(440px,62svh,640px)]" rider="scooter" />

      <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 id="work-title" data-rise className="display text-[clamp(3.6rem,1.8rem+8vw,9rem)] [text-shadow:0.05em_0.05em_0_var(--color-tangerine)]">
          Selected
          <br />
          work
        </h2>
        <p data-rise className="hand mt-14 -rotate-2 text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] md:mt-0">
          {n} projects · drag or use the arrows →
        </p>
      </div>

      <div ref={journal} className="journal grid h-[min(100svh,52rem)] grid-rows-[minmax(0,1fr)_auto] pt-6 pb-6">
        <div
          ref={stage}
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-roledescription="carousel"
          aria-label="Projects, use left and right arrow keys to flip"
          className="journal-stage relative cursor-grab touch-pan-y perspective-[1800px] transform-3d focus-visible:outline-offset-[-6px] active:cursor-grabbing"
        >
          {projects.map((p, i) => (
            <Page key={p.slug} p={p} i={i} />
          ))}
        </div>

        <div className="journal-controls relative z-[200] flex items-center justify-center gap-4 pt-4">
          <RoundButton label="Previous project" onClick={() => goTo(active - 1)} disabled={active === 0}>
            ←
          </RoundButton>
          <div className="grid justify-items-center gap-2">
            <ul className="flex gap-2">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    aria-label={`Go to ${p.name}`}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => goTo(i)}
                    style={{ "--c": p.c }}
                    className={`block size-[0.85rem] cursor-pointer rounded-full border-2 border-ink transition-[transform,background] duration-250 ease-pop ${
                      i === active ? "scale-135 bg-(--c)" : "bg-transparent"
                    }`}
                  />
                </li>
              ))}
            </ul>
            <p aria-live="polite" className="text-center font-mono text-[0.8rem] min-[901px]:min-w-44">
              {pad(active + 1)} / {pad(n)} · {projects[active].name}
            </p>
          </div>
          <RoundButton label="Next project" onClick={() => goTo(active + 1)} disabled={active === n - 1}>
            →
          </RoundButton>
        </div>
      </div>
      <p className="wrap pt-4 pb-16 text-[0.95rem] opacity-85">
        More on <a className="font-bold underline decoration-wavy decoration-tangerine underline-offset-4" href="https://github.com/bimaafrizal" target="_blank" rel="noreferrer">GitHub ↗</a>
      </p>
    </section>
  );
}

function RoundButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="size-12 cursor-pointer rounded-full border-[2.5px] border-ink bg-white text-xl font-bold text-ink shadow-hard-sm transition-[transform,box-shadow,opacity] duration-150 ease-pop enabled:hover:-translate-px enabled:hover:shadow-hard disabled:cursor-default disabled:opacity-35"
      {...props}
    >
      {children}
    </button>
  );
}
