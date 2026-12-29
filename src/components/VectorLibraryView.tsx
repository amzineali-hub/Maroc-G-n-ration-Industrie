import { useMemo, useState } from 'react';
import { Download, Search, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONFIG, trackEvent, type Lang } from '../config/siteConfig';
import { VECTOR_FILES, type VectorFile, type VectorFormat } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface VectorLibraryViewProps {
  lang: Lang;
  vectorsNoIndex: boolean;
  onToggleNoIndex: () => void;
}

const ITEMS_PER_PAGE = 9;
const ALL_FORMATS: VectorFormat[] = ['DXF', 'CDR', 'SVG', 'PDF'];

function VectorPreviewMedia({ file, lang }: { file: VectorFile; lang: Lang }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (file.image && !imgFailed) {
    return (
      <img
        src={file.image}
        alt={file.title[lang]}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover bg-[#12151B]"
      />
    );
  }
  return <VectorBlueprintSvg pattern={file.patternType} />;
}

function VectorBlueprintSvg({ pattern }: { pattern: VectorFile['patternType'] }) {
  return (
    <svg
      viewBox="0 0 240 150"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <defs>
        <pattern id={`grid-${pattern}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="#F97316" strokeOpacity="0.18" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="240" height="150" fill="#12151B" />
      <rect width="240" height="150" fill={`url(#grid-${pattern})`} />

      {pattern === 'mashrabiya' && (
        <g stroke="#FACC15" strokeWidth="1.2">
          {[40, 120, 200].map((cx) =>
            [38, 112].map((cy) => (
              <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
                <polygon points="0,-24 17,-17 24,0 17,17 0,24 -17,17 -24,0 -17,-17" />
                <polygon points="0,-14 10,-10 14,0 10,10 0,14 -10,10 -14,0 -10,-10" strokeOpacity="0.65" />
                <circle r="4" />
              </g>
            ))
          )}
        </g>
      )}

      {pattern === 'zellige' && (
        <g stroke="#FACC15" strokeWidth="1.25" transform="translate(120 75)">
          <rect x="-44" y="-44" width="88" height="88" />
          <rect x="-44" y="-44" width="88" height="88" transform="rotate(45)" />
          <circle r="24" strokeOpacity="0.7" />
          <polygon points="0,-16 11,-11 16,0 11,11 0,16 -11,11 -16,0 -11,-11" />
        </g>
      )}

      {pattern === 'facade' && (
        <g stroke="#FACC15" strokeWidth="1.2">
          <rect x="24" y="20" width="192" height="110" />
          {[42, 66, 90, 114, 138, 162, 186].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={28 + (idx % 3) * 8}
              x2={x + 12}
              y2={122 - (idx % 2) * 10}
            />
          ))}
          <path d="M24 75 Q120 30 216 75" strokeOpacity="0.65" />
          <path d="M24 75 Q120 120 216 75" strokeOpacity="0.65" />
        </g>
      )}

      {pattern === 'bracket' && (
        <g stroke="#FACC15" strokeWidth="1.3">
          <path d="M40 28 H140 L200 88 V124 H40 Z" />
          <circle cx="62" cy="50" r="8" />
          <circle cx="62" cy="102" r="8" />
          <circle cx="118" cy="50" r="8" />
          <circle cx="172" cy="102" r="8" />
          <rect x="92" y="76" width="44" height="24" rx="4" strokeOpacity="0.7" />
        </g>
      )}

      {pattern === 'gate' && (
        <g stroke="#FACC15" strokeWidth="1.2">
          <rect x="30" y="18" width="86" height="114" />
          <rect x="124" y="18" width="86" height="114" />
          <path d="M30 48 H116 M30 102 H116 M124 48 H210 M124 102 H210" strokeOpacity="0.55" />
          <polygon points="73,54 96,75 73,96 50,75" />
          <polygon points="167,54 190,75 167,96 144,75" />
        </g>
      )}

      {pattern === 'arabesque' && (
        <g stroke="#FACC15" strokeWidth="1.2" transform="translate(120 75)">
          <path d="M-75 0 C-75 -45 0 -55 0 -10 C0 -55 75 -45 75 0 C75 45 0 55 0 10 C0 55 -75 45 -75 0 Z" />
          <circle cx="-38" cy="0" r="14" strokeOpacity="0.7" />
          <circle cx="38" cy="0" r="14" strokeOpacity="0.7" />
          <circle cx="0" cy="0" r="8" />
        </g>
      )}

      {pattern === 'joinery' && (
        <g stroke="#FACC15" strokeWidth="1.25">
          <path d="M28 32 H92 V48 H116 V32 H180 V66 H164 V86 H180 V118 H28 V86 H44 V66 H28 Z" />
          <rect x="64" y="64" width="32" height="22" strokeOpacity="0.75" />
          <rect x="116" y="64" width="32" height="22" strokeOpacity="0.75" />
          <line x1="196" y1="32" x2="212" y2="32" strokeOpacity="0.6" />
          <line x1="196" y1="118" x2="212" y2="118" strokeOpacity="0.6" />
          <line x1="204" y1="32" x2="204" y2="118" strokeOpacity="0.6" />
        </g>
      )}

      {pattern === 'signage' && (
        <g stroke="#FACC15" strokeWidth="1.25">
          <rect x="28" y="30" width="184" height="90" rx="8" />
          <rect x="38" y="40" width="164" height="70" rx="4" strokeOpacity="0.55" />
          <path d="M62 92 L76 58 L90 92 M67 82 H85" />
          <rect x="108" y="60" width="66" height="12" rx="2" />
          <line x1="108" y1="84" x2="154" y2="84" strokeOpacity="0.7" />
        </g>
      )}
    </svg>
  );
}

function generateDxfContent(file: VectorFile): string {
  return [
    '0',
    'SECTION',
    '2',
    'HEADER',
    '9',
    '$ACADVER',
    '1',
    'AC1015',
    '0',
    'ENDSEC',
    '0',
    'SECTION',
    '2',
    'ENTITIES',
    '0',
    'LINE',
    '8',
    'MGI_CUT_OUTER',
    '10',
    '0.0',
    '20',
    '0.0',
    '11',
    '1000.0',
    '21',
    '0.0',
    '0',
    'LINE',
    '8',
    'MGI_CUT_OUTER',
    '10',
    '1000.0',
    '20',
    '0.0',
    '11',
    '1000.0',
    '21',
    '1000.0',
    '0',
    'CIRCLE',
    '8',
    'MGI_PATTERN',
    '10',
    '500.0',
    '20',
    '500.0',
    '40',
    '320.0',
    '0',
    'ENDSEC',
    '0',
    'EOF',
    `999`,
    `${SITE_CONFIG.brandName} — ${file.code} — Casablanca — ${SITE_CONFIG.phoneDisplay}`,
  ].join('\n');
}

export function VectorLibraryView({
  lang,
  vectorsNoIndex,
  onToggleNoIndex,
}: VectorLibraryViewProps) {
  const t = TRANSLATIONS[lang];
  const [search, setSearch] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<'ALL' | VectorFormat>('ALL');
  const [page, setPage] = useState(1);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VECTOR_FILES.filter((file) => {
      const matchesFormat =
        selectedFormat === 'ALL' || file.formats.includes(selectedFormat);
      const matchesSearch =
        !q ||
        file.title.fr.toLowerCase().includes(q) ||
        file.title.ar.toLowerCase().includes(q) ||
        file.category.fr.toLowerCase().includes(q) ||
        file.code.toLowerCase().includes(q);
      return matchesFormat && matchesSearch;
    });
  }, [search, selectedFormat]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleDownload = (file: VectorFile, format: VectorFormat) => {
    trackEvent('dxf_download', {
      fileId: file.id,
      fileCode: file.code,
      format,
    });

    const content =
      format === 'SVG'
        ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect x="20" y="20" width="960" height="960" fill="none" stroke="#0F1115" stroke-width="4"/><circle cx="500" cy="500" r="320" fill="none" stroke="#0F1115" stroke-width="4"/></svg>`
        : generateDxfContent(file);

    const ext = format === 'SVG' ? 'svg' : 'dxf';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file.code.toLowerCase()}.${ext}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloadedId(`${file.id}-${format}`);
    setTimeout(() => setDownloadedId(null), 2200);
  };

  return (
    <div className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/[0.08] mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#C2410C] mb-2">
              {lang === 'ar' ? 'ملفات Vectorsfile' : 'Vectorsfile'} · {VECTOR_FILES.length}{' '}
              {lang === 'ar' ? 'ملف مجاني' : 'fichiers gratuits'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight mb-3">
              {t.vectorsPage.heading}
            </h1>
            <p className="text-[15px] text-[#525A66] leading-relaxed">
              {t.vectorsPage.subheading}
            </p>
          </div>

          {/* SEO noindex,follow switch for /vectors */}
          <div className="flex items-center gap-3 bg-white border border-black/[0.08] rounded-md px-4 py-2.5 self-start lg:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" />
            <div className="text-xs">
              <span className="text-[#667080] block">{t.vectorsPage.seoLabel}</span>
              <span className="font-mono font-medium text-[#0F1115]">
                {vectorsNoIndex
                  ? t.vectorsPage.seoNoIndexActive
                  : t.vectorsPage.seoIndexActive}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggleNoIndex}
              className="ms-2 px-2.5 py-1 text-xs font-medium bg-[#0F1115] text-white rounded hover:bg-[#232730] transition-colors cursor-pointer whitespace-nowrap"
            >
              {vectorsNoIndex ? 'index' : 'noindex'}
            </button>
          </div>
        </div>

        {/* Search & Format Filter Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#667080] absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t.vectorsPage.searchPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 bg-white border border-black/12 rounded-md text-sm text-[#0F1115] placeholder:text-[#7A8494] focus:outline-none focus:border-[#FACC15]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Vector format filter"
            className="inline-flex items-center gap-1 p-1 bg-white border border-black/[0.08] rounded-md overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedFormat('ALL');
                setPage(1);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                selectedFormat === 'ALL'
                  ? 'bg-[#0F1115] text-[#FACC15]'
                  : 'text-[#525A66] hover:text-[#0F1115]'
              }`}
            >
              {t.vectorsPage.allFormats} ({VECTOR_FILES.length})
            </button>
            {ALL_FORMATS.map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => {
                  setSelectedFormat(fmt);
                  setPage(1);
                }}
                className={`px-3 py-1.5 font-mono text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  selectedFormat === fmt
                    ? 'bg-[#0F1115] text-[#FACC15]'
                    : 'text-[#525A66] hover:text-[#0F1115]'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of CAD / Vector Files */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((file) => (
            <article
              key={file.id}
              className="bg-white border border-black/[0.08] rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#FACC15]/60"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-black/[0.08]">
                <VectorPreviewMedia file={file} lang={lang} />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#667080] mb-1.5">
                  <span className="font-mono text-[#C2410C] font-medium">{file.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{file.category[lang]}</span>
                </div>

                <h2 className="font-display text-base font-semibold text-[#0F1115] leading-snug mb-3">
                  {file.title[lang]}
                </h2>

                <dl className="space-y-1.5 text-xs text-[#525A66] py-3 border-y border-black/[0.07] mb-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#667080]">{t.vectorsPage.dimensions}</dt>
                    <dd dir="ltr" className="font-mono text-[#0F1115] tabular-nums">{file.dimensionsMm}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#667080]">{t.vectorsPage.machine}</dt>
                    <dd className="text-[#0F1115] text-end">{file.recommendedMachine[lang]}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#667080]">Formats</dt>
                    <dd dir="ltr" className="font-mono text-[#0F1115]">
                      {file.formats.join(' / ')}
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto flex items-center justify-between gap-2">
                  <span className="text-xs text-[#667080] tabular-nums">
                    {file.downloads} {t.vectorsPage.downloadsCount}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {file.downloadUrl ? (
                      <a
                        href={file.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('dxf_download', {
                            fileId: file.id,
                            fileCode: file.code,
                            format: file.formats.join('/'),
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#0F1115] text-white rounded hover:bg-[#FACC15] hover:text-[#0F1115] transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.vectorsPage.downloadBtn}</span>
                      </a>
                    ) : (
                      file.formats.slice(0, 2).map((fmt) => {
                        const isDone = downloadedId === `${file.id}-${fmt}`;
                        return (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => handleDownload(file, fmt)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#0F1115] text-white rounded hover:bg-[#FACC15] hover:text-[#0F1115] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{isDone ? 'OK' : fmt}</span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium bg-white border border-black/12 rounded-md disabled:opacity-40 hover:border-[#0F1115] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.vectorsPage.prevPage}</span>
            </button>
            <span className="text-xs font-mono text-[#525A66] tabular-nums">
              {t.vectorsPage.pageOf} {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium bg-white border border-black/12 rounded-md disabled:opacity-40 hover:border-[#0F1115] transition-colors cursor-pointer"
            >
              <span>{t.vectorsPage.nextPage}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
