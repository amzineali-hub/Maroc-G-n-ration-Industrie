import { MapPin, Clock, MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINE_CATEGORIES, type CatalogFilterCategory } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigate: (path: string, category?: CatalogFilterCategory) => void;
  onOpenQuote: () => void;
}

export function Footer({ lang, onNavigate, onOpenQuote }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#0B0D11] text-white border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label={SITE_CONFIG.brandName}
              className="inline-flex items-center rounded-md bg-white p-1.5 shadow-sm"
            >
              <img
                src="/assets/aistudio/LOGO_INDUSTRIE_dbec460f.png"
                alt={SITE_CONFIG.brandName}
                className="h-16 w-auto object-contain block"
              />
            </a>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  lang === 'ar'
                    ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في معلومات إضافية.`
                    : `Bonjour ${SITE_CONFIG.brandName}, je souhaite des informations sur vos machines.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'footer' })}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-3.5 py-2 text-xs font-semibold border border-[#FACC15]/50 text-[#FACC15] rounded-md hover:bg-[#FACC15] hover:text-[#0F1115] transition-colors cursor-pointer"
              >
                {t.nav.requestQuote}
              </button>
            </div>
          </div>

          {/* Equipment Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#FACC15] mb-4">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <a
                  href="/machines"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/machines', 'cnc-machines');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'آلات CNC' : 'CNC Machines'}
                </a>
              </li>
              {MACHINE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="/machines"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/machines', cat.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {cat.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links — exact site pages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#FACC15] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <a
                  href="/machines"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/machines', 'all');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'الكتالوج' : 'Catalogue'}
                </a>
              </li>
              <li>
                <a
                  href="/accessoires"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/accessoires');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'إكسسوارات CNC' : 'Accessoires CNC'}
                </a>
              </li>
              <li>
                <a
                  href="/cnc-news"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/cnc-news');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'أخبار CNC' : 'News CNC'}
                </a>
              </li>
              <li>
                <a
                  href="/vectors"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/vectors');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'ملفات Vectorsfile' : 'Vectorsfile'}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'اتصل بنا' : 'Contactez-Nous'}
                </a>
              </li>
              <li>
                <a
                  href="/financement"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/financement');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ar' ? 'تمويل التجهيزات' : 'Financer mes machines'}
                </a>
              </li>
              <li>
                <a
                  href="/devis"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/devis');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.catalog.proformaBtn}
                </a>
              </li>
            </ul>
          </div>

          {/* Casablanca Showroom Details */}
          <div className="lg:col-span-3 space-y-3 text-sm text-white/70">
            <h3 className="text-xs font-semibold text-[#FACC15] mb-4">
              {t.footer.showroomTitle}
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address[lang]}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <img src="/icons/whatsapp.svg" alt="WhatsApp" className="w-4 h-4 object-contain shrink-0" />
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() => trackEvent('phone_click', { source: 'footer' })}
                className="font-mono hover:text-[#FACC15] transition-colors"
                dir="ltr"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <img src="/icons/gmail.svg" alt="" className="w-4 h-4 object-contain shrink-0" />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-[#FACC15] transition-colors break-all"
                dir="ltr"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <img src="/icons/facebook.svg" alt="" className="w-4 h-4 object-contain shrink-0" />
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FACC15] transition-colors"
              >
                {lang === 'ar' ? 'صفحتنا على فيسبوك' : 'Notre page Facebook'}
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.showroomHours[lang]}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <p>{t.footer.copyright}</p>
          <p>
            {SITE_CONFIG.city[lang]}, {SITE_CONFIG.country[lang]} ·{' '}
            <span dir="ltr" className="font-mono">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
