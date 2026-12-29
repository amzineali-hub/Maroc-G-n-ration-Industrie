import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Truck,
  ShieldCheck,
  Wrench,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
  Layers,
  X,
  Landmark,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import {
  CASE_STUDIES,
  FAQ_ITEMS,
  MACHINE_CATEGORIES,
  MACHINES,
  matchesCatalogCategory,
  type CaseStudy,
  type CatalogFilterCategory,
  type Machine,
} from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';
import { MachineCard } from './MachineCard';
import { ShowroomSection } from './ShowroomSection';

interface HomeSectionsProps {
  lang: Lang;
  onViewMachine: (machine: Machine) => void;
  onOpenProforma: (machine?: Machine | null) => void;
  onNavigate: (path: string, category?: CatalogFilterCategory) => void;
}

const REASSURANCE_ICONS = [Truck, ShieldCheck, Wrench, GraduationCap];

const HERO_SLIDE_INTERVAL_MS = 2500;

function pickFiveHeroMachines(): Machine[] {
  const targetCategories: Array<Machine['category']> = [
    'fiber-laser',
    'cnc-router',
    'cnc-plasma',
    'laser-co2',
    'machines-bois',
  ];
  const picks: Machine[] = [];
  for (const cat of targetCategories) {
    const priced = MACHINES.find((m) => m.category === cat && m.basePriceMAD !== null);
    const anyMatch = MACHINES.find((m) => m.category === cat);
    const chosen = priced || anyMatch;
    if (chosen) picks.push(chosen);
  }
  return picks.length >= 5 ? picks : MACHINES.slice(0, 5);
}

