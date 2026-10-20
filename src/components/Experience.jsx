import { experience, tools } from "../data";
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

      <h3 data-rise className="display mt-18 mb-6 text-[clamp(2rem,1.5rem+2vw,3rem)]">
        Tools I reach for
      </h3>
      <dl className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((group) => (
          <div
            key={group.title}
            data-rise
            style={{ "--t": group.t }}
            className="grid content-start gap-3 rounded-2xl border-3 border-ink bg-(--t) px-5 pt-5 pb-6 shadow-hard-md transition-[translate,rotate] duration-250 ease-pop hover:-translate-y-1 hover:-rotate-1"
          >
            <dt className="display text-[1.6rem]">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map(([name, icon]) => (
                  <li key={name} className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white py-0.5 pr-2.5 pl-1 text-[0.9rem] font-semibold">
                    <img src={icon} alt="" loading="lazy" className="size-5 object-contain" />
                    {name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
