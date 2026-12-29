import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl, trackEvent, type Lang } from '../config/siteConfig';
import { type CatalogFilterCategory } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  pathname: string;
  activeCategory: CatalogFilterCategory;
  onNavigate: (path: string, category?: CatalogFilterCategory) => void;
  onOpenQuote: () => void;
}

const CNC_DROPDOWN_ITEMS: Array<{
  category: CatalogFilterCategory;
  label: { fr: string; ar: string };
}> = [
  { category: 'cnc-router', label: { fr: 'CNC Router', ar: 'راوتر CNC' } },
  { category: 'cnc-plasma', label: { fr: 'CNC Plasma', ar: 'بلازما CNC' } },
  { category: 'fiber-laser', label: { fr: 'Laser Fiber', ar: 'ليزر فايبر' } },
  { category: 'laser-co2', label: { fr: 'Laser CO2', ar: 'ليزر CO2' } },
];

export function Header({
  lang,
  onLangChange,
  pathname,
  activeCategory,
  onNavigate,
  onOpenQuote,
}: HeaderProps) {
  const t = TRANSLATIONS[lang];
  const [cncMenuOpen, setCncMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cncRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (cncRef.current && !cncRef.current.contains(e.target as Node)) {
        setCncMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (path: string, category?: CatalogFilterCategory) => {
    setCncMenuOpen(false);
    setMobileOpen(false);
    onNavigate(path, category);
  };

  const isCncActive =
    pathname === '/machines' &&
    ['cnc-machines', 'cnc-router', 'cnc-plasma', 'fiber-laser', 'laser-co2'].includes(
      activeCategory
    );

  const isCategoryActive = (cat: CatalogFilterCategory) =>
    pathname === '/machines' && activeCategory === cat;

  const isPathActive = (target: string) => pathname === target;

  const desktop3dBtn = (active: boolean) =>
    `inline-flex items-center justify-center px-1.5 min-[1340px]:px-2 min-[1600px]:px-3 py-1.5 rounded-md text-[12px] min-[1340px]:text-[12.5px] min-[1600px]:text-[14.5px] font-display font-black tracking-tight whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer select-none ${
      active
        ? 'bg-[#EA580C] text-white border border-[#9A3412] shadow-[0_4px_0_0_#7C2D12,0_6px_12px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 hover:bg-[#F97316] hover:shadow-[0_6px_0_0_#7C2D12] active:translate-y-[3px] active:shadow-[0_1px_0_0_#7C2D12]'
        : 'bg-[#FACC15] text-[#0F1115] border border-[#B45309] shadow-[0_4px_0_0_#92400E,0_6px_12px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 hover:bg-[#FDE047] hover:shadow-[0_6px_0_0_#C2410C,0_10px_16px_rgba(194,65,12,0.35)] active:translate-y-[3px] active:shadow-[0_1px_0_0_#92400E]'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0B0D11]/95 backdrop-blur-md border-b border-white/[0.08] text-white">
      <div className="relative z-[70] max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-[84px] sm:h-[96px] lg:h-[120px] flex items-center justify-end">
        {/* Left: Large Square Overhanging Logo — always in foreground */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label={SITE_CONFIG.brandName}
          className="absolute top-2 start-4 sm:start-6 lg:start-8 z-[80] block bg-white shadow-[0_10px_24px_rgba(0,0,0,0.4)] hover:opacity-95 transition-opacity duration-200"
        >
          <img
            src="/assets/aistudio/LOGO_INDUSTRIE_dbec460f.png"
            alt={SITE_CONFIG.brandName}
            className="w-[76px] h-[76px] sm:w-[152px] sm:h-[152px] lg:w-[168px] lg:h-[168px] object-contain block"
          />
        </a>

        {/* Right: Utility Controls + Exact 9 3D Yellow Navigation Buttons */}
        <div className="w-full ps-[144px] sm:ps-[172px] lg:ps-[188px] min-w-0 flex flex-col items-end justify-center gap-2.5">
          {/* Top-right utility row: WhatsApp/Phone + FR|AR + 3D Quote CTA + Mobile Toggle */}
          <div className="w-full flex items-center justify-end gap-2 sm:gap-4 lg:pb-2 lg:border-b lg:border-white/[0.08]">
            <a
              href={buildWhatsAppUrl(
                lang === 'ar'
                  ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في التواصل معكم.`
                  : `Bonjour ${SITE_CONFIG.brandName}, je souhaite obtenir des renseignements.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', { lang, source: 'header_top' })
              }
              title={lang === 'ar' ? 'تواصل عبر واتساب' : 'Contacter sur WhatsApp'}
              aria-label={
                lang === 'ar'
                  ? `واتساب ${SITE_CONFIG.phoneDisplay}`
                  : `WhatsApp ${SITE_CONFIG.phoneDisplay}`
              }
              className="inline-flex items-center gap-2 text-sm font-mono font-bold text-[#FACC15] hover:text-white transition-colors whitespace-nowrap shrink-0 group"
            >
              <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="w-10 h-10 shrink-0 drop-shadow-[0_3px_8px_rgba(37,211,102,0.45)] transition-transform duration-150 group-hover:scale-110"
              >
                <circle cx="16" cy="16" r="15" fill="#25D366" />
                <path
                  fill="#FFFFFF"
                  d="M22.6 18.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4zM16 6.5c-5.2 0-9.5 4.2-9.5 9.5 0 1.8.5 3.5 1.4 4.9l-.9 3.4 3.5-.9c1.4.8 3 1.2 4.6 1.2 5.2 0 9.5-4.2 9.5-9.5S21.2 6.5 16 6.5zm0 17.3c-1.5 0-3-.4-4.2-1.2l-.3-.2-2.1.5.6-2-.2-.3c-.8-1.3-1.3-2.8-1.3-4.3 0-4.3 3.5-7.8 7.8-7.8 4.3 0 7.8 3.5 7.8 7.8 0 4.3-3.5 7.5-8.1 7.5z"
                />
              </svg>
              <Phone className="hidden md:block w-4 h-4 text-[#FACC15]" />
              <span dir="ltr" className="hidden md:inline">
                {SITE_CONFIG.phoneDisplay}
              </span>
            </a>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center text-sm font-extrabold text-white/70 border border-white/20 rounded-md overflow-hidden shrink-0"
            >
              <button
                type="button"
                onClick={() => onLangChange('fr')}
                className={`px-2.5 sm:px-3 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'fr'
                    ? 'bg-[#FACC15] text-[#0F1115] font-black'
                    : 'hover:text-white'
                }`}
              >
                FR
              </button>
              <span className="w-px h-4 bg-white/20" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onLangChange('ar')}
                className={`px-2.5 sm:px-3 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'ar'
                    ? 'bg-[#FACC15] text-[#0F1115] font-black'
                    : 'hover:text-white'
                }`}
              >
                AR
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 text-sm font-display font-black bg-[#EA580C] text-white border border-[#9A3412] rounded-md shadow-[0_4px_0_0_#7C2D12] hover:-translate-y-0.5 hover:bg-[#F97316] hover:shadow-[0_6px_0_0_#7C2D12] active:translate-y-[3px] active:shadow-[0_1px_0_0_#7C2D12] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.requestQuote}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menu"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#B45309] bg-[#FACC15] text-[#0F1115] shadow-[0_3px_0_0_#92400E] active:translate-y-[2px] active:shadow-[0_1px_0_0_#92400E] transition-all cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
            </button>
          </div>

          {/* Bottom-right navigation row: Exact 9 Yellow 3D Relief Buttons */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex w-full items-center justify-end gap-1 min-[1600px]:gap-2 pb-1"
          >
            {/* 1. CNC Machines (with exact 4-item 3D dropdown) */}
            <div
              className="relative"
              ref={cncRef}
              onMouseEnter={() => setCncMenuOpen(true)}
              onMouseLeave={() => setCncMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => handleLinkClick('/machines', 'cnc-machines')}
                aria-expanded={cncMenuOpen}
                className={`${desktop3dBtn(isCncActive || cncMenuOpen)} gap-1`}
              >
                <span>{lang === 'ar' ? 'آلات CNC' : 'CNC Machines'}</span>
                <ChevronDown
                  className={`w-4 h-4 stroke-[2.75] transition-transform duration-200 ${
                    cncMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {cncMenuOpen && (
                <div className="absolute top-full start-0 pt-2.5 w-56 z-50">
                  <div className="bg-[#FACC15] border-2 border-[#B45309] rounded-lg shadow-2xl p-2.5 space-y-2">
                    {CNC_DROPDOWN_ITEMS.map((item) => {
                      const subActive = isCategoryActive(item.category);
                      return (
                        <button
                          key={item.category}
                          type="button"
                          onClick={() => handleLinkClick('/machines', item.category)}
                          className={`w-full text-start px-3.5 py-2.5 rounded-md text-[15px] font-display font-black transition-all duration-150 cursor-pointer block ${
                            subActive
                              ? 'bg-[#EA580C] text-white border border-[#9A3412] shadow-[0_4px_0_0_#7C2D12] hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-[0_1px_0_0_#7C2D12]'
                              : 'bg-[#0F1115] text-[#FACC15] border border-black shadow-[0_4px_0_0_#000000] hover:-translate-y-0.5 hover:bg-[#1E232D] hover:text-white hover:shadow-[0_6px_0_0_#000000] active:translate-y-[3px] active:shadow-[0_1px_0_0_#000000]'
                          }`}
                        >
                          {item.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Machine Bois */}
            <button
              type="button"
              onClick={() => handleLinkClick('/machines', 'machines-bois')}
              className={desktop3dBtn(isCategoryActive('machines-bois'))}
            >
              {lang === 'ar' ? 'آلات النجارة' : 'Machine Bois'}
            </button>

            {/* 3. Machines Beton */}
            <button
              type="button"
              onClick={() => handleLinkClick('/machines', 'machines-beton')}
              className={desktop3dBtn(isCategoryActive('machines-beton'))}
            >
              {lang === 'ar' ? 'آلات الباطون' : 'Machines Beton'}
            </button>

            {/* 4. Machines-Outils */}
            <button
              type="button"
              onClick={() => handleLinkClick('/machines', 'machines-outils')}
              className={desktop3dBtn(isCategoryActive('machines-outils'))}
            >
              {lang === 'ar' ? 'الآلات والمعدات' : 'Machines-Outils'}
            </button>

            {/* 5. Accessoires CNC */}
            <a
              href="/accessoires"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/accessoires');
              }}
              className={desktop3dBtn(isPathActive('/accessoires'))}
            >
              {lang === 'ar' ? 'إكسسوارات CNC' : 'Accessoires CNC'}
            </a>

            {/* 6. News CNC */}
            <a
              href="/cnc-news"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/cnc-news');
              }}
              className={desktop3dBtn(isPathActive('/cnc-news'))}
            >
              {lang === 'ar' ? 'أخبار CNC' : 'News CNC'}
            </a>

            {/* 7. Vectorsfile */}
            <a
              href="/vectors"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/vectors');
              }}
              className={desktop3dBtn(isPathActive('/vectors'))}
            >
              {lang === 'ar' ? 'ملفات Vectorsfile' : 'Vectorsfile'}
            </a>

            {/* 8. Catalogue / الكتالوج */}
            <button
              type="button"
              onClick={() => handleLinkClick('/machines', 'all')}
              className={desktop3dBtn(isCategoryActive('all'))}
            >
              {lang === 'ar' ? 'الكتالوج' : 'Catalogue'}
            </button>

            <a
              href="/financement"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/financement');
              }}
              className={`${desktop3dBtn(true)} mgi-finance-cta`}
            >
              {lang === 'ar' ? 'التمويل' : 'Financement'}
            </a>

            {/* 9. Contactez-Nous */}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact');
              }}
              className={desktop3dBtn(isPathActive('/contact'))}
            >
              {lang === 'ar' ? 'اتصل بنا' : 'Contactez-Nous'}
            </a>
          </nav>
        </div>
      </div>

      {/* Yellow Modules Sidebar Drawer with Animated 3D Relief Buttons */}
      {mobileOpen && (
        <div
          className="xl:hidden fixed inset-x-0 top-full bottom-0 z-40 h-[calc(100vh-100%)]"
          role="dialog"
          aria-modal="true"
          aria-label="Modules Navigation"
        >
          {/* Dimmed backdrop */}
          <div
            className="fixed inset-0 top-[84px] sm:top-[96px] bg-black/55 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />

          {/* Industrial Yellow Sidebar Panel */}
          <aside className="relative z-10 w-full max-w-[360px] max-h-[calc(100vh-84px)] overflow-y-auto bg-gradient-to-b from-[#FACC15] via-[#FDE047] to-[#F59E0B] border-t-2 border-e-2 border-[#B45309] shadow-[8px_12px_32px_rgba(0,0,0,0.45)] px-4 pt-16 sm:pt-20 pb-8 space-y-3 text-[#0F1115]">
            {(
              [
                {
                  key: 'cnc-machines',
                  label: lang === 'ar' ? 'آلات CNC' : 'CNC Machines',
                  active: isCncActive,
                  onClick: () => handleLinkClick('/machines', 'cnc-machines'),
                  hasCncSubs: true,
                },
                {
                  key: 'machines-bois',
                  label: lang === 'ar' ? 'آلات النجارة' : 'Machine Bois',
                  active: isCategoryActive('machines-bois'),
                  onClick: () => handleLinkClick('/machines', 'machines-bois'),
                },
                {
                  key: 'machines-beton',
                  label: lang === 'ar' ? 'آلات الباطون' : 'Machines Beton',
                  active: isCategoryActive('machines-beton'),
                  onClick: () => handleLinkClick('/machines', 'machines-beton'),
                },
                {
                  key: 'machines-outils',
                  label: lang === 'ar' ? 'الآلات والمعدات' : 'Machines-Outils',
                  active: isCategoryActive('machines-outils'),
                  onClick: () => handleLinkClick('/machines', 'machines-outils'),
                },
                {
                  key: 'accessoires',
                  label: lang === 'ar' ? 'إكسسوارات CNC' : 'Accessoires CNC',
                  active: isPathActive('/accessoires'),
                  onClick: () => handleLinkClick('/accessoires'),
                },
                {
                  key: 'cnc-news',
                  label: lang === 'ar' ? 'أخبار CNC' : 'News CNC',
                  active: isPathActive('/cnc-news'),
                  onClick: () => handleLinkClick('/cnc-news'),
                },
                {
                  key: 'vectors',
                  label: lang === 'ar' ? 'ملفات Vectorsfile' : 'Vectorsfile',
                  active: isPathActive('/vectors'),
                  onClick: () => handleLinkClick('/vectors'),
                },
                {
                  key: 'catalogue',
                  label: lang === 'ar' ? 'الكتالوج' : 'Catalogue',
                  active: isCategoryActive('all'),
                  onClick: () => handleLinkClick('/machines', 'all'),
                },
                {
                  key: 'financement',
                  label: lang === 'ar' ? 'تمويل التجهيزات' : 'Financement',
                  active: isPathActive('/financement'),
                  onClick: () => handleLinkClick('/financement'),
                },
                {
                  key: 'contact',
                  label: lang === 'ar' ? 'اتصل بنا' : 'Contactez-Nous',
                  active: isPathActive('/contact'),
                  onClick: () => handleLinkClick('/contact'),
                },
              ] as const
            ).map((mod) => (
              <div key={mod.key} className="space-y-2.5">
                <button
                  type="button"
                  onClick={mod.onClick}
                  className={`group w-full flex items-center justify-between px-4 py-3.5 rounded-lg text-[19px] sm:text-[21px] font-display font-black tracking-tight transition-all duration-200 cursor-pointer select-none ${
                    mod.key === 'financement' ? 'mgi-finance-cta ' : ''
                  }${
                    mod.active || mod.key === 'financement'
                      ? 'bg-[#EA580C] text-white border border-[#9A3412] shadow-[0_5px_0_0_#7C2D12,0_8px_16px_rgba(124,45,18,0.35)] hover:-translate-y-0.5 hover:bg-[#F97316] hover:shadow-[0_7px_0_0_#7C2D12,0_12px_20px_rgba(124,45,18,0.4)] active:translate-y-[4px] active:shadow-[0_1px_0_0_#7C2D12]'
                      : 'bg-[#FACC15] text-[#0F1115] border border-[#B45309] shadow-[0_5px_0_0_#92400E,0_8px_14px_rgba(15,17,21,0.22)] hover:-translate-y-0.5 hover:bg-[#FDE047] hover:shadow-[0_7px_0_0_#C2410C,0_12px_20px_rgba(194,65,12,0.28)] active:translate-y-[4px] active:shadow-[0_1px_0_0_#92400E]'
                  }`}
                >
                  <span>{mod.label}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center justify-center w-7 h-7 rounded text-base font-black transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                      mod.active
                        ? 'bg-black/20 text-white'
                        : 'bg-[#0F1115]/12 text-[#0F1115] group-hover:bg-[#EA580C] group-hover:text-white'
                    }`}
                  >
                    ›
                  </span>
                </button>

                {'hasCncSubs' in mod && mod.hasCncSubs && (
                  <div className="grid grid-cols-2 gap-2.5 ps-2 pt-0.5 pb-1">
                    {CNC_DROPDOWN_ITEMS.map((item) => {
                      const subActive = isCategoryActive(item.category);
                      return (
                        <button
                          key={item.category}
                          type="button"
                          onClick={() => handleLinkClick('/machines', item.category)}
                          className={`px-3 py-3 rounded-md text-[15px] font-display font-extrabold text-start transition-all duration-200 cursor-pointer select-none ${
                            subActive
                              ? 'bg-[#EA580C] text-white border border-[#9A3412] shadow-[0_4px_0_0_#7C2D12] hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-[0_1px_0_0_#7C2D12]'
                              : 'bg-[#0F1115] text-[#FACC15] border border-black shadow-[0_4px_0_0_#000000,0_6px_10px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 hover:bg-[#1E232D] hover:text-white hover:shadow-[0_6px_0_0_#000000,0_10px_16px_rgba(0,0,0,0.3)] active:translate-y-[3px] active:shadow-[0_1px_0_0_#000000]'
                          }`}
                        >
                          {item.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3.5 text-lg font-display font-black bg-[#0F1115] text-[#FACC15] rounded-lg border border-black shadow-[0_5px_0_0_#000000,0_10px_18px_rgba(0,0,0,0.32)] hover:-translate-y-0.5 hover:bg-[#1E232D] hover:text-white hover:shadow-[0_7px_0_0_#000000,0_14px_22px_rgba(0,0,0,0.38)] active:translate-y-[4px] active:shadow-[0_1px_0_0_#000000] transition-all duration-200 cursor-pointer"
              >
                {t.nav.requestQuote}
              </button>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
