import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

// The part of a path that is actually on screen inside `box`, as [start, end] progress.
function visibleRange(path, box, inset) {
  const ctm = path.getScreenCTM();
  if (!ctm) return [0, 1];
  const { left, right } = box.getBoundingClientRect();
  const len = path.getTotalLength();
  const xAt = (t) => {
    const pt = path.getPointAtLength((len * t) / 200);
    return new DOMPoint(pt.x, pt.y).matrixTransform(ctm).x;
  };
  let start = 0;
  let end = 1;
  for (let t = 0; t <= 200; t++) {
    if (xAt(t) >= left + inset) {
      start = t / 200;
      break;
    }
  }
  for (let t = 200; t >= 0; t--) {
    if (xAt(t) <= right - inset) {
      end = t / 200;
      break;
    }
  }
  return end > start ? [start, end] : [0, 1];
}

// GSAP folds CSS translate/rotate/scale into an inline transform while it animates;
// clearing them afterwards hands the element back to its Tailwind tilt and hover classes.
export const CLEAR_TRANSFORMS = "transform,translate,rotate,scale";

// Page-wide scroll reveals: [data-rise], [data-slap], [data-tape], roads ([data-draw]) and riders ([data-ride]).
export default function ScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.batch("[data-rise]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.from(els, { y: 48, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, clearProps: CLEAR_TRANSFORMS }),
      });
      ScrollTrigger.batch("[data-slap]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.from(els, {
            scale: 1.5,
            opacity: 0,
            rotate: () => gsap.utils.random(-25, 25),
            duration: 0.55,
            ease: "back.out(1.7)",
            stagger: 0.07,
            clearProps: CLEAR_TRANSFORMS,
          }),
      });
      ScrollTrigger.batch("[data-tape]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.from(els, { scaleX: 0, transformOrigin: "0 50%", duration: 0.45, ease: "power2.out", stagger: 0.06, clearProps: `${CLEAR_TRANSFORMS},transformOrigin` }),
      });

      gsap.utils.toArray("[data-draw]").forEach((path) => {
        gsap.fromTo(
          path,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: path.ownerSVGElement ?? path, start: "clamp(top 95%)", end: "clamp(top 55%)", scrub: 0.8 } }
        );
      });

      // Riders depend on layout, so rebuild them on resize.
      let rides = [];
      const buildRides = () => {
        rides.splice(0).forEach((tl) => {
          tl.scrollTrigger?.kill();
          tl.kill();
        });
        gsap.utils.toArray("[data-ride]").forEach((rider) => {
          const path = document.querySelector(rider.dataset.ride);
          const section = rider.closest("section");
          if (!path || !section) return;
          const [start, end] = visibleRange(path, section, rider.offsetWidth * 0.6);
          const tl = gsap.timeline({
            scrollTrigger: { trigger: path.ownerSVGElement ?? path, start: "clamp(top 55%)", end: "clamp(top -15%)", scrub: 0.8 },
          });
          tl.to(rider, { ease: "none", motionPath: { path, align: path, alignOrigin: [0.5, 0.78], autoRotate: true, start, end } }).to(
            rider.querySelectorAll(".wheel"),
            { rotation: "+=3600", transformOrigin: "50% 50%", ease: "none" },
            0
          );
          tl.progress(0.001).progress(0);
          rides.push(tl);
        });
      };
      buildRides();

      let timer = 0;
      const onResize = () => {
        clearTimeout(timer);
        timer = setTimeout(buildRides, 250);
      };
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        rides.forEach((tl) => tl.kill());
      };
    });
  });
  return null;
}
