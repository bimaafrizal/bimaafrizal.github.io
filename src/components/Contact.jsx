import { useState } from "react";
import { asset } from "../lib/gsap";
import { profile } from "../data";
import Road from "./Road";
import Rotator from "./Rotator";
import { Polaroid } from "./About";
import { Mug } from "./Stickers";

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
      <a
        href={`mailto:${email}`}
        className="text-[clamp(1.2rem,0.8rem+1.6vw,1.9rem)] font-extrabold tracking-[-0.01em] [overflow-wrap:anywhere] underline decoration-tangerine decoration-wavy decoration-2 underline-offset-[0.25em]"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-live="polite"
        className="cursor-pointer rounded-full border-[2.5px] border-ink bg-sun px-3.5 py-2 text-[0.85rem] leading-none font-bold text-ink shadow-hard-xs active:translate-0.5 active:shadow-none"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </p>
  );
}

const goodbyes = [
  { text: "matur nuwun for scrolling", gloss: "javanese: thank you" },
  { text: "sampai jumpa", gloss: "indonesian: see you" },
  { text: "ship it", gloss: "the developer's prayer" },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="band band-asphalt bg-asphalt pt-[clamp(4rem,8vw,6rem)] pb-8 text-paper">
      <Road id="road-contact" d="M-80 520 C220 600 380 380 620 430 S980 600 1280 470" viewBox="0 0 1200 700" className="h-full" rider="angkot" />

      <div className="wrap grid gap-[clamp(2.5rem,6vw,4rem)]">
        <div className="grid justify-items-center gap-2.5">
          <h2 id="contact-title" data-rise className="display text-center text-[clamp(3.6rem,1.6rem+9vw,10rem)] text-paper [text-shadow:0.05em_0.05em_0_var(--color-green)]">
            Let's build
            <br />
            something.
          </h2>
          <p className="hand -rotate-2 text-[clamp(1.3rem,1rem+1vw,1.8rem)] text-sun">ayo ngobrol · let's talk</p>
        </div>

        <div className="mx-auto grid w-full max-w-[58rem] items-center gap-[clamp(1.25rem,3vw,2.5rem)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
          <Polaroid
            src={asset("bima23.jpeg")}
            alt="Bima standing by a road at night"
            caption="somewhere on the road"
            tape="var(--color-pink)"
            className="w-full max-w-52 -rotate-7 justify-self-center text-ink md:max-w-60 lg:max-w-none"
          />

          <div data-rise className="ruled relative order-first grid gap-4 rounded-xl border-3 border-ink bg-paper p-[clamp(1.5rem,3vw,2.5rem)] text-ink shadow-hard-xl lg:order-none">
            <div className="absolute -top-6 -right-1.5 grid w-[4.5rem] rotate-9 justify-items-center gap-0.5 border-[2.5px] border-dashed border-ink bg-white px-2 pt-2 pb-1.5 md:-right-4 md:w-[5.5rem]">
              <Mug label="kopi dulu" />
              <span className="font-mono text-[0.62rem] tracking-[0.1em]">ID · 2026</span>
            </div>
            <p className="hand pr-16 text-[1.7rem] text-green">to: you, with a project in mind</p>
            <p className="max-w-[32rem] text-ink-2">
              Got a system to build, an API to untangle or an app to ship? I'm happy to chat, even if you just want to say hi. Email is the fastest way to reach me.
            </p>
            <CopyEmail email={profile.email} />
            <p className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a className="hand-link" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a className="hand-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="hand-link" href={profile.instagram} target="_blank" rel="noreferrer">
                Instagram ↗
              </a>
            </p>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t-2 border-dashed border-white/35 pt-5 text-[0.85rem]">
          <p>© 2026 {profile.full}</p>
          <p className="hand text-center text-[1.35rem]">
            <Rotator items={goodbyes} />
          </p>
          <p className="opacity-70">Built with React, Tailwind & GSAP</p>
        </footer>
      </div>
    </section>
  );
}
