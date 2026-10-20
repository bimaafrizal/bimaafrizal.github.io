import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin, MotionPathPlugin, ScrollToPlugin, useGSAP);

export { gsap, ScrollTrigger, Draggable, useGSAP };

// Glide to an in-page section. Going up, leave room for the nav (it reappears);
// going down it hides, so the section can sit flush with the top.
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY;
  const goingUp = top < window.scrollY;
  const offset = goingUp ? (document.querySelector("header")?.offsetHeight ?? 0) : 0;
  const distance = Math.abs(top - offset - window.scrollY);
  gsap.to(window, {
    scrollTo: { y: Math.max(0, top - offset), autoKill: true },
    duration: gsap.utils.clamp(0.6, 1.6, distance / 2500),
    ease: "power3.inOut",
    overwrite: true,
  });
  history.pushState(null, "", `#${id}`);
}

// onClick handler for <a href="#id"> links.
export function smoothAnchor(e) {
  const id = e.currentTarget.getAttribute("href")?.slice(1);
  if (!id || !document.getElementById(id)) return;
  e.preventDefault();
  scrollToSection(id);
}

export const asset = (path) => `${import.meta.env.BASE_URL}asset/${path}`;
