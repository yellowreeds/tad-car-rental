// Mobile numbers only: 010-0000-0000. Typing is turned into that shape as you go, and nothing else gets in.
export const isMobile = (v: string) => /^010-\d{4}-\d{4}$/.test(v);

// `previous` is returned when the new text cannot be the start of a 010 number.
export function formatPhone(raw: string, previous: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (!"010".startsWith(d.slice(0, 3))) return previous;
  return d.length <= 3 ? d : d.length <= 7 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}
