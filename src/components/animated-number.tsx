"use client";

import { useEffect, useRef, useState } from "react";

// A number that counts to its new value (450ms, ease-out) so a price change is seen, not just replaced.
// With reduced motion it jumps at once. Starts at its value, so the server render matches.
export function AnimatedNumber({ value, format }: { value: number; format: (v: number) => string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const a = from.current;
    const b = value;
    if (a === b) return;
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = quick ? 1 : Math.min(1, (t - start) / 450);
      const cur = Math.round(a + (b - a) * (1 - Math.pow(1 - p, 3)));
      from.current = cur;
      setShown(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className="tnum">{format(shown)}</span>;
}