export function HomeSections({
  lang,
  onViewMachine,
  onOpenProforma,
  onNavigate,
}: HomeSectionsProps) {
  const t = TRANSLATIONS[lang];
  const [selectedCategory, setSelectedCategory] = useState<CatalogFilterCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeCaseModal, setActiveCaseModal] = useState<CaseStudy | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const heroSlides = pickFiveHeroMachines();

  useEffect(() => {
    if (heroPaused || heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroSlides.length]);

  const activeSlide = heroSlides[heroIndex] || MACHINES[0];

  const handlePrevSlide = () => {
    setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setHeroIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const matchingMachines =
    selectedCategory === 'all'
      ? MACHINES.filter((m) => m.featured)
      : MACHINES.filter((m) => matchesCatalogCategory(m, selectedCategory));

  const displayedMachines = matchingMachines.slice(0, 6);

  const comparisonRows = heroSlides.concat(
    MACHINES.filter((m) => m.category === 'machines-beton').slice(0, 1)
  );

  const heroWaUrl = buildWhatsAppUrl(
    lang === 'ar'
      ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في استشارة حول آلات CNC أو الليزر.`
      : `Bonjour ${SITE_CONFIG.brandName}, je souhaite échanger avec un conseiller à Casablanca pour un projet de machine industrielle.`
  );

  return (
    <>
      {/* 1. HERO CAROUSEL — 5 real full-color machines, 2.5s auto-scroll, yellow filter */}
      <section
        className="relative bg-[#FACC15] text-[#0F1115] pt-[84px] sm:pt-[96px] lg:pt-[120px] overflow-hidden"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="relative min-h-[400px] lg:min-h-[450px] flex items-center">
          {/* Synchronized Full-Bleed Background Crossfade + Warm Yellow Filter */}
          <div className="absolute inset-0">
            {heroSlides.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.image}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover object-center brightness-110 transition-opacity duration-500 ${
                  idx === heroIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-[#FACC15]/55 mix-blend-color" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FACC15]/95 via-[#FDE047]/88 to-[#F59E0B]/65 rtl:bg-gradient-to-l" />
          </div>

          <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-[76px] lg:pt-[84px] pb-8 lg:pb-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Core B2B Proposition & CTAs */}
              <div className="lg:col-span-6">
                <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#0F1115] text-balance mb-6">
                  {t.hero.title}
                </h1>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#catalogue"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('catalogue')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0F1115] text-[#FACC15] rounded-md hover:bg-[#1E232D] transition-colors duration-200 whitespace-nowrap shadow-sm"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </a>

                  <a
                    href={heroWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'hero_cta' })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors duration-200 whitespace-nowrap shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {t.hero.ctaSecondaryPrefix} :{' '}
                      <span dir="ltr" className="font-mono">
                        {SITE_CONFIG.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    href="/financement"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/financement');
                    }}
                    className="mgi-finance-cta inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold bg-[#EA580C] text-white rounded-md border-2 border-white whitespace-nowrap"
                  >
                    <Landmark className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'تمويل التجهيزات' : 'Financer mes machines'}</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Full-Color 5-Machine Showcase Carousel */}
              <div className="lg:col-span-6">
                <div className="bg-white rounded-lg overflow-hidden border border-black/15 shadow-2xl">
                  {/* Unfiltered Full-Color 16:9 Machine Frame */}
                  <div className="relative aspect-[16/9] w-full bg-[#ECEEF1] overflow-hidden">
                    {heroSlides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => onViewMachine(slide)}
                        aria-hidden={idx !== heroIndex}
                        tabIndex={idx === heroIndex ? 0 : -1}
                        className={`absolute inset-0 w-full h-full cursor-pointer transition-opacity duration-500 ${
                          idx === heroIndex
                            ? 'opacity-100 z-10'
                            : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={slide.name[lang]}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            if (
                              slide.fallbackImage &&
                              e.currentTarget.src !== slide.fallbackImage
                            ) {
                              e.currentTarget.src = slide.fallbackImage;
                            }
                          }}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}

                    {/* Clean Prev / Next Controls */}
                    <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between pointer-events-none">
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label={lang === 'ar' ? 'الآلة السابقة' : 'Machine précédente'}
                        className="pointer-events-auto w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#0F1115]/80 text-white hover:bg-[#0F1115] hover:text-[#FACC15] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label={lang === 'ar' ? 'الآلة التالية' : 'Machine suivante'}
                        className="pointer-events-auto w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#0F1115]/80 text-white hover:bg-[#0F1115] hover:text-[#FACC15] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                      </button>
                    </div>
                  </div>

                  {/* Active Slide Specification & Price Footer */}
                  <div className="p-3.5 sm:p-4 bg-[#0F1115] text-white">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-white/60 mb-0.5">
                          <span dir="ltr" className="font-mono text-[#FACC15] font-semibold tabular-nums">
                            0{heroIndex + 1} / 0{heroSlides.length}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span dir="ltr" className="font-mono truncate">{activeSlide.workingArea}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{activeSlide.powerHighlight[lang]}</span>
                        </div>
                        <h2 className="font-display text-base font-semibold text-white truncate">
                          {activeSlide.name[lang]}
                        </h2>
                      </div>

                      <div className="text-end shrink-0">
                        <p className="font-display text-base font-bold text-[#FACC15] tabular-nums whitespace-nowrap">
                          {formatPriceMAD(activeSlide.basePriceMAD, lang)}
                        </p>
                        <button
                          type="button"
                          onClick={() => onViewMachine(activeSlide)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#FB923C] hover:text-white transition-colors mt-0.5 cursor-pointer whitespace-nowrap"
                        >
                          <span>{t.catalog.datasheet}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* 5 Direct Slide Selector Bars */}
                    <div className="grid grid-cols-5 gap-2 mt-3">
                      {heroSlides.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setHeroIndex(idx)}
                          aria-label={slide.name[lang]}
                          className={`h-1.5 rounded-sm transition-colors duration-200 cursor-pointer ${
                            idx === heroIndex
                              ? 'bg-[#FACC15]'
                              : 'bg-white/20 hover:bg-white/45'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. B2B REASSURANCE STRIP — 4 minimalist pillars */}
        <div className="border-t border-white/10 bg-[#14171D]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {t.hero.reassurance.map((item, idx) => {
                const Icon = REASSURANCE_ICONS[idx] || ShieldCheck;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <Icon className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-white/60 mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED CATALOG — Structured grid with smooth category tabs */}
      <section id="catalogue" className="bg-[#F8F9FA] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C2410C] mb-2">
                {t.catalog.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight text-balance mb-3">
                {t.catalog.heading}
              </h2>
              <p className="text-[15px] text-[#525A66] leading-relaxed">
                {t.catalog.subheading}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/machines', selectedCategory)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1115] hover:text-[#C2410C] transition-colors self-start lg:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>
                {t.catalog.viewAll} ({selectedCategory === 'all' ? MACHINES.length : matchingMachines.length})
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          {/* Interactive Filter Tabs matching exact source categories */}
          <div
            role="tablist"
            aria-label="Machine categories"
            className="flex items-center gap-1.5 p-1.5 bg-white border border-black/[0.08] rounded-lg mb-10 overflow-x-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0F1115] text-[#FACC15]'
                  : 'text-[#525A66] hover:text-[#0F1115] hover:bg-[#F8F9FA]'
              }`}
            >
              {t.catalog.allTab} ({MACHINES.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'cnc-machines'}
              onClick={() => setSelectedCategory('cnc-machines')}
              className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'cnc-machines'
                  ? 'bg-[#0F1115] text-[#FACC15]'
                  : 'text-[#525A66] hover:text-[#0F1115] hover:bg-[#F8F9FA]'
              }`}
            >
              {lang === 'ar' ? 'آلات CNC' : 'CNC Machines'} (
              {MACHINES.filter((m) => matchesCatalogCategory(m, 'cnc-machines')).length})
            </button>

            {MACHINE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0F1115] text-[#FACC15]'
                    : 'text-[#525A66] hover:text-[#0F1115] hover:bg-[#F8F9FA]'
                }`}
              >
                {cat.label[lang]} ({MACHINES.filter((m) => m.category === cat.id).length})
              </button>
            ))}
          </div>

          {/* 3-Column Product Grid */}
          {displayedMachines.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {displayedMachines.map((machine) => (
                  <MachineCard
                    key={machine.id}
                    machine={machine}
                    lang={lang}
                    onViewDetails={onViewMachine}
                    onRequestProforma={(m) => onOpenProforma(m)}
                  />
                ))}
              </div>

              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/machines', selectedCategory)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0F1115] text-[#FACC15] rounded-md hover:bg-[#1E232D] transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'ar'
                      ? `عرض جميع الآلات (${selectedCategory === 'all' ? MACHINES.length : matchingMachines.length})`
                      : `Voir tous les articles (${selectedCategory === 'all' ? MACHINES.length : matchingMachines.length})`}
                  </span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-[#667080] py-12 text-center">
              {t.catalog.noResults}
            </p>
          )}
        </div>
      </section>

      {/* 4A. TECHNICAL COMPARISON MATRIX */}
      <section className="bg-white py-20 lg:py-24 border-y border-black/[0.07]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#C2410C] mb-2">
              {t.comparison.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight text-balance mb-3">
              {t.comparison.heading}
            </h2>
            <p className="text-[15px] text-[#525A66] leading-relaxed">
              {t.comparison.subheading}
            </p>
          </div>

          <div className="overflow-x-auto border border-black/[0.08] rounded-lg">
            <table className="w-full text-start border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#0F1115] text-white text-xs font-medium">
                  <th className="py-3.5 px-4 text-start">{t.comparison.colMachine}</th>
                  <th className="py-3.5 px-4 text-start">{t.comparison.colMaterials}</th>
                  <th className="py-3.5 px-4 text-start">{t.comparison.colPower}</th>
                  <th className="py-3.5 px-4 text-start">{t.comparison.colThickness}</th>
                  <th className="py-3.5 px-4 text-start">{t.comparison.colUse}</th>
                  <th className="py-3.5 px-4 text-end">{t.comparison.colPrice}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.07] text-[13.5px]">
                {comparisonRows.map((m) => (
                  <tr
                    key={m.id}
                    className="hover:bg-[#F8F9FA] transition-colors cursor-pointer"
                    onClick={() => onViewMachine(m)}
                  >
                    <td className="py-4 px-4 font-semibold text-[#0F1115]">
                      <span className="block">{m.name[lang]}</span>
                      <span dir="ltr" className="inline-block font-mono text-[11px] text-[#667080] font-normal">
                        {m.workingArea}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-[#525A66]">{m.materials[lang]}</td>
                    <td className="py-4 px-4 font-mono text-[#0F1115] tabular-nums whitespace-nowrap">
                      <span dir="ltr" className="inline-block">{m.power}</span>
                    </td>
                    <td className="py-4 px-4 text-[#525A66]">{m.maxThickness[lang]}</td>
                    <td className="py-4 px-4 text-[#525A66]">{m.recommendedUse[lang]}</td>
                    <td className="py-4 px-4 text-end font-display font-bold text-[#0F1115] tabular-nums whitespace-nowrap">
                      {formatPriceMAD(m.basePriceMAD, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4B. SHOWROOM DE CASABLANCA + BOOKING */}
      <ShowroomSection lang={lang} />

      {/* 5. INDUSTRIAL B2B PROOF & TECHNICAL FAQ */}
      <section className="bg-[#F8F9FA] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {SITE_CONFIG.features.caseStudies && (
            <>
          {/* Case Studies */}
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#C2410C] mb-2">
              {t.proof.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight text-balance mb-3">
              {t.proof.heading}
            </h2>
            <p className="text-[15px] text-[#525A66] leading-relaxed">
              {t.proof.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-20">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="bg-white border border-black/[0.08] rounded-lg overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveCaseModal(cs)}
                  className="relative aspect-[16/9] w-full bg-[#0F1115] overflow-hidden group cursor-pointer block text-start"
                >
                  <img
                    src={cs.previewImage}
                    alt={`${cs.clientName} — ${cs.sector[lang]}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115]/90 via-[#0F1115]/30 to-transparent" />
                  <div className="absolute bottom-4 start-5 end-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#FACC15] font-medium">
                        {cs.sector[lang]} · {cs.city[lang]}
                      </p>
                      <p className="font-display text-base font-semibold text-white mt-0.5">
                        {cs.clientName}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F1115]/85 border border-white/20 rounded-md text-xs font-medium text-white shrink-0">
                      <Play className="w-3.5 h-3.5 text-[#FACC15]" />
                      <span className="font-mono tabular-nums">{cs.workshopDuration}</span>
                    </span>
                  </div>
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <p className="font-display text-lg font-semibold text-[#0F1115] leading-snug mb-2">
                    {cs.metricHeadline[lang]}
                  </p>
                  <p className="text-sm text-[#525A66] leading-relaxed mb-4">
                    {cs.summary[lang]}
                  </p>
                  <blockquote className="text-sm text-[#0F1115]/85 italic pt-4 border-t border-black/[0.07] mt-auto">
                    « {cs.quote[lang]} »
                    <footer className="not-italic text-xs text-[#667080] mt-2 flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-medium text-[#0F1115]">{cs.author[lang]}</span>
                      <span className="font-mono text-[#C2410C]">{cs.machineUsed}</span>
                    </footer>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
            </>
          )}

          {/* Technical FAQ Accordion */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-16 border-t border-black/[0.08]">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#C2410C] mb-2">
                {t.proof.faqKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1115] tracking-tight text-balance mb-4">
                {t.proof.faqHeading}
              </h2>
              <button
                type="button"
                onClick={() => onOpenProforma(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C2410C] hover:text-[#0F1115] transition-colors cursor-pointer"
              >
                <span>{t.nav.requestQuote}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/[0.08] bg-white border border-black/[0.08] rounded-lg px-6">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                    >
                      <span className="font-display text-[15px] font-semibold text-[#0F1115]">
                        {item.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C2410C] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-[#525A66] leading-relaxed pe-6">
                        {item.answer[lang]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5B. REAL SITE PAGES DIRECTORY — Accessoires CNC, News CNC & Vectorsfile */}
      <section className="bg-white pt-16 pb-4 border-t border-black/[0.07]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onNavigate('/accessoires')}
              className="group text-start bg-[#F8F9FA] border border-black/[0.08] hover:border-[#EA580C] rounded-lg p-6 transition-colors cursor-pointer"
            >
              <p className="text-xs font-medium text-[#C2410C] mb-1.5">
                {lang === 'ar' ? 'قطع وإكسسوارات' : 'Pièces & Outillage'}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#0F1115] group-hover:text-[#C2410C] transition-colors mb-2">
                {lang === 'ar' ? 'إكسسوارات CNC' : 'Accessoires CNC'}
              </h3>
              <p className="text-xs text-[#525A66] leading-relaxed">
                {lang === 'ar'
                  ? 'محركات Broche، معدات صياغة ومعادن، وقطع غيار متوفرة بالدار البيضاء.'
                  : 'Broches CNC, équipements spécialisés et accessoires professionnels disponibles à Casablanca.'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/cnc-news')}
              className="group text-start bg-[#F8F9FA] border border-black/[0.08] hover:border-[#EA580C] rounded-lg p-6 transition-colors cursor-pointer"
            >
              <p className="text-xs font-medium text-[#C2410C] mb-1.5">
                {lang === 'ar' ? 'أدلة ومقارنات' : 'Ingénierie & Conseil'}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#0F1115] group-hover:text-[#C2410C] transition-colors mb-2">
                {lang === 'ar' ? 'أخبار CNC' : 'News CNC'}
              </h3>
              <p className="text-xs text-[#525A66] leading-relaxed">
                {lang === 'ar'
                  ? 'أدلة ليزر CO2، مقارنة الفايبر والبلازما ونصائح الصيانة الوقائية.'
                  : 'Guide complet CNC Laser CO2, comparatifs Fiber vs Plasma et maintenance préventive.'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/vectors')}
              className="group text-start bg-[#F8F9FA] border border-black/[0.08] hover:border-[#EA580C] rounded-lg p-6 transition-colors cursor-pointer"
            >
              <p className="text-xs font-medium text-[#C2410C] mb-1.5">
                {lang === 'ar' ? 'ملفات جاهزة للقص' : 'Fichiers prêts à découper'}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#0F1115] group-hover:text-[#C2410C] transition-colors mb-2">
                {lang === 'ar' ? 'ملفات Vectorsfile' : 'Vectorsfile'}
              </h3>
              <p className="text-xs text-[#525A66] leading-relaxed">
                {lang === 'ar'
                  ? 'مكتبة ملفات DXF و CDR و PDF مجانية لآلات ليزر CO2 و CNC Router.'
                  : 'Bibliothèque complète de modèles vectoriels DXF, CDR et PDF pour Laser CO2 et CNC Router.'}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 6. CLEAN DXF VECTOR LIBRARY TEASER BANNER (Separate route /vectors) */}
      <section className="bg-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F1115] text-white rounded-lg border border-white/10 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#FACC15] mb-2">
                <Layers className="w-4 h-4" />
                <span>{t.vectorsTeaser.kicker}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-2.5">
                {t.vectorsTeaser.heading}
              </h2>
              <p className="text-sm text-white/70 leading-relaxed mb-3">
                {t.vectorsTeaser.description}
              </p>
              <p className="font-mono text-xs text-white/50">
                {t.vectorsTeaser.formatsNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/vectors')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              <span>{t.vectorsTeaser.cta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* Workshop Case Preview Modal */}
      {activeCaseModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCaseModal(null);
          }}
        >
          <div className="bg-[#14171D] text-white border border-white/15 rounded-lg max-w-2xl w-full overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#FACC15]">
                  {activeCaseModal.sector[lang]} · {activeCaseModal.city[lang]}
                </p>
                <h3 className="font-display text-base font-semibold">
                  {activeCaseModal.clientName} — {activeCaseModal.machineUsed}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseModal(null)}
                aria-label="Close preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-[16/9] bg-black">
              <img
                src={activeCaseModal.previewImage}
                alt={activeCaseModal.clientName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <p className="font-display text-lg font-semibold text-white">
                  {activeCaseModal.metricHeadline[lang]}
                </p>
                <p className="text-xs text-white/75 mt-1">
                  « {activeCaseModal.quote[lang]} » — {activeCaseModal.author[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
