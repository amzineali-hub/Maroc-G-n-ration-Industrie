// Après la construction : une page HTML par machine avec sa photo en aperçu (Facebook, WhatsApp).
// Facebook ne lit pas le JavaScript : les balises doivent être dans le HTML servi.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { MACHINES } from '../src/data/catalog.ts';

const SITE = 'https://maroc-g-n-ration-industrie.vercel.app';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Version JPEG 1200 px des photos hébergées sur Blogger.
const preview = (u) => u.replace(/\/s\d+\/([^/]+)\.webp$/, '/s1200-rj/$1.jpg');
const base = readFileSync('dist/index.html', 'utf8');

function page(path, image, title, description) {
  let html = base;
  const set = (attr, name, value) => {
    const re = new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"\\s*/>`);
    const tag = `<meta ${attr}="${name}" content="${esc(value)}" />`;
    html = re.test(html) ? html.replace(re, () => tag) : html.replace('</head>', () => `  ${tag}\n  </head>`);
  };
  if (title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`);
    set('property', 'og:title', title);
    set('name', 'twitter:title', title);
    set('name', 'description', description);
    set('property', 'og:description', description);
    set('name', 'twitter:description', description);
  }
  set('property', 'og:url', SITE + path);
  set('property', 'og:image', image);
  set('name', 'twitter:image', image);
  return html;
}

const write = (path, html) => {
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}/index.html`, html);
};

for (const m of MACHINES) {
  const path = `/machines/${m.slug}`;
  write(path, page(path, preview(m.image), `${m.name.fr} — Maroc Génération Industrie`,
    'Remise de 10 % et solutions de financement. Showroom à Casablanca. WhatsApp : +212 719-242064'));
}
const cover = preview((MACHINES.find((m) => m.sku === 'MGI-CR-001') ?? MACHINES[0]).image);
write('/financement', page('/financement', cover, 'Financer mes machines — Maroc Génération Industrie',
  'Orientation vers les sources de financement pour entreprises, coopératives et auto-entrepreneurs. Sans commission.'));
writeFileSync('dist/index.html', page('/', cover));
console.log(`aperçus : ${MACHINES.length} fiches`);
