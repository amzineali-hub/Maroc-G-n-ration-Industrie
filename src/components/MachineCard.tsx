import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Cpu } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINE_CATEGORIES, type Machine } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface MachineCardProps {
  machine: Machine;
  lang: Lang;
  onViewDetails: (machine: Machine) => void;
  onRequestProforma: (machine: Machine) => void;
}

export function MachineCard({
  machine,
  lang,
  onViewDetails,
  onRequestProforma,
}: MachineCardProps) {
  const t = TRANSLATIONS[lang];
  const [imgSrc, setImgSrc] = useState(machine.image);
  const [imgFailed, setImgFailed] = useState(false);

  const categoryLabel =
    MACHINE_CATEGORIES.find((c) => c.id === machine.category)?.label[lang] || '';
  const priceText = formatPriceMAD(machine.basePriceMAD, lang);

  const whatsappMessage =
    lang === 'ar'
      ? `مرحباً Maroc Génération Industrie، أرغب في عرض سعر للآلة: ${machine.name.ar} (${machine.sku}) — السعر التقديري: ${priceText}.`
      : `Bonjour Maroc Génération Industrie, je souhaite un devis pour la machine : ${machine.name.fr} (${machine.sku}) — Tarif affiché : ${priceText}.`;

  const handleWhatsAppClick = () => {
    trackEvent('whatsapp_click', {
      source: 'machine_card',
      machineId: machine.id,
      machineSku: machine.sku,
      priceDisplayed: priceText,
    });
  };

  return (
    <article className="group flex flex-col bg-white border border-black/[0.08] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#EA580C]/60">
      {/* 4:3 High-resolution Product Visual */}
      <button
        type="button"
        onClick={() => onViewDetails(machine)}
        className="relative aspect-[4/3] w-full bg-[#ECEEF1] overflow-hidden text-start cursor-pointer block"
      >
        {!imgFailed ? (
          <img
            src={imgSrc}
            alt={machine.name[lang]}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => {
              if (machine.fallbackImage && imgSrc !== machine.fallbackImage) {
                setImgSrc(machine.fallbackImage);
              } else {
                setImgFailed(true);
              }
            }}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#161920] to-[#0F1115] text-white/75 p-6">
            <Cpu className="w-9 h-9 text-[#FACC15] mb-2" />
            <span className="font-mono text-xs text-white/60">{machine.sku}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
        <div className="absolute bottom-3 start-4 end-4 flex items-center justify-between text-xs font-medium text-white">
          <span className="font-mono tracking-tight">{machine.powerHighlight[lang]}</span>
          <span className="text-white/85">
            {machine.inStockCasablanca ? t.catalog.inStock : t.catalog.onOrder}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Clean unboxed metadata kicker */}
        <div className="flex items-center gap-2 text-xs text-[#5A6270] mb-2">
          <span className="font-medium text-[#C2410C]">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span dir="ltr" className="font-mono tabular-nums">{machine.sku}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-[#0F1115] leading-snug mb-1.5">
          <button
            type="button"
            onClick={() => onViewDetails(machine)}
            className="text-start hover:text-[#C2410C] transition-colors cursor-pointer"
          >
            {machine.name[lang]}
          </button>
        </h3>

        <p className="text-[13.5px] text-[#525A66] leading-relaxed mb-4 line-clamp-2">
          {machine.shortSubtitle[lang]}
        </p>

        {/* 3 Key Specs */}
        <dl className="space-y-2 py-3.5 border-y border-black/[0.07] text-[13px] mb-5">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#667080] shrink-0">{t.catalog.workingArea}</dt>
            <dd dir="ltr" className="font-mono text-[#0F1115] font-medium tabular-nums text-end">
              {machine.workingArea}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#667080] shrink-0">{t.catalog.power}</dt>
            <dd dir="ltr" className="text-[#0F1115] font-medium text-end truncate">
              {machine.power}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#667080] shrink-0">{t.catalog.materials}</dt>
            <dd className="text-[#0F1115] text-end truncate">
              {machine.materials[lang]}
            </dd>
          </div>
        </dl>

        {/* Price + Dual Action */}
        <div className="mt-auto">
          <div className="flex items-baseline justify-between mb-4">
            <span className="font-display text-xl font-bold text-[#0F1115] tabular-nums">
              {priceText}
            </span>
            <button
              type="button"
              onClick={() => onRequestProforma(machine)}
              className="text-xs font-medium text-[#C2410C] hover:text-[#0F1115] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.catalog.proformaBtn}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(machine)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#0F1115] bg-[#F8F9FA] border border-black/12 rounded-md hover:border-[#0F1115] transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              <span>{t.catalog.datasheet}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#EA580C] rounded-md hover:bg-[#C2410C] transition-colors duration-200 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{t.catalog.whatsappQuote}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
