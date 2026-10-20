import { useRef } from "react";
import { gsap, Draggable, smoothAnchor, useGSAP } from "../lib/gsap";
import { profile } from "../data";
import { Sticker } from "./Stickers";
import Rotator from "./Rotator";
import { CLEAR_TRANSFORMS } from "./ScrollFx";

const stickers = [
  { name: "angkot", x: 3, y: 64, r: -8, w: 11 },
  { name: "scooter", x: 15, y: 82, r: 4, w: 9 },
  { name: "cursor", x: 72, y: 16, r: 6, w: 9 },
  { name: "coin", x: 86, y: 58, r: 12, w: 6.5 },
  { name: "terminal", x: 6, y: 12, r: -5, w: 9 },
  { name: "database", x: 88, y: 32, r: -6, w: 4.6 },
  { name: "braces", x: 84, y: 78, r: -10, w: 5.5 },
  { name: "spark", x: 30, y: 4, r: 0, w: 4 },
  { name: "mug", x: 64, y: 80, r: 8, w: 6 },
];

const tagColors = ["var(--color-pink)", "var(--color-sun)", "var(--color-mint)", "var(--color-sky)"];
const tagSpots = [
  "md:-top-5 md:-left-28 md:-rotate-8",
  "md:-top-11 md:-right-12 md:rotate-6",
  "md:-bottom-5 md:-left-20 md:rotate-5",
  "md:-bottom-9 md:-right-18 md:-rotate-5",
];

