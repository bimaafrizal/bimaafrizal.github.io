import { asset } from "../lib/gsap";
import { does, education, profile, stats } from "../data";

const stickyTilt = ["rotate-3", "-rotate-[2.5deg]", "rotate-2"];

function OpenToWork() {
  return (
    <img
      src={asset("opentowork.png")}
      alt="#OpenToWork"
      loading="lazy"
      className="pointer-events-none absolute inset-x-0 bottom-0 aspect-square w-full"
    />
  );
}

export function Polaroid({ src, alt, caption, tape = "var(--color-sky)", className = "", openToWork = false }) {
  return (
    <figure data-slap className={`relative bg-white px-3 pt-3 shadow-lift ${className}`}>
      <span data-tape className="tape" style={{ "--t": tape }} />
      <div className="relative">
        <img src={src} alt={alt} loading="lazy" className="block aspect-[4/5] w-full object-cover object-[50%_30%]" />
        {openToWork && <OpenToWork />}
      </div>
      <figcaption className="hand pt-2 pb-3 text-center text-[1.45rem]">{caption}</figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <>
      <section
        id="about"
        aria-labelledby="about-title"
        className="wrap grid grid-cols-1 items-start gap-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(4rem,10vw,8rem)] md:grid-cols-2 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)_minmax(0,0.75fr)]"
      >
        <Polaroid
          src={asset("bima.png")}
          alt="Portrait of Bima Afrizal"
          caption="me, before the bugs"
          openToWork
          className="mt-8 w-full max-w-64 -rotate-5 justify-self-center lg:max-w-none"
        />

        <div
          data-rise
          className="binder ruled relative order-first grid gap-4 rounded-lg border-3 border-ink bg-white bg-[position:0_14px] px-[clamp(1.25rem,3vw,2.5rem)] pt-10 pb-8 shadow-hard-lg md:col-span-2 lg:order-none lg:col-span-1"
        >
          <h2 id="about-title" className="display text-[clamp(2.4rem,1.6rem+2.6vw,3.6rem)]">
            A bit about me
          </h2>
          <p className="text-ink-2">
            I'm a software developer with a Computer Science background from Bina Nusantara University and Sebelas Maret University. I build web and mobile applications,
            and lately mostly the backend underneath them: Go and Laravel services, PostgreSQL and MongoDB, queues with RabbitMQ.
          </p>
          <p className="text-ink-2">
            I've shipped data platforms used by thousands of institutions across Indonesia, Flutter apps and plenty of company sites. I enjoy a challenge,
            I'm happiest in a team that talks things through, and I'm always learning the next thing.
          </p>
          <ul aria-label="What I do" className="mt-1 flex flex-wrap gap-2">
            {does.map((d, i) => (
              <li
                key={d.label}
                data-slap
                style={{ "--t": d.t }}
                className={`rounded-lg border-2 border-ink bg-(--t) px-3 py-1 text-[0.9rem] font-bold shadow-hard-xs ${i % 2 ? "rotate-[1.5deg]" : "-rotate-2"}`}
              >
                {d.label}
              </li>
            ))}
          </ul>
          <p className="hand text-[1.45rem] text-green">now: building information systems at the Ministry of Industry.</p>
          <p className="hand -rotate-1 text-xl text-muted">“{profile.motto}”</p>
        </div>

        <div className="grid gap-6 pt-4">
          {stats.map((s, i) => (
            <p key={s.big} data-slap style={{ "--t": s.t }} className={`sticky-note ${stickyTilt[i]}`}>
              <b className="display text-[clamp(1.9rem,1.4rem+1.4vw,2.6rem)]">{s.big}</b>
              <span className="text-[0.95rem] leading-[1.4]">{s.small}</span>
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="edu-title" className="wrap grid justify-items-center gap-8 pb-[clamp(5rem,10vw,8rem)]">
        <h2 id="edu-title" className="hand -rotate-2 text-[clamp(1.6rem,1.3rem+1vw,2.1rem)]">
          where I studied ↓
        </h2>
        <ol className="grid w-full max-w-[62rem] gap-8 md:grid-cols-3">
          {education.map((e, i) => (
            <li
              key={e.school}
              data-slap
              className={`relative grid gap-1.5 rounded-xl border-3 border-ink bg-white p-5 pt-7 shadow-hard-md ${["-rotate-2", "rotate-1", "-rotate-1"][i]}`}
            >
              <span data-tape className="tape" style={{ "--t": e.t }} />
              <span className="justify-self-start rounded-md border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[0.72rem] uppercase">{e.when}</span>
              <h3 className="font-display text-[1.35rem] leading-tight font-bold [font-stretch:85%]">{e.school}</h3>
              <p className="hand text-[1.4rem] text-green">{e.degree}</p>
              {e.gpa && (
                <p className="font-mono text-sm">
                  GPA <b className="rounded-full border-2 border-ink bg-(--t) px-2" style={{ "--t": e.t }}>{e.gpa}</b>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
