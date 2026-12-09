import localFont from "next/font/local";

// One small file with just the characters this site uses (rebuild it with scripts/subset-font.py after adding new text).
// It is preloaded, so text paints in the right face at once; a character it lacks falls back to the system Korean font.
export const pretendard = localFont({ src: "./fonts/PretendardSubset.woff2", variable: "--font-pretendard", display: "swap", weight: "45 920" });