export default function Hero() {
  const board = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
        const motion = conditions.motion;

        if (motion) {
          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .from(".hero-hello", { y: 20, opacity: 0, duration: 0.5 })
            .from(".name-letter", { yPercent: 110, rotate: () => gsap.utils.random(-14, 14), duration: 0.8, ease: "back.out(1.8)", stagger: 0.06 }, "-=0.2")
            .from(".sel", { scale: 1.08, opacity: 0, duration: 0.4 }, "-=0.35")
            .from(".sel-measure", { opacity: 0, y: 6, duration: 0.3 }, "<0.1")
            .from(".hero-tag", { scale: 0, rotate: () => gsap.utils.random(-30, 30), duration: 0.55, ease: "back.out(2.2)", stagger: 0.08 }, "-=0.2")
            .from(".hero-line", { y: 24, opacity: 0, duration: 0.6 }, "-=0.3")
            .fromTo(".scribble path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, "-=0.1")
            .from(".hero-actions > *", { y: 16, opacity: 0, stagger: 0.08, duration: 0.45, clearProps: CLEAR_TRANSFORMS }, "-=0.5")
            .from(".sticker", { scale: 1.7, opacity: 0, rotate: () => gsap.utils.random(-40, 40), duration: 0.5, ease: "back.out(1.6)", stagger: { each: 0.09, from: "random" } }, "-=0.7");
        }

        // Vehicles idle: wheels spin and the body bobs; the scooter also wobbles forward and back.
        const idle = new Map();
        const startIdle = (el) => {
          if (!motion) return;
          const fast = el.classList.contains("sticker-scooter");
          const tweens = [
            gsap.to(el.querySelectorAll(".wheel"), { rotation: "+=360", transformOrigin: "50% 50%", duration: fast ? 1.1 : 2.6, ease: "none", repeat: -1 }),
            gsap.to(el.querySelector(".bob"), { y: fast ? -1.5 : -2.5, duration: fast ? 0.16 : 0.38, ease: "sine.inOut", yoyo: true, repeat: -1 }),
          ];
          if (fast) tweens.push(gsap.to(el.querySelector("svg"), { x: 10, rotation: 3, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 }));
          idle.set(el, tweens);
        };
        gsap.utils.toArray(".sticker-angkot, .sticker-scooter", board.current).forEach(startIdle);

        // While dragged, vehicles face the direction of travel and their wheels roll.
        const steer = (el, dx) => {
          if (!el.querySelector(".wheel") || Math.abs(dx) < 0.3) return;
          gsap.set(el.querySelectorAll(".wheel"), { rotation: `+=${dx * 5}`, transformOrigin: "50% 50%" });
          gsap.to(el.querySelector("svg"), { scaleX: dx < 0 ? -1 : 1, x: 0, rotation: 0, duration: 0.18, overwrite: "auto" });
          gsap.to(el, { rotation: gsap.utils.clamp(-9, 9, dx * 1.2), duration: 0.2, overwrite: "auto" });
        };
        const settle = (el) => {
          gsap.to(el, { rotation: 0, duration: 0.4, ease: "back.out(2)" });
          if (idle.has(el)) startIdle(el);
        };

        let z = 10;
        const drags = Draggable.create(".sticker", {
          bounds: board.current,
          inertia: motion,
          onPress() {
            z += 1;
            idle.get(this.target)?.forEach((t) => t.kill());
            gsap.to(this.target, { scale: 1.08, zIndex: z, duration: 0.2 });
          },
          onDrag() {
            steer(this.target, this.deltaX);
          },
          onThrowUpdate() {
            steer(this.target, this.deltaX);
          },
          onRelease() {
            gsap.to(this.target, { scale: 1, duration: 0.35, ease: "back.out(2)" });
            gsap.delayedCall(0.05, () => !this.isThrowing && settle(this.target));
          },
          onThrowComplete() {
            settle(this.target);
          },
        });
        return () => drags.forEach((d) => d.kill());
      });
    },
    { scope: board }
  );

  return (
    <section id="home" aria-labelledby="hero-name">
      <div
        ref={board}
        className="relative mx-auto grid min-h-[calc(100svh-62px)] max-w-[86rem] content-start justify-items-center gap-6 px-[clamp(1.25rem,4vw,2.5rem)] pt-24 pb-30 text-center md:pt-[clamp(3rem,8vw,5rem)] md:place-content-center md:pb-[clamp(4rem,8vw,6rem)]"
      >
        {stickers.map((s) => (
          <div
            key={s.name}
            aria-hidden="true"
            className={`sticker sticker-${s.name}`}
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}em`, rotate: `${s.r}deg` }}
          >
            <Sticker name={s.name} />
          </div>
        ))}

        <p className="hero-hello hand inline-flex -rotate-4 items-end gap-1 text-[clamp(1.7rem,1.3rem+1.2vw,2.4rem)]">
          <span>
            <Rotator items={profile.greetings} />, I'm
          </span>
          <svg viewBox="0 0 60 40" aria-hidden="true" className="h-auto w-[2.6rem]">
            <path d="M4 6 C20 4 40 10 46 30 M38 24 L46 31 L52 22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>

        <div className="relative mt-2 mb-4 flex flex-wrap justify-center gap-2 md:block">
          <h1
            id="hero-name"
            aria-label={profile.full}
            className="mb-4 flex basis-full justify-center font-display text-[clamp(4.4rem,1.5rem+13vw,13.5rem)] leading-[0.82] font-extrabold tracking-[-0.015em] text-ink uppercase [font-stretch:75%] [text-shadow:0.05em_0.05em_0_var(--color-sun)] md:mb-0"
          >
            {profile.first.split("").map((ch, i) => (
              <span key={i} aria-hidden="true" className="inline-block overflow-clip px-[0.01em] [overflow-clip-margin:0.12em]">
                <span className="name-letter inline-block">{ch}</span>
              </span>
            ))}
          </h1>

          {/* a Figma-style selection box around the name */}
          <div aria-hidden="true" className="sel pointer-events-none absolute -inset-x-[1.1rem] -top-[0.6rem] -bottom-[0.9rem] hidden border-2 border-fig md:block">
            <i className="sel-handle -top-1.5 -left-1.5" />
            <i className="sel-handle -top-1.5 -right-1.5" />
            <i className="sel-handle -bottom-1.5 -left-1.5" />
            <i className="sel-handle -right-1.5 -bottom-1.5" />
            <span className="sel-measure absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-[3px] bg-fig px-[0.45rem] py-[0.1rem] font-mono text-[0.7rem] whitespace-nowrap text-white">
              200 OK · Hug × Hug
            </span>
          </div>

          {profile.tags.map((tag, i) => (
            <span
              key={tag}
              style={{ "--t": tagColors[i] }}
              className={`hero-tag z-[3] rounded-lg border-[2.5px] border-ink bg-(--t) px-3 pt-1.5 pb-[0.45rem] font-hand text-[1.1rem] leading-none font-bold whitespace-nowrap shadow-hard-sm md:absolute md:text-[clamp(1.15rem,0.9rem+0.8vw,1.55rem)] ${tagSpots[i]}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="hero-line relative z-[3] max-w-[40rem] text-[clamp(1.2rem,1rem+0.9vw,1.6rem)] leading-[1.4] font-medium text-balance">
          I build web and mobile apps people{" "}
          <span className="whitespace-nowrap">
            <span className="scribble relative inline-block">
              enjoy using
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-[0.35em] -left-[2%] h-[0.55em] w-[104%] overflow-visible">
                <path d="M3 12 C40 4 70 16 100 9 S160 5 197 11" pathLength="1" />
              </svg>
            </span>
            ,
          </span>{" "}
          and the backend services that keep them running.
        </p>

        <div className="hero-actions relative z-[3] flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <a className="chunky" href="#work" onClick={smoothAnchor}>
            See my work
          </a>
          <span className="hand text-2xl">
            or find me on{" "}
            <a className="hand-link" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>{" "}
            /{" "}
            <a className="hand-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </span>
        </div>

        <p className="relative z-[3] inline-flex -rotate-2 items-center gap-2 rounded-md border-2 border-dashed border-ink bg-paper px-3 py-1.5 font-mono text-[0.78rem] tracking-[0.06em] uppercase">
          <span aria-hidden="true" className="size-[0.55rem] rounded-full bg-leaf" />
          {profile.status} · {profile.location}
        </p>
      </div>
    </section>
  );
}
