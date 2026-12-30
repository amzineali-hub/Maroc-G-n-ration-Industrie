// Liste les photos supplémentaires de chaque produit à partir du flux public du blog d'origine.
// Aucune image n'est copiée. En cas d'échec, la mise en ligne continue sans galeries.
import { writeFileSync } from 'node:fs';

const FEED = process.env.GALLERY_FEED || 'https://www.bencoma.com/feeds/posts/default';
const isBlog = (u) => /(blogger\.googleusercontent\.com|bp\.blogspot\.com)\//.test(u);
export const key = (u) => {
  u = u.split('?')[0];
  if (!isBlog(u)) return u;
  const p = u.split('//')[1].split('/').slice(1);
  if (p[p.length - 1].includes('=')) {
    p[p.length - 1] = p[p.length - 1].split('=')[0];
    return p.join('/');
  }
  return p.slice(0, -2).join('/');
};
const large = (u) =>
  !isBlog(u) ? u : /=[swh]\d+[^/]*$/.test(u)
    ? u.replace(/=[swh]\d+[^/]*$/, '=s1200')
    : u.replace(/\/(s\d+|w\d+-h\d+)(-[a-z0-9-]+)?\/([^/]*)$/, '/s1200/$3');

const galleries = {};
try {
  const posts = [];
  for (let start = 1; start < 5000; ) {
    const res = await fetch(`${FEED}?alt=json&max-results=150&start-index=${start}`, {
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const entries = (await res.json()).feed.entry || [];
    if (!entries.length) break;
    start += entries.length;
    for (const e of entries) {
      if ((e.category || []).some((c) => c.term === 'Vectorsfile' || c.term === 'News CNC')) continue;
      const urls = [...(e.content?.$t || '').matchAll(/<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)/gi)]
        .map((m) => m[1].replace(/&amp;/g, '&'))
        .map((u) => (u.startsWith('//') ? 'https:' + u : u))
        .filter((u) => u.startsWith('https://'));
      posts.push([...new Map(urls.map((u) => [key(u), u])).values()]);
    }
  }
  // Une image reprise dans de nombreux articles est un bandeau, pas une photo produit.
  const spread = new Map();
  for (const urls of posts) for (const u of urls) spread.set(key(u), (spread.get(key(u)) || 0) + 1);
  for (const urls of posts) {
    const photos = urls.filter((u) => spread.get(key(u)) <= 8);
    if (photos.length < 2) continue;
    const list = photos.slice(0, 12).map(large);
    for (const u of photos) galleries[key(u)] ??= list;
  }
  console.log(`galeries : ${posts.length} articles, ${Object.keys(galleries).length} entrées`);
} catch (err) {
  console.warn('galeries indisponibles :', err.message);
}
writeFileSync('public/galleries.json', JSON.stringify(galleries));
