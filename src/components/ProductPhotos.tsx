import { useEffect, useState } from 'react';
import type { Machine } from '../data/catalog';

// Même identifiant de photo que dans scripts/gallery.mjs.
function photoKey(url: string): string {
  const u = url.split('?')[0];
  if (!/(blogger\.googleusercontent\.com|bp\.blogspot\.com)\//.test(u)) return u;
  const p = u.split('//')[1].split('/').slice(1);
  if (p[p.length - 1].includes('=')) {
    p[p.length - 1] = p[p.length - 1].split('=')[0];
    return p.join('/');
  }
  return p.slice(0, -2).join('/');
}

let galleries: Promise<Record<string, string[]>> | null = null;
const loadGalleries = () =>
  (galleries ??= fetch('/galleries.json')
    .then((r): Promise<Record<string, string[]>> | Record<string, string[]> => (r.ok ? r.json() : {}))
    .catch((): Record<string, string[]> => ({})));

export function ProductPhotos({ machine, alt }: { machine: Machine; alt: string }) {
  const [photos, setPhotos] = useState<string[]>([]);
  const [current, setCurrent] = useState(machine.image);
  const [hidden, setHidden] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    loadGalleries().then((g) => {
      if (active) setPhotos(g[photoKey(machine.image)] ?? []);
    });
    return () => {
      active = false;
    };
  }, [machine.image]);

  const visible = photos.filter((u) => !hidden.includes(u));

  return (
    <div className="space-y-3">
      <div className="aspect-[4/3] bg-white border border-black/[0.08] rounded-lg overflow-hidden">
        <img
          src={current}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={(e) => {
            if (machine.fallbackImage && e.currentTarget.src !== machine.fallbackImage) {
              e.currentTarget.src = machine.fallbackImage;
            }
          }}
          className={`w-full h-full ${current === machine.image ? 'object-cover' : 'object-contain'}`}
        />
      </div>
      {visible.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {visible.map((u, i) => (
            <button
              key={u}
              type="button"
              onClick={() => setCurrent(u)}
              aria-label={`Photo ${i + 1}`}
              aria-pressed={current === u}
              className={`w-20 h-20 shrink-0 rounded-md overflow-hidden bg-white border-2 cursor-pointer ${
                current === u ? 'border-[#EA580C]' : 'border-black/[0.08]'
              }`}
            >
              <img
                src={u}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setHidden((h) => [...h, u])}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
