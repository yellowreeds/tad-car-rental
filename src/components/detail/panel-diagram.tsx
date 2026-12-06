import type { Car } from "@/lib/schema";
import { panelIds } from "@/lib/schema";

// Top-down car, front at the top. Panels that were repaired or replaced are filled in.
const shapes: Record<(typeof panelIds)[number], [number, number, number, number, number]> = {
  frontBumper: [44, 6, 112, 24, 12],
  hood: [48, 34, 104, 70, 10],
  fenderFL: [22, 46, 22, 64, 10],
  fenderFR: [156, 46, 22, 64, 10],
  doorFL: [22, 114, 22, 58, 6],
  doorFR: [156, 114, 22, 58, 6],
  doorRL: [22, 176, 22, 56, 6],
  doorRR: [156, 176, 22, 56, 6],
  roof: [48, 112, 104, 122, 16],
  quarterRL: [22, 236, 22, 60, 10],
  quarterRR: [156, 236, 22, 60, 10],
  trunk: [48, 238, 104, 58, 10],
  rearBumper: [44, 300, 112, 24, 12],
};
const fillFor = { "sheet-metal": "#2432a3", replaced: "#b3206b" } as const;

export function PanelDiagram({ exterior, className }: { exterior: Car["inspection"]["exterior"]; className?: string }) {
  return (
    <svg viewBox="0 0 200 330" className={className} aria-hidden>
      {[58, 250].flatMap((y) => [10, 180].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="10" height="34" rx="4" fill="#12163a" />))}
      {panelIds.map((id) => {
        const [x, y, w, h, r] = shapes[id];
        const state = exterior[id];
        return <rect key={id} x={x} y={y} width={w} height={h} rx={r} fill={state ? fillFor[state] : "#e9ecf5"} stroke={state ? fillFor[state] : "#aab2cc"} strokeWidth="1.5" />;
      })}
    </svg>
  );
}
