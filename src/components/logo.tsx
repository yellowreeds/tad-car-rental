import { useId } from "react";

// Chunky TAD lettering after the company card; the D is cut by two thin stripes.
export function LogoMark({ className = "h-8", light = false }: { className?: string; light?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 128 42" className={className} role="img" aria-label="TAD">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#151f6b" />
          <stop offset="1" stopColor="#2f6dc4" />
        </linearGradient>
      </defs>
      <g fill={light ? "#ffffff" : `url(#${id})`} fillRule="evenodd">
        <path d="M0 1h41v10H26v30H15V11H0z" />
        <path d="M43 41 58 1h12l15 40H73l-3-9H58l-3 9zM61 24h6l-3-9z" />
        <path d="M91 1h14c14 0 22 9 22 20s-8 20-22 20H91zM102 11v20h3c7 0 10-5 10-10s-3-10-10-10z" />
      </g>
      <g fill={light ? "#2432a3" : "#f6f3ea"}>
        <rect x="96" y="1" width="1.6" height="40" />
        <rect x="99.2" y="1" width="1.6" height="40" />
      </g>
    </svg>
  );
}

export function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark light={light} className="h-7" />
      <span className={`hidden text-sm font-semibold sm:block ${light ? "text-white" : "text-brand-ink"}`}>{name}</span>
    </span>
  );
}
