// Fetches one real photo per car from Wikimedia Commons, with licence and author.
// Same method as github.com/trustcarinfo/carapi (MIT): Wikidata model entity -> its image (P18) -> Commons imageinfo.
// Ids: c = fleet car, n = new-car model, t = commercial vehicle.
// Run: node scripts/fetch-car-photos.mjs   (writes public/cars/<id>.jpg and data/photos.json)
import { mkdir, writeFile, readFile } from "node:fs/promises";

const UA = "car-rental-prototype/1.0 (local build script, fetches one image per model)";
const QUERIES = {
  c001: "Genesis G80", c002: "Chevrolet Trailblazer", c003: "Kia Carnival", c004: ["Hyundai Avante", "Hyundai Elantra"],
  c005: "Hyundai Palisade", c006: "Kia Sorento", c007: "Tesla Model Y", c008: "Kia EV3",
  c009: "Hyundai Grandeur", c010: "Kia Morning", c011: "Hyundai Staria", t001: "Hyundai Porter",
  n001: ["Hyundai Avante", "Hyundai Elantra"], n002: "Kia Sorento", n003: "Kia EV3", n004: "Kia Carnival", n005: "Tesla Model Y", n006: "Genesis GV70",
  t002: ["Tata Daewoo Prima", "Daewoo Prima", "Tata Prima"], t003: "Mercedes-Benz Actros", t004: "Volvo FH",
};

const api = async (base, params, tries = 5) => {
  const r = await fetch(`${base}?${new URLSearchParams({ format: "json", origin: "*", ...params })}`, { headers: { "User-Agent": UA } });
  if (r.status === 429 && tries > 1) { await sleep(6000); return api(base, params, tries - 1); } // rate limited: wait, retry
  if (!r.ok) throw new Error(`${base} ${r.status}`);
  return r.json();
};
const wd = (p) => api("https://www.wikidata.org/w/api.php", p);
const strip = (html = "") => html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function resolve(query, queries) {
  const found = await wd({ action: "wbsearchentities", search: query, language: "en", limit: "10", type: "item" });
  const ids = found.search.map((s) => s.id);
  if (!ids.length) return null;
  const { entities } = await wd({ action: "wbgetentities", ids: ids.join("|"), props: "claims|labels" });
  for (const id of ids) {
    const c = entities[id]?.claims ?? {};
    // A manufactured vehicle: has a manufacturer and an image (carapi's filter, minus its class list).
    const label = entities[id].labels?.en?.value ?? "";
    // The matched model must carry the model word we asked for (an i30 is not an Avante).
    const named = [queries].flat().some((q) => label.toLowerCase().includes(q.split(" ").pop().toLowerCase()));
    if (c.P176 && c.P18 && named) return { id, label: entities[id].labels?.en?.value ?? query, file: c.P18[0].mainsnak.datavalue.value };
  }
  return null;
}

async function commons(file) {
  const q = await api("https://commons.wikimedia.org/w/api.php", {
    action: "query", titles: `File:${file}`, prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "1000",
  });
  const info = Object.values(q.query.pages)[0].imageinfo?.[0];
  if (!info) return null;
  const m = info.extmetadata ?? {};
  return {
    thumb: info.thumburl, page: info.descriptionurl,
    author: strip(m.Artist?.value) || "Unknown", license: m.LicenseShortName?.value ?? "Unknown", licenseUrl: m.LicenseUrl?.value ?? null,
  };
}

const out = {};
const prev = await readFile("data/photos.json", "utf8").then(JSON.parse).catch(() => ({}));
await mkdir("public/cars", { recursive: true });
for (const [id, queries] of Object.entries(QUERIES)) {
  if (prev[id]) continue; // already fetched
  const query = [queries].flat()[0];
  try {
    let hit = null;
    for (const q of [queries].flat()) { hit = await resolve(q, queries); if (hit) break; await sleep(1500); }
    const meta = hit && (await commons(hit.file));
    if (!meta) { console.log(`${id} ${query}: no photo`); continue; }
    const res = await fetch(meta.thumb, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`image ${res.status}`);
    await writeFile(`public/cars/${id}.jpg`, Buffer.from(await res.arrayBuffer()));
    out[id] = {
      file: `/cars/${id}.jpg`, title: hit.label, reference: hit.id, source: meta.page,
      author: meta.author, license: meta.license, licenseUrl: meta.licenseUrl,
      attribution: `${hit.label}, ${meta.author} (${meta.license}), via Wikimedia Commons`,
    };
    console.log(`${id} ${query}: ${hit.label} | ${meta.license} | ${meta.author.slice(0, 40)}`);
  } catch (e) {
    console.log(`${id} ${query}: ERROR ${e.message}`);
  }
  await sleep(2500); // polite to Wikimedia
}
await writeFile("data/photos.json", JSON.stringify({ ...prev, ...out }, null, 2) + "\n");
