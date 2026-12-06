import Image from "next/image";

// The company's own logo (public/tad-logo.png, trimmed from public/logo.png). It is a one-colour navy mark,
// so on dark grounds (`light`) it is shown in white.
export function LogoMark({ className = "h-7", light = false }: { className?: string; light?: boolean }) {
  return (
    <Image
      src="/tad-logo.png"
      alt="TAD"
      width={640}
      height={201}
      priority
      className={`${className} w-auto ${light ? "brightness-0 invert" : ""}`}
    />
  );
}
