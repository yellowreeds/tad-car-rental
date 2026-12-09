// The public address of the site (the Vercel URL for now; set it here when a real domain exists).
export const SITE = "https://tad-car-rental.vercel.app";

// Canonical and per-language alternates for one page, so search engines pair /ko and /en versions.
export const alternates = (lang: string, path: string) => ({
  canonical: `/${lang}${path}`,
  languages: { ko: `/ko${path}`, en: `/en${path}`, "x-default": `/ko${path}` },
});
