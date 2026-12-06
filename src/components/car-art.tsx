import { useId } from "react";
import type { Car } from "@/lib/schema";

// Side-profile mock-ups drawn in SVG: stand-ins until real photos exist. Body colour comes from the data.
// `cuts` are door seams, `handles` door handles; both sit in body space (stretched with it).
const shapes = {
  sedan: {
    body: "M16 118C16 104 34 100 66 96L112 70C128 58 156 52 192 52H250C282 52 304 66 322 86L362 94C380 98 386 108 386 120V130H16Z",
    glass: ["M124 84L142 68C150 64 160 62 172 62H204V86Z", "M214 62H248C270 62 286 72 300 88H214Z"],
    cuts: [131, 209, 300], handles: [190, 282], wheels: [96, 306],
  },
  suv: {
    body: "M14 120C14 102 28 98 54 94L84 66C92 58 104 54 118 54H286C306 54 320 62 332 78L366 90C382 94 388 106 388 120V132H14Z",
    glass: ["M98 86L112 66C115 63 119 62 124 62H196V88Z", "M206 62H282C296 62 306 70 316 88H206Z"],
    cuts: [100, 201, 302], handles: [182, 286], wheels: [96, 308],
  },
  van: {
    body: "M14 126C14 100 18 70 34 58C40 54 48 52 58 52H290C312 52 326 62 338 82L370 92C384 96 388 108 388 122V132H14Z",
    glass: ["M46 62H110V90H40C40 78 42 68 46 62Z", "M120 62H212V90H120Z", "M222 62H290C304 62 312 70 322 90H222Z"],
    cuts: [116, 216, 304], handles: [200, 290], wheels: [96, 308],
  },
  truck: {
    body: "M18 82H228V132H18ZM236 132V74C236 62 244 54 256 54H300C316 54 326 62 334 76L366 90C380 94 388 106 388 120V132Z",
    glass: ["M248 64H298C308 64 316 70 322 84H248Z"],
    cuts: [244, 322], handles: [312], wheels: [96, 316],
  },
} as const;

export function CarArt({ car, className, reflect = false }: { car: Pick<Car, "bodyType" | "colorHex">; className?: string; reflect?: boolean }) {
  const id = useId().replace(/:/g, "");
  const s = shapes[car.bodyType === "compact" ? "suv" : car.bodyType];
  const compact = car.bodyType === "compact";
  const rim = [0, 72, 144, 216, 288];
  const body = (
    <g id={`${id}c`} transform={compact ? "translate(200 150) scale(.9) translate(-200 -150)" : undefined}>
      {/* Stretch the silhouette upward from the sill line; wheels stay round. */}
      <g transform="translate(0 132) scale(1 1.32) translate(0 -132)">
        <path d={s.body} fill={car.colorHex} />
        <path d={s.body} fill={`url(#${id}g)`} />
        {s.cuts.map((x) => (
          <path key={x} d={`M${x} 90V126`} stroke="#000" strokeOpacity=".22" strokeWidth="1.2" />
        ))}
        {s.handles.map((x) => (
          <rect key={x} x={x} y="95" width="13" height="3" rx="1.5" fill="#000" fillOpacity=".3" />
        ))}
        <path d="M30 108H372" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" />
        <rect x="14" y="122" width="374" height="9" fill="#000" fillOpacity=".28" clipPath={`url(#${id}b)`} />
        {s.glass.map((d) => (
          <g key={d}>
            <path d={d} fill="#1b2350" opacity=".92" />
            <path d={d} fill={`url(#${id}s)`} />
          </g>
        ))}
        <rect x="372" y="100" width="12" height="8" rx="2" fill="#fff6c9" />
        <rect x="14" y="102" width="8" height="12" rx="2" fill="#d6204a" />
      </g>
      {s.wheels.map((x) => (
        <g key={x} transform={`translate(${x} 132)`}>
          <circle r="35" fill="#0b0f2e" />
          <circle r="27" fill="#15161b" />
          <circle r="21" fill="#2a2d3c" />
          <circle r="16" fill="#d4d8e3" />
          {rim.map((a) => (
            <rect key={a} x="-2" y="-16" width="4" height="13" fill="#8f96ab" transform={`rotate(${a})`} />
          ))}
          <circle r="5" fill="#707790" />
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox={reflect ? "0 14 400 222" : "0 14 400 164"} className={className} aria-hidden>
      <defs>
        <clipPath id={`${id}b`}>
          <path d={s.body} />
        </clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".42" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}k`}>
          <rect x="0" y="164" width="400" height="72" fill={`url(#${id}m)`} />
        </mask>
      </defs>
      <ellipse cx="200" cy="165" rx="178" ry="8" fill="#0a1040" opacity=".28" />
      {body}
      {reflect && (
        <g mask={`url(#${id}k)`} opacity=".5">
          <use href={`#${id}c`} transform="translate(0 334) scale(1 -1)" />
        </g>
      )}
    </svg>
  );
}
