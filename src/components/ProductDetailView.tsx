import { ArrowLeft, Check, MessageCircle, FileText, Calendar } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINE_CATEGORIES, MACHINES, type Machine } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';
import { MachineCard } from './MachineCard';

interface ProductDetailViewProps {
  machine: Machine;
  lang: Lang;
  onBack: () => void;
  onSelectMachine: (machine: Machine) => void;
  onOpenProforma: (machine: Machine) => void;
  onFinance: (machine: Machine) => void;
  onNavigateShowroom: () => void;
}

export function ProductDetailView({
  machine,
  lang,
  onBack,
  onSelectMachine,
  onOpenProforma,
  onNavigateShowroom,
  onFinance,
}: ProductDetailViewProps) {
  const t = TRANSLATIONS[lang];
  const priceText = formatPriceMAD(machine.basePriceMAD, lang);
  const categoryLabel =
    MACHINE_CATEGORIES.find((c) => c.id === machine.category)?.label[lang] || '';

  const related = MACHINES.filter(
    (m) => m.id !== machine.id && (m.category === machine.category || m.featured)
  ).slice(0, 3);

  const whatsappMessage =
    lang === 'ar'
      ? `مرحباً Maroc Génération Industrie، أرغب في تفاصيل وعرض سعر للآلة: ${machine.name.ar} (${machine.sku}) — ${priceText}.`
      : `Bonjour Maroc Génération Industrie, je souhaite un devis proforma et la fiche complète pour : ${machine.name.fr} (${machine.sku}) — ${priceText}.`;

  return (
    <div className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#525A66] hover:text-[#0F1115] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.productDetail.backToCatalog}</span>
        </button>

        {/* Contiguous PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-48 space-y-6">
            <div className="aspect-[4/3] bg-white border border-black/[0.08] rounded-lg overflow-hidden">
              <img
                src={machine.image}
                alt={machine.name[lang]}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (
                    machine.fallbackImage &&
                    e.currentTarget.src !== machine.fallbackImage
                  ) {
                    e.currentTarget.src = machine.fallbackImage;
                  }
                }}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Technical Specs Table */}
            {machine.technicalSpecs.length > 0 && (
            <div className="bg-white border border-black/[0.08] rounded-lg p-6">
              <h2 className="font-display text-lg font-semibold text-[#0F1115] mb-4">
                {t.productDetail.specifications}
              </h2>
              <dl className="divide-y divide-black/[0.07] text-sm">
                {machine.technicalSpecs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <dt className="sm:col-span-5 text-[#667080]">{spec.label[lang]}</dt>
                    <dd
                      dir={typeof spec.value === 'string' ? 'ltr' : undefined}
                      className="sm:col-span-7 font-medium text-[#0F1115] tabular-nums rtl:text-end"
                    >
                      {typeof spec.value === 'string' ? spec.value : spec.value[lang]}
                    </dd>
                  </div>
                ))}
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-5 text-[#667080]">
                    {lang === 'ar' ? 'التغذية الكهربائية' : 'Alimentation électrique'}
                  </dt>
                  <dd dir="ltr" className="sm:col-span-7 font-mono text-[#0F1115] rtl:text-end">
                    {machine.electricalSupply}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-5 text-[#667080]">
                    {lang === 'ar' ? 'نظام التحكم' : 'Commande numérique'}
                  </dt>
                  <dd className="sm:col-span-7 font-medium text-[#0F1115]">
                    {machine.controlSystem}
                  </dd>
                </div>
              </dl>
            </div>
            )}
          </div>

          {/* Right Contiguous Purchase / Proforma Module */}
          <div className="lg:col-span-5 bg-white border border-black/[0.08] rounded-lg p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-xs text-[#667080] mb-2">
              <span className="font-medium text-[#C2410C]">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr" className="font-mono">{machine.sku}</span>
              <span aria-hidden="true">·</span>
              <span>
                {machine.inStockCasablanca ? t.catalog.inStock : t.catalog.onOrder}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1115] tracking-tight mb-3">
              {machine.name[lang]}
            </h1>

            <p className="text-[15px] text-[#525A66] leading-relaxed mb-6">
              {machine.description[lang]}
            </p>

            <div className="py-5 border-y border-black/[0.08] mb-6">
              <p className="font-display text-3xl font-bold text-[#0F1115] tabular-nums">
                {priceText}
              </p>
              <p className="text-xs text-[#667080] mt-1">
                {t.productDetail.warrantyNote}
              </p>
            </div>

            <div className="space-y-3 mb-7">
              <button
                type="button"
                onClick={() => onOpenProforma(machine)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.productDetail.requestProforma}</span>
              </button>

              <button
                type="button"
                onClick={() => onFinance(machine)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-white border border-black/15 text-[#0F1115] rounded-md hover:border-[#0F1115] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'تمويل هذه الآلة' : 'Financer cette machine'}
              </button>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    source: 'product_detail',
                    machineId: machine.id,
                    machineSku: machine.sku,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.productDetail.whatsappDirect}</span>
              </a>

              <button
                type="button"
                onClick={onNavigateShowroom}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-[#0F1115] bg-[#F8F9FA] border border-black/12 rounded-md hover:border-[#0F1115] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#C2410C]" />
                <span>{t.productDetail.bookDemo}</span>
              </button>
            </div>

            <ul className="space-y-2.5 text-xs text-[#525A66] pt-5 border-t border-black/[0.08]">
              {t.productDetail.includedServices.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Machines */}
        <section className="pt-12 border-t border-black/[0.08]">
          <h2 className="font-display text-2xl font-semibold text-[#0F1115] mb-6">
            {lang === 'ar' ? 'آلات مشابهة ومكملة' : 'Autres équipements complémentaires'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((m) => (
              <MachineCard
                key={m.id}
                machine={m}
                lang={lang}
                onViewDetails={onSelectMachine}
                onRequestProforma={onOpenProforma}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
