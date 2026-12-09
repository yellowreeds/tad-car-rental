// One way to write a won amount. Korean puts the unit after the number (489,000원), English puts the sign before it (₩489,000).
export const currency = (lang: string) => (lang === "ko" ? { before: "", after: "원" } : { before: "₩", after: "" });
export const won = (v: number, lang: string) => `${currency(lang).before}${v.toLocaleString(lang)}${currency(lang).after}`;
