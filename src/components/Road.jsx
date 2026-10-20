import { Angkot, Scooter } from "./Stickers";

const riders = { scooter: Scooter, angkot: Angkot };

// A kerbed road that draws itself in on scroll, with a vehicle that drives along it.
export default function Road({ id, d, viewBox, className = "", rider }) {
  const Rider = riders[rider];
  return (
    <>
      <svg className={`road ${className}`} viewBox={viewBox} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <defs>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="-400" y="-400" width="2200" height="1800">
            <path className="road-reveal" data-draw pathLength="1" d={d} />
          </mask>
        </defs>
        <g mask={`url(#${id}-mask)`}>
          <path className="road-kerb" d={d} />
          <path className="road-kerb-stripes" d={d} />
          <path className="road-tar" d={d} />
          <path id={id} className="road-lane" d={d} />
        </g>
      </svg>
      {Rider && (
        <div className="rider" data-ride={`#${id}`} aria-hidden="true">
          <Rider />
        </div>
      )}
    </>
  );
}
