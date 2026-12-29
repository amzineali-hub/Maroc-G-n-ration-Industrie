import { useState, useEffect, useMemo, type FormEvent } from 'react';
import {
  X,
  Printer,
  MessageCircle,
  CheckCircle2,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  computeFinalPrice,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINES, MACHINE_CATEGORIES, type Machine } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface ProformaModalProps {
  open: boolean;
  lang: Lang;
  initialMachine?: Machine | null;
  onClose: () => void;
  inlinePage?: boolean;
  source?: string;
}

const MOROCCO_CITIES = [
  'Casablanca',
  'Rabat',
  'Tanger',
  'Marrakech',
  'Agadir',
  'Meknès',
  'Kénitra',
  'Oujda',
  'El Jadida',
  'Tétouan',
];

export function computeFinalPriceMad(basePriceMad?: number | null): number | null {
  return computeFinalPrice(basePriceMad ?? null);
}

export function ProformaModal({
  open,
  lang,
  initialMachine,
  onClose,
  inlinePage = false,
  source = 'catalogue',
}: ProformaModalProps) {
  const isAr = lang === 'ar';
  const t = TRANSLATIONS[lang];

  const [selectedId, setSelectedId] = useState<string>(
    initialMachine?.id || MACHINES[0].id
  );
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [sector, setSector] = useState(
    isAr ? 'النجارة والخشب' : 'Menuiserie & Bois'
  );
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialMachine) {
      setSelectedId(initialMachine.id);
    }
  }, [initialMachine]);

  useEffect(() => {
    setSector(isAr ? 'النجارة والخشب' : 'Menuiserie & Bois');
  }, [isAr]);

  useEffect(() => {
    if (open) {
      setSubmittedRef(null);
      setError('');
    }
  }, [open]);

  const selectedMachine = useMemo(
    () => MACHINES.find((m) => m.id === selectedId) || MACHINES[0],
    [selectedId]
  );

  const unitPriceMad = useMemo(
    () => computeFinalPriceMad(selectedMachine.basePriceMAD),
    [selectedMachine.basePriceMAD]
  );

  const totalPriceMad = useMemo(() => {
    if (unitPriceMad === null) return null;
    return unitPriceMad * Math.max(1, quantity);
  }, [unitPriceMad, quantity]);

  if (!open && !inlinePage) return null;

  const formatAmountMad = (amount: number | null) => {
    if (amount === null) {
      return isAr ? 'السعر عند الطلب' : 'Prix sur demande';
    }
    const formatted = `\u2066${amount
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u2069`;
    return isAr ? `${formatted} درهم` : `${formatted} MAD`;
  };

  const buildWhatsappMessage = (ref: string) => {
    const machineLine = `${selectedMachine.name[lang]} (${selectedMachine.sku}) — ${formatAmountMad(
      unitPriceMad
    )}`;

    return [
      isAr
        ? `مرحباً ${SITE_CONFIG.brandName} (${SITE_CONFIG.city.ar})،`
        : `Bonjour ${SITE_CONFIG.brandName} (${SITE_CONFIG.city.fr}),`,
      `${isAr ? 'مرجع الفاتورة التقديرية' : 'Réf. Proforma'} : ${ref}`,
      `${isAr ? 'الشركة / الورشة' : 'Entreprise'} : ${company || '—'}`,
      `${isAr ? 'الاسم الكامل' : 'Contact'} : ${contactName || '—'} (${clientPhone || '—'})`,
      `${isAr ? 'المدينة' : 'Ville'} : ${city || '—'} | ${isAr ? 'القطاع' : 'Secteur'} : ${sector || '—'}`,
      `${isAr ? 'الآلة' : 'Machine'} : ${machineLine}`,
      `${isAr ? 'الكمية' : 'Quantité'} : ${quantity}`,
      totalPriceMad !== null
        ? `${isAr ? 'المجموع التقديري' : 'Total estimatif'} : ${formatAmountMad(totalPriceMad)}`
        : null,
      notes ? `${isAr ? 'ملاحظات' : 'Remarques'} : ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !clientPhone.trim() || clientPhone.trim().length < 8) {
      setError(
        isAr
          ? 'يرجى ملء الاسم الكامل ورقم الهاتف.'
          : 'Veuillez renseigner votre nom complet et votre numéro de téléphone.'
      );
      return;
    }

    setError('');
    const ref = `MGI-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(ref);
    window.open(buildWhatsAppUrl(buildWhatsappMessage(ref)), '_blank', 'noopener,noreferrer');

    trackEvent('proforma_submitted', {
      lang,
      source,
      productSlug: selectedMachine.slug,
      productName: selectedMachine.name[lang],
      finalPriceMad: totalPriceMad,
      quantity,
      city,
      sector,
      proformaRef: ref,
    });
  };

  const handlePrint = () => {
    trackEvent('proforma_printed', {
      lang,
      source: 'proforma_modal',
      productSlug: selectedMachine.slug,
      productName: selectedMachine.name[lang],
      finalPriceMad: totalPriceMad,
      proformaRef: submittedRef ?? 'draft',
    });
    window.print();
  };

  const previewRef =
    submittedRef ?? `MGI-${new Date().getFullYear()}-DEVIS`;
  const whatsappHref = buildWhatsAppUrl(buildWhatsappMessage(previewRef));

  const cardContent = (
    <div
      id="proforma-printable"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative w-full rounded-2xl border border-[#FACC15]/35 bg-[#0F1115] p-6 text-[#F8F9FA] shadow-2xl ${
        inlinePage ? 'max-w-3xl mx-auto' : 'max-h-[92vh] max-w-2xl overflow-y-auto'
      }`}
    >
      {/* En-tête */}
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FACC15]">
            {SITE_CONFIG.brandName}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-white">
            {isAr
              ? 'طلب عرض سعر رسمي (Devis Proforma)'
              : 'Demande de Devis Proforma'}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-white/75">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#FACC15]" />
              {SITE_CONFIG.city[lang]}
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() =>
                trackEvent('phone_click', { lang, source: 'proforma_modal' })
              }
              className="inline-flex items-center gap-1 font-mono hover:text-[#FACC15] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#FACC15]" />
              <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
        {!inlinePage && (
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white cursor-pointer shrink-0 print:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Sélection & Récapitulatif machine */}
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 space-y-3">
        <div className="print:hidden">
          <label className="block text-xs font-medium text-[#FACC15] mb-1.5">
            {t.proforma.machineLabel}
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2.5 text-sm font-medium text-white outline-none focus:border-[#FACC15]"
          >
            {MACHINE_CATEGORIES.map((cat) => (
              <optgroup key={cat.id} label={cat.label[lang]} className="bg-[#0F1115] text-white">
                {MACHINES.filter((m) => m.category === cat.id).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[lang]} — {formatPriceMAD(m.basePriceMAD, lang)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div>
            <span dir="ltr" className="inline-block text-xs font-mono text-[#FACC15]">
              {selectedMachine.sku} · {selectedMachine.workingArea}
            </span>
            <p className="text-base font-semibold text-white">
              {selectedMachine.name[lang]}
            </p>
            <p className="text-xs text-white/60">
              {selectedMachine.power} · {selectedMachine.materials[lang]}
            </p>
          </div>
          <div className="text-end">
            <p className="text-xs text-white/60">
              {quantity > 1
                ? isAr
                  ? `المجموع التقديري (${quantity}×)`
                  : `Total estimatif (${quantity}×)`
                : isAr
                ? 'السعر التقديري للوحدة'
                : 'Prix unitaire estimatif'}
            </p>
            <p className="font-display text-lg font-extrabold text-[#FACC15] tabular-nums">
              {formatAmountMad(totalPriceMad)}
            </p>
            {quantity > 1 && unitPriceMad !== null && (
              <p className="text-[11px] text-white/55 tabular-nums">
                {formatAmountMad(unitPriceMad)} / {isAr ? 'وحدة' : 'unité'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs text-white/80">
            {isAr ? 'اسم الشركة / الورشة' : 'Entreprise / Atelier'}
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={isAr ? 'اسم الشركة' : 'Ex : Industrie Métal SARL'}
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#FACC15]"
            />
          </label>
          <label className="block text-xs text-white/80">
            {isAr ? 'الاسم الكامل *' : 'Nom du contact *'}
            <input
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder={isAr ? 'الاسم الكامل' : 'Ex : Mehdi Chraibi'}
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#FACC15]"
            />
          </label>
          <label className="block text-xs text-white/80">
            {isAr ? 'رقم الهاتف / واتساب *' : 'Téléphone / WhatsApp *'}
            <input
              required
              type="tel"
              dir="ltr"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="+212 6XX-XXXXXX"
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#FACC15]"
            />
          </label>
          <label className="block text-xs text-white/80">
            {isAr ? 'المدينة' : 'Ville'}
            <input
              list="mgi-morocco-cities"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus:border-[#FACC15]"
            />
            <datalist id="mgi-morocco-cities">
              {MOROCCO_CITIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </label>
          <label className="block text-xs text-white/80">
            {isAr ? 'القطاع' : "Secteur d'activité"}
            <input
              list="mgi-proforma-sectors"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus:border-[#FACC15]"
            />
            <datalist id="mgi-proforma-sectors">
              {t.proforma.sectors.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </label>
          <label className="block text-xs text-white/80">
            {isAr ? 'الكمية' : 'Quantité'}
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Number(e.target.value) || 1))
              }
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus:border-[#FACC15] tabular-nums"
            />
          </label>
        </div>

        <label className="block text-xs text-white/80">
          {isAr
            ? 'ملاحظات تقنية أو شروط الدفع'
            : 'Besoins spécifiques / Installation'}
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isAr
                ? 'سمك المعدن، نوع الخشب، أو طلب تمويل...'
                : 'Ex : Découpe acier 10 mm, besoin financement leasing...'
            }
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#FACC15]"
          />
        </label>

        {error && (
          <p className="text-xs font-medium text-red-400">{error}</p>
        )}

        {submittedRef && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-xs text-emerald-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                {isAr
                  ? `تم إنشاء المرجع ${submittedRef} — يمكنك الإرسال مباشرة عبر واتساب.`
                  : `Référence ${submittedRef} générée — prête à envoyer sur WhatsApp (${SITE_CONFIG.phoneDisplay}).`}
              </span>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', {
                  lang,
                  source: 'proforma_confirmation',
                  productSlug: selectedMachine.slug,
                  proformaRef: submittedRef,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#EA580C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#F97316] transition-colors shrink-0 print:hidden"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{isAr ? 'فتح واتساب' : 'Ouvrir WhatsApp'}</span>
            </a>
          </div>
        )}

        <p className="text-[11px] text-white/50">{t.proforma.validity}</p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white/90 transition hover:bg-white/10 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>
              {isAr ? 'طباعة الفاتورة التقديرية' : 'Imprimer le récapitulatif'}
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-sm font-display font-black text-[#0F1115] border border-[#B45309] shadow-[0_3px_0_0_#92400E] transition hover:-translate-y-0.5 hover:bg-[#FDE047] active:translate-y-[2px] cursor-pointer"
            >
              {isAr ? 'توليد الفاتورة التقديرية' : 'Générer la Proforma'}
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', {
                  lang,
                  source: 'proforma_submit',
                  productSlug: selectedMachine.slug,
                  productName: selectedMachine.name[lang],
                  finalPriceMad: totalPriceMad,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-display font-black text-white border border-[#9A3412] shadow-[0_3px_0_0_#7C2D12] transition hover:-translate-y-0.5 hover:bg-[#F97316] active:translate-y-[2px]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{isAr ? 'إرسال عبر واتساب' : 'Envoyer sur WhatsApp'}</span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );

  if (inlinePage) {
    return (
      <div className="pt-32 pb-20 bg-[#F8F9FA] min-h-screen px-4 sm:px-6">
        {cardContent}
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.proforma.title}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {cardContent}
    </div>
  );
}
