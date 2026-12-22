import { readFile, stat } from "node:fs/promises";
import { join, isAbsolute } from "node:path";
import { createHash } from "node:crypto";
export const norm = (s) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const source = process.env.KHEBBICH_CATALOG?.trim();
const cache = new Map(),
  maxBytes = 5 * 1024 * 1024;
export const mode = !source ? "demo" : isAbsolute(source) ? "folder" : "remote";
export async function get(file) {
  if (!source)
    throw Error(
      "Set KHEBBICH_CATALOG to a release folder or trusted HTTPS base URL.",
    );
  if (cache.has(file)) return cache.get(file);
  if (
    !/^(data\/(curriculum_index|exam_planning_s1_2027|canevas)|lookup-(map|modules)|lookup\/[a-f0-9]{20})\.json$/.test(
      file,
    )
  )
    throw Error("Invalid catalog entry");
  let bytes;
  if (mode === "folder") {
    const path = join(source, file);
    if ((await stat(path)).size > maxBytes) throw Error();
    bytes = await readFile(path);
  } else {
    const base = new URL(source.endsWith("/") ? source : source + "/");
    if (
      base.protocol !== "https:" ||
      base.username ||
      base.password ||
      base.search ||
      base.hash
    )
      throw Error();
    const r = await fetch(new URL(file, base), {
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw Error();
    const chunks = [];
    let size = 0;
    for await (const c of r.body) {
      size += c.length;
      if (size > maxBytes) throw Error();
      chunks.push(c);
    }
    bytes = Buffer.concat(chunks);
  }
  if (
    file.startsWith("lookup/") &&
    createHash("sha256").update(bytes).digest("hex").slice(0, 20) !==
      file.slice(7, 27)
  )
    throw Error("Wrong shard");
  const value = JSON.parse(bytes.toString().replace(/^\uFEFF/, ""));
  if (cache.size >= 48) cache.delete(cache.keys().next().value);
  cache.set(file, value);
  return value;
}
export const shard = (k) => get("lookup/" + k + ".json");
function indexedTitle(row) {
  const display = row[18];
  return display?.v === 1 && typeof display.t === "string" ? display.t : "";
}

export function resource(r, d) {
  const id = String(r[11] || ""),
    tg = String(r[12] || "");
  return {
    title: indexedTitle(r)
      ? indexedTitle(r) + (r[18].c ? " [" + r[18].c + "]" : "")
      : r[0],
    department: d,
    year: r[1],
    semester: r[2],
    module: r[3],
    type: r[13],
    corrected: !!r[15],
    university: r[8],
    date: r[7] || null,
    url: /^[\w-]+$/.test(id)
      ? "https://drive.google.com/file/d/" + id + "/view"
      : /^\d+$/.test(tg)
        ? "https://t.me/c/5861232549/" + tg
        : null,
  };
}
function postings(encoded) {
  let v = 0,
    shift = 0,
    id = 0;
  const ids = [];
  for (const b of Buffer.from(encoded, "base64")) {
    v |= (b & 127) << shift;
    if (b & 128) shift += 7;
    else {
      ids.push((id += v));
      shift = v = 0;
    }
  }
  return ids;
}
export async function search({ query, limit, department, year, corrected }) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return { items: [] };
  const { bins, pages } = await get("lookup-map.json");
  const grams = new Set();
  for (const word of words) {
    const a = Array.from(word),
      n = Math.min(a.length, 3);
    for (let i = 0; i <= a.length - n && grams.size < 12; i++)
      grams.add(a.slice(i, i + n).join(""));
  }
  const lists = [];
  for (const gram of grams) {
    let h = 0;
    for (const x of gram) h = (31 * h + x.codePointAt(0)) % 2048;
    const part = await shard(bins[h]);
    if (!Object.hasOwn(part, gram)) return { items: [] };
    lists.push(part[gram]);
  }
  lists.sort((a, b) => a.length - b.length);
  let ids = postings(lists.shift());
  for (const encoded of lists) {
    const list = postings(encoded);
    let j = 0;
    ids = ids.filter((x) => {
      while (list[j] < x) j++;
      return list[j] === x;
    });
    if (!ids.length) break;
  }
  let page = -1,
    rows,
    reads = 0;
  const items = [];
  for (const id of ids) {
    if (id >> 7 !== page) {
      if (++reads > 24)
        return {
          items,
          partial: true,
          hint: "Narrow the query or browse the module.",
        };
      page = id >> 7;
      rows = await shard(pages[page]);
    }
    const [r, d] = rows[id % 128];
    if (
      (department && department !== d) ||
      (year && year !== r[1]) ||
      (corrected && !r[15])
    )
      continue;
    const text = norm(r[0] + " " + r[17] + " " + indexedTitle(r));
    if (words.every((w) => text.includes(w))) items.push(resource(r, d));
    if (items.length === limit) break;
  }
  return { items };
}
