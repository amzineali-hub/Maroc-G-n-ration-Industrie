import { useMemo, useState } from 'react';
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  FileText,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import {
  ACCESSORIES,
  MACHINE_CATEGORIES,
  MACHINES,
  matchesCatalogCategory,
  type AccessoryItem,
  type CatalogFilterCategory,
  type Machine,
} from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';
import { MachineCard } from './MachineCard';
import { ShowroomSection } from './ShowroomSection';

const CATALOG_PER_PAGE = 18;

export function CatalogPageView({
  lang,
  initialCategory,
  onViewMachine,
  onOpenProforma,
}: {
  lang: Lang;
  initialCategory?: CatalogFilterCategory;
  onViewMachine: (machine: Machine) => void;
  onOpenProforma: (machine: Machine) => void;
}) {
  const t = TRANSLATIONS[lang];
  const [selectedCategory, setSelectedCategory] = useState<CatalogFilterCategory>(
    initialCategory || 'all'
  );
  const [search, setSearch] = useState('');
  const [pricedOnly, setPricedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const cncTotal = useMemo(
    () => MACHINES.filter((m) => matchesCatalogCategory(m, 'cnc-machines')).length,
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MACHINES.filter((m) => {
      if (!matchesCatalogCategory(m, selectedCategory)) return false;
      if (pricedOnly && m.basePriceMAD === null) return false;
      if (!q) return true;
      return (
        m.name.fr.toLowerCase().includes(q) ||
        m.name.ar.toLowerCase().includes(q) ||
        m.sku.toLowerCase().includes(q) ||
        m.workingArea.toLowerCase().includes(q) ||
        m.power.toLowerCase().includes(q) ||
        m.description.fr.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, search, pricedOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / CATALOG_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * CATALOG_PER_PAGE,
    safePage * CATALOG_PER_PAGE
  );

  const activeHeading = useMemo(() => {
    if (selectedCategory === 'all') {
      return lang === 'ar' ? 'الكتالوج الكامل للآلات الصناعية' : 'Catalogue complet des machines';
    }
    if (selectedCategory === 'cnc-machines') {
      return lang === 'ar' ? 'آلات CNC' : 'CNC Machines';
    }
    return (
      MACHINE_CATEGORIES.find((c) => c.id === selectedCategory)?.label[lang] ||
      t.catalog.heading
    );
  }, [selectedCategory, lang, t.catalog.heading]);

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#C2410C] mb-2">
              {t.catalog.kicker} · {filtered.length}{' '}
              {lang === 'ar' ? 'معدّة متوفرة' : 'articles disponibles'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight mb-3">
              {activeHeading}
            </h1>
            <p className="text-[15px] text-[#525A66] leading-relaxed">
              {t.catalog.subheading}
            </p>
          </div>

          {/* Search & Priced Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#667080] absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث عن موديل، قوة، مقاس...'
                    : 'Rechercher un modèle, 1530, 6000W...'
                }
                className="w-full ps-10 pe-4 py-2.5 bg-white border border-black/12 rounded-md text-sm text-[#0F1115] placeholder:text-[#7A8494] focus:outline-none focus:border-[#EA580C]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setPricedOnly((prev) => !prev);
                setPage(1);
              }}
              className={`px-3.5 py-2.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                pricedOnly
                  ? 'bg-[#0F1115] text-[#FACC15] border-[#0F1115]'
                  : 'bg-white text-[#525A66] border-black/12 hover:text-[#0F1115]'
              }`}
            >
              {lang === 'ar' ? 'بأسعار معروضة فقط' : 'Prix affichés uniquement'}
            </button>
          </div>
        </div>

        {/* Exact Site Category Tabs */}
        <div
          role="tablist"
          className="flex items-center gap-1.5 p-1.5 bg-white border border-black/[0.08] rounded-lg mb-8 overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setPage(1);
            }}
            className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0F1115] text-[#FACC15]'
                : 'text-[#525A66] hover:text-[#0F1115]'
            }`}
          >
            {lang === 'ar' ? 'الكتالوج' : 'Catalogue'} ({MACHINES.length})
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory('cnc-machines');
              setPage(1);
            }}
            className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'cnc-machines'
                ? 'bg-[#0F1115] text-[#FACC15]'
                : 'text-[#525A66] hover:text-[#0F1115]'
            }`}
          >
            {lang === 'ar' ? 'آلات CNC' : 'CNC Machines'} ({cncTotal})
          </button>

          {MACHINE_CATEGORIES.map((cat) => {
            const count = MACHINES.filter((m) => m.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setPage(1);
                }}
                className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0F1115] text-[#FACC15]'
                    : 'text-[#525A66] hover:text-[#0F1115]'
                }`}
              >
                {cat.label[lang]} ({count})
              </button>
            );
          })}
        </div>

        {paginated.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {paginated.map((machine) => (
              <MachineCard
                key={machine.id}
                machine={machine}
                lang={lang}
                onViewDetails={onViewMachine}
                onRequestProforma={onOpenProforma}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-black/[0.08] rounded-lg p-12 text-center">
            <p className="text-sm text-[#525A66]">{t.catalog.noResults}</p>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => handlePageChange(Math.max(1, safePage - 1))}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-white border border-black/12 rounded-md disabled:opacity-40 hover:border-[#0F1115] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{t.vectorsPage.prevPage}</span>
            </button>

            <span className="text-xs font-mono font-medium text-[#0F1115] bg-white border border-black/10 rounded-md px-3.5 py-2 tabular-nums">
              {t.vectorsPage.pageOf} {safePage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-white border border-black/12 rounded-md disabled:opacity-40 hover:border-[#0F1115] transition-colors cursor-pointer"
            >
              <span>{t.vectorsPage.nextPage}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function AccessoryCard({ item, lang }: { item: AccessoryItem; lang: Lang }) {
  const t = TRANSLATIONS[lang];
  const [imgSrc, setImgSrc] = useState(item.image || item.fallbackImage || '');
  const price = formatPriceMAD(item.basePriceMAD, lang);
  const waMsg =
    lang === 'ar'
      ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في طلب: ${item.name.ar} — ${price}.`
      : `Bonjour ${SITE_CONFIG.brandName}, je souhaite commander : ${item.name.fr} (${price}).`;

  return (
    <article className="bg-white border border-black/[0.08] rounded-lg overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#EA580C]/60">
      {imgSrc && (
        <div className="aspect-[4/3] w-full bg-[#ECEEF1] overflow-hidden border-b border-black/[0.07]">
          <img
            src={imgSrc}
            alt={item.name[lang]}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => {
              if (item.fallbackImage && imgSrc !== item.fallbackImage) {
                setImgSrc(item.fallbackImage);
              } else {
                setImgSrc('');
              }
            }}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-xs text-[#C2410C] font-medium mb-2">
            {item.availability[lang]}
          </p>
          <h2 className="font-display text-lg font-semibold text-[#0F1115] leading-snug mb-2">
            {item.name[lang]}
          </h2>
          <p className="text-sm text-[#525A66] leading-relaxed mb-6 line-clamp-3">
            {item.spec[lang]}
          </p>
        </div>

        <div className="pt-4 border-t border-black/[0.07] flex items-center justify-between gap-3">
          <span className="font-display text-lg font-bold text-[#0F1115] tabular-nums">
            {price}
          </span>
          <a
            href={buildWhatsAppUrl(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', {
                source: 'accessories_card',
                itemId: item.id,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{t.accessoriesPage.orderWhatsapp}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function AccessoriesView({ lang }: { lang: Lang }) {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<'all' | AccessoryItem['category']>('all');

  const items =
    filter === 'all' ? ACCESSORIES : ACCESSORIES.filter((i) => i.category === filter);

  return (
    <div className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-medium text-[#C2410C] mb-2">
            {lang === 'ar' ? 'إكسسوارات CNC' : 'Accessoires CNC'} · {ACCESSORIES.length}{' '}
            {lang === 'ar' ? 'منتجات' : 'articles'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight mb-3">
            {t.accessoriesPage.heading}
          </h1>
          <p className="text-[15px] text-[#525A66] leading-relaxed">
            {t.accessoriesPage.subheading}
          </p>
        </div>

        <div className="inline-flex max-w-full items-center gap-1 p-1 bg-white border border-black/[0.08] rounded-md mb-8 overflow-x-auto">
          {(
            [
              ['all', t.accessoriesPage.all],
              ['cnc', t.accessoriesPage.cnc],
              ['laser', t.accessoriesPage.laser],
              ['sav', t.accessoriesPage.sav],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                filter === id
                  ? 'bg-[#0F1115] text-[#FACC15]'
                  : 'text-[#525A66] hover:text-[#0F1115]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {items.map((item) => (
            <AccessoryCard key={item.id} item={item} lang={lang} />
          ))}
        </div>

        {/* SAV Emergency Banner */}
        <div className="bg-[#0F1115] text-white rounded-lg p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold mb-1.5">
              {t.accessoriesPage.savBannerTitle}
            </h2>
            <p className="text-sm text-white/70 max-w-2xl">
              {t.accessoriesPage.savBannerText}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              lang === 'ar'
                ? 'مرحباً خدمة ما بعد البيع بالدار البيضاء، أحتاج قطعة غيار مستعجلة.'
                : 'Bonjour SAV Maroc Génération Industrie Casablanca, j’ai besoin d’une pièce détachée.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'sav_banner' })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span dir="ltr" className="font-mono">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function ShowroomPageView({ lang }: { lang: Lang }) {
  return (
    <div className="pt-20 lg:pt-[92px]">
      <ShowroomSection lang={lang} />
    </div>
  );
}

export function ContactPageView({
  lang,
  onOpenQuote,
}: {
  lang: Lang;
  onOpenQuote: () => void;
}) {
  const t = TRANSLATIONS[lang];
  return (
    <div className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#C2410C] mb-2">
            {t.contactPage.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight mb-3">
            {t.contactPage.heading}
          </h1>
          <p className="text-[15px] text-[#525A66] leading-relaxed">
            {t.contactPage.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white border border-black/[0.08] rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#C2410C]">
              <Phone className="w-4 h-4" />
              <span>{t.contactPage.directLine}</span>
            </div>
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => trackEvent('phone_click', { source: 'contact_page' })}
              dir="ltr"
              className="flex items-center gap-2.5 font-mono text-2xl font-semibold text-[#0F1115] hover:text-[#C2410C] transition-colors"
            >
              <img src="/icons/whatsapp.svg" alt="WhatsApp" className="w-7 h-7 object-contain shrink-0" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                lang === 'ar'
                  ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في التواصل معكم.`
                  : `Bonjour ${SITE_CONFIG.brandName}, je souhaite échanger au sujet d’un projet industriel.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'contact_page' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.contactPage.whatsappInstant}</span>
            </a>
            <div className="pt-1 space-y-2 text-sm text-[#525A66]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 hover:text-[#C2410C] transition-colors"
              >
                <img src="/icons/gmail.svg" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span dir="ltr" className="break-all">{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C2410C] transition-colors"
              >
                <img src="/icons/facebook.svg" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span>{lang === 'ar' ? 'صفحتنا على فيسبوك' : 'Notre page Facebook'}</span>
              </a>
            </div>
          </div>

          <div className="bg-white border border-black/[0.08] rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#C2410C]">
              <MapPin className="w-4 h-4" />
              <span>{t.contactPage.showroomAddress}</span>
            </div>
            <p className="text-base font-medium text-[#0F1115]">
              {SITE_CONFIG.address[lang]}
            </p>
            <div className="flex items-center gap-2 text-sm text-[#525A66]">
              <Clock className="w-4 h-4 text-[#C2410C] shrink-0" />
              <span>{SITE_CONFIG.showroomHours[lang]}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#0F1115] text-white rounded-lg p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold mb-1">
              {t.proforma.title}
            </h2>
            <p className="text-sm text-white/70">{t.proforma.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>{t.contactPage.openQuote}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
