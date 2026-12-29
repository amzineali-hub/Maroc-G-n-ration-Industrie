import { useState } from 'react';
import {
  Check,
  MessageCircle,
  Calendar,
  BookOpen,
  X,
  Building2,
  ShieldCheck,
  Truck,
  GraduationCap,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import {
  CNC_NEWS_ARTICLES,
  USED_MACHINES,
  type CncNewsArticle,
} from '../data/catalog';

export function OccasionPageView({
  lang,
  onNavigateShowroom,
}: {
  lang: Lang;
  onNavigateShowroom: () => void;
}) {
  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#C2410C] mb-2">
            {lang === 'ar' ? 'المعدات المستعملة المفحوصة' : 'Bon Occasion · Seconde Main Certifiée'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight mb-3">
            {lang === 'ar'
              ? 'آلات مستعملة ومجددة جاهزة للعمل في الدار البيضاء'
              : 'Machines révisées et testées dans notre atelier de Casablanca'}
          </h1>
          <p className="text-[15px] text-[#525A66] leading-relaxed">
            {lang === 'ar'
              ? 'تخضع كل آلة مستعملة لفحص هندسي وكهربائي كامل وتُسلّم مع ضمان ورشة لمدة 6 أشهر وتكوين للمشغلين.'
              : 'Chaque équipement d’occasion est intégralement révisé par nos techniciens, testé en découpe réelle et livré avec garantie atelier 6 mois et mise en service.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {USED_MACHINES.map((item) => {
            const price = formatPriceMAD(item.basePriceMAD, lang);
            const waText =
              lang === 'ar'
                ? `مرحباً ${SITE_CONFIG.brandName}، أنا مهتم بالآلة المستعملة: ${item.name.ar} (${item.sku}) — ${price}.`
                : `Bonjour ${SITE_CONFIG.brandName}, je suis intéressé par l’occasion révisée : ${item.name.fr} (${item.sku}) — ${price}.`;

            return (
              <article
                key={item.id}
                className="bg-white border border-black/[0.08] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#ECEEF1] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute bottom-3 start-4 end-4 flex items-center justify-between text-xs text-white font-medium">
                    <span dir="ltr" className="font-mono tabular-nums">
                      {item.year} · {item.hoursUsed}
                    </span>
                    <span className="text-[#FACC15]">{item.condition[lang]}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs text-[#667080] flex items-center gap-2 mb-1.5">
                    <span dir="ltr" className="font-mono text-[#C2410C] font-medium">{item.sku}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.warranty[lang]}</span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-[#0F1115] leading-snug mb-3">
                    {item.name[lang]}
                  </h2>

                  <dl className="space-y-1.5 text-xs py-3 border-y border-black/[0.07] mb-4">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#667080]">
                        {lang === 'ar' ? 'مساحة العمل' : 'Zone utile'}
                      </dt>
                      <dd dir="ltr" className="font-mono text-[#0F1115]">{item.workingArea}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#667080]">
                        {lang === 'ar' ? 'التجهيز' : 'Configuration'}
                      </dt>
                      <dd dir="ltr" className="text-[#0F1115] text-end">{item.power}</dd>
                    </div>
                  </dl>

                  <ul className="space-y-2 text-xs text-[#525A66] mb-6">
                    {item.inspectionPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#EA580C] shrink-0 mt-0.5" />
                        <span>{pt[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4 border-t border-black/[0.07]">
                    <p className="font-display text-2xl font-bold text-[#0F1115] tabular-nums mb-4">
                      {price}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={onNavigateShowroom}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#0F1115] bg-[#F8F9FA] border border-black/12 rounded-md hover:border-[#0F1115] transition-colors cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#C2410C]" />
                        <span>{lang === 'ar' ? 'حجز معاينة' : 'Tester sur place'}</span>
                      </button>

                      <a
                        href={buildWhatsAppUrl(waText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            source: 'occasion_card',
                            machineSku: item.sku,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#EA580C] rounded-md hover:bg-[#C2410C] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'حجز واتساب' : 'Réserver'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CncNewsPageView({
  lang,
  onOpenQuote,
}: {
  lang: Lang;
  onOpenQuote: () => void;
}) {
  const [activeArticle, setActiveArticle] = useState<CncNewsArticle | null>(null);

  return (
    <div className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#C2410C] mb-2">
            {lang === 'ar' ? 'أخبار CNC وأدلة تقنية' : 'CNC News · Veille & Ingénierie'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight mb-3">
            {lang === 'ar'
              ? 'مقالات تقنية وإرشادات تشغيل لورشات CNC والليزر'
              : 'Guides techniques, comparatifs & retours d’atelier'}
          </h1>
          <p className="text-[15px] text-[#525A66] leading-relaxed">
            {lang === 'ar'
              ? 'نصائح مهندسينا بالدار البيضاء لاختيار الآلة المناسبة، الصيانة الوقائية وتمويل مشاريعكم الصناعية.'
              : 'Les dossiers pratiques de nos ingénieurs à Casablanca pour choisir, entretenir et rentabiliser vos équipements industriels.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CNC_NEWS_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-black/[0.08] rounded-lg overflow-hidden flex flex-col hover:border-[#EA580C]/60 transition-colors"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="aspect-[16/9] w-full bg-[#ECEEF1] overflow-hidden cursor-pointer block"
              >
                <img
                  src={article.image}
                  alt={article.title[lang]}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                />
              </button>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#667080] mb-2">
                  <span className="font-medium text-[#C2410C]">{article.tag[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr" className="font-mono tabular-nums">{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime[lang]}</span>
                </div>

                <h2 className="font-display text-xl font-semibold text-[#0F1115] leading-snug mb-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="text-start hover:text-[#C2410C] transition-colors cursor-pointer"
                  >
                    {article.title[lang]}
                  </button>
                </h2>

                <p className="text-sm text-[#525A66] leading-relaxed mb-5">
                  {article.excerpt[lang]}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1115] hover:text-[#C2410C] transition-colors cursor-pointer self-start"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#C2410C]" />
                  <span>{lang === 'ar' ? 'قراءة المقال كاملاً' : 'Lire le dossier complet'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-black/10 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F1115] text-white sticky top-0">
              <div className="text-xs text-[#FACC15] font-medium">
                {activeArticle.tag[lang]} · {activeArticle.date}
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/9] w-full bg-[#ECEEF1]">
              <img
                src={activeArticle.image}
                alt={activeArticle.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0F1115] leading-snug">
                {activeArticle.title[lang]}
              </h2>
              {activeArticle.content.map((para, idx) => (
                <p key={idx} className="text-[15px] text-[#3F4652] leading-relaxed">
                  {para[lang]}
                </p>
              ))}
              <div className="pt-4 border-t border-black/[0.08] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onOpenQuote();
                  }}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'طلب فاتورة أولية Proforma' : 'Demander un Devis Proforma'}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'ar'
                      ? `مرحباً، قرأت المقال "${activeArticle.title.ar}" وأرغب في استشارة.`
                      : `Bonjour, suite à votre dossier "${activeArticle.title.fr}", je souhaite un conseil technique.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'cnc_news_article' })}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AboutPageView({
  lang,
  onNavigate,
  onOpenQuote,
}: {
  lang: Lang;
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}) {
  const pillars = [
    {
      icon: Building2,
      title: lang === 'ar' ? 'مركزنا بالدار البيضاء' : 'Pôle Technique à Casablanca',
      desc:
        lang === 'ar'
          ? 'قاعة عرض ومستودع مركزي بمساحة مجهزة لتجربة الآلات وتخزين قطع الغيار الأصلية.'
          : 'Un showroom opérationnel et un magasin central à Ain Sebaâ, Casablanca, pour tester vos fichiers avant acquisition et garantir un stock de pièces permanent.',
    },
    {
      icon: Truck,
      title: lang === 'ar' ? 'توصيل وتركيب بالمغرب وإفريقيا' : 'Déploiement Maroc & Afrique',
      desc:
        lang === 'ar'
          ? 'نقل آمن، تركيب ومعايرة هندسية كاملة في كافة مدن المملكة وتصدير نحو غرب إفريقيا.'
          : 'Livraison, manutention et mise en géométrie sur site dans toutes les régions du Maroc (Tanger, Rabat, Casablanca, Marrakech, Agadir, Oujda) et export Afrique.',
    },
    {
      icon: GraduationCap,
      title: lang === 'ar' ? 'تكوين عملي للمشغلين' : 'Formation Opérateur Incluse',
      desc:
        lang === 'ar'
          ? 'تأهيل فريقكم على برامج CypCut و ArtCAM و LightBurn والصيانة الوقائية.'
          : 'Prise en main complète de vos équipes sur site (FAO, Nesting, CypCut, ArtCAM, Aspire, LightBurn) jusqu’à l’autonomie totale en production.',
    },
    {
      icon: Wrench,
      title: lang === 'ar' ? 'ضمان 12 شهراً وخدمة ما بعد البيع' : 'Garantie 12 Mois & SAV Réactif',
      desc:
        lang === 'ar'
          ? 'مواكبة تقنية مستمرة وتدخل سريع عبر خط موحد +212 719-242064.'
          : 'Diagnostic immédiat, interventions rapides partout au Maroc et expédition 24h des consommables optiques, broches et pièces d’usure.',
    },
  ];

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#C2410C] mb-2">
              {lang === 'ar' ? 'من نحن' : 'À Propos · Qui Sommes-Nous'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1115] tracking-tight text-balance mb-4">
              {lang === 'ar'
                ? 'Maroc Génération Industrie: شريككم المرجعي لتجهيز المصانع والورشات'
                : 'Maroc Génération Industrie, partenaire d’équipement des ateliers exigeants'}
            </h1>
            <p className="text-[15px] text-[#525A66] leading-relaxed mb-4">
              {lang === 'ar'
                ? 'نواكب المقاولات الصناعية وورشات المعادن والنجارة والإشهار والبناء في المغرب عبر توفير آلات CNC، الليزر فايبر، ليزر CO2، البلازما، آلات النجارة ومكابس الثني والخرسانة.'
                : 'Basée à Casablanca, Maroc Génération Industrie sélectionne, importe et intègre des machines industrielles de haute précision — CNC Router, Fiber Laser, Laser CO2, CNC Plasma, machines bois, béton et machines-outils — pour les industriels, artisans et groupes BTP.'}
            </p>
            <p className="text-[15px] text-[#525A66] leading-relaxed mb-8">
              {lang === 'ar'
                ? 'التزامنا يتجاوز البيع: دراسة تقنية قبلية، تجارب حية بقاعة العرض، تركيب ميداني، تكوين المشغلين وضمان 12 شهراً.'
                : 'Notre engagement dépasse la fourniture de machines : étude technique préalable, essais sur vos propres matériaux au showroom, installation clé en main, formation des opérateurs et suivi SAV durable.'}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'طلب عرض سعر' : 'Demander un Devis'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/showroom-casablanca')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0F1115] text-white rounded-md hover:bg-[#232730] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'زيارة قاعة العرض' : 'Visiter le Showroom Casablanca'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-lg overflow-hidden border border-black/[0.08] bg-[#0F1115]">
              <img
                src={SITE_CONFIG.assets.showroom}
                alt={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.city[lang]}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-white border border-black/[0.08] rounded-lg p-6"
              >
                <Icon className="w-5 h-5 text-[#EA580C] mb-4" />
                <h2 className="font-display text-base font-semibold text-[#0F1115] mb-2">
                  {p.title}
                </h2>
                <p className="text-sm text-[#525A66] leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-[#0F1115] text-white rounded-lg p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg font-semibold">
                {lang === 'ar'
                  ? 'هل تخطط لتجهيز ورشة جديدة أو تحديث خط الإنتاج؟'
                  : 'Un projet d’équipement neuf ou d’extension d’atelier ?'}
              </h3>
              <p className="text-sm text-white/70 mt-1">
                {SITE_CONFIG.address[lang]} · {SITE_CONFIG.showroomHours[lang]}
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(
              lang === 'ar'
                ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في دراسة مشروع تجهيز ورشة.`
                : `Bonjour ${SITE_CONFIG.brandName}, je souhaite planifier un échange avec votre équipe technique à Casablanca.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'about_page' })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors whitespace-nowrap shrink-0"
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
