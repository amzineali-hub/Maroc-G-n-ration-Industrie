import { useState, useEffect, type FormEvent } from 'react';
import { X, Printer, MessageCircle, FileText, CheckCircle2 } from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatPriceMAD,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINES, type Machine } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface ProformaModalProps {
  open: boolean;
  lang: Lang;
  initialMachine?: Machine | null;
  onClose: () => void;
  inlinePage?: boolean;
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
  'Autre ville (Maroc)',
];

export function ProformaModal({
  open,
  lang,
  initialMachine,
  onClose,
  inlinePage = false,
}: ProformaModalProps) {
  const t = TRANSLATIONS[lang];
  const [selectedId, setSelectedId] = useState<string>(
    initialMachine?.id || MACHINES[0].id
  );
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [sector, setSector] = useState(t.proforma.sectors[0]);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [proformaRef, setProformaRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialMachine) {
      setSelectedId(initialMachine.id);
    }
  }, [initialMachine]);

  useEffect(() => {
    setSector(t.proforma.sectors[0]);
  }, [lang, t.proforma.sectors]);

  if (!open && !inlinePage) return null;

  const selectedMachine =
    MACHINES.find((m) => m.id === selectedId) || MACHINES[0];
  const formattedPrice = formatPriceMAD(selectedMachine.basePriceMAD, lang);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || phone.trim().length < 8) {
      setError(
        lang === 'ar'
          ? 'يرجى ملء الاسم الكامل ورقم الهاتف.'
          : 'Veuillez renseigner votre nom complet et votre numéro de téléphone.'
      );
      return;
    }
    setError('');
    const refNumber = `${t.proforma.refPrefix}-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setProformaRef(refNumber);
    trackEvent('proforma_submitted', {
      proformaRef: refNumber,
      machineId: selectedMachine.id,
      machineSku: selectedMachine.sku,
      priceDisplayed: formattedPrice,
      city,
      sector,
    });
  };

  const whatsappSummary =
    lang === 'ar'
      ? `فاتورة أولية (${proformaRef || 'طلب جديد'}) — Maroc Génération Industrie\nالآلة: ${selectedMachine.name.ar} (${selectedMachine.sku})\nالسعر التقديري: ${formattedPrice}\nالعميل: ${fullName} | الشركة: ${company || '-'}\nالمدينة: ${city} | القطاع: ${sector}\nالهاتف: ${phone}\nملاحظات: ${notes || '-'}`
      : `Demande de Devis Proforma (${proformaRef || 'Nouveau'}) — Maroc Génération Industrie\nMachine : ${selectedMachine.name.fr} (${selectedMachine.sku})\nTarif affiché : ${formattedPrice}\nContact : ${fullName} | Société : ${company || '-'}\nVille : ${city} | Secteur : ${sector}\nTéléphone : ${phone}\nPrécisions : ${notes || '-'}`;

  const content = (
    <div
      className={`bg-white text-[#0F1115] w-full ${
        inlinePage
          ? 'max-w-3xl mx-auto border border-black/[0.08] rounded-lg'
          : 'max-w-2xl rounded-lg shadow-2xl max-h-[92vh] overflow-y-auto border border-black/10'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-4 p-6 border-b border-black/[0.08] bg-[#0F1115] text-white rounded-t-lg">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#FACC15] mb-1">
            <FileText className="w-3.5 h-3.5" />
            <span>{SITE_CONFIG.brandName} · {SITE_CONFIG.city[lang]}</span>
          </div>
          <h2 className="font-display text-xl font-semibold">{t.proforma.title}</h2>
          <p className="text-xs text-white/65 mt-1">{t.proforma.subtitle}</p>
        </div>
        {!inlinePage && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-6 sm:p-7">
        {proformaRef ? (
          <div id="proforma-printable" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-black/10">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2410C] mb-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.proforma.readyTitle}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0F1115]">
                  {SITE_CONFIG.brandName}
                </h3>
                <p className="text-xs text-[#525A66] mt-0.5">
                  {SITE_CONFIG.address[lang]} · {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
              <div className="text-start sm:text-end">
                <p className="font-mono text-sm font-semibold text-[#0F1115] tabular-nums">
                  {proformaRef}
                </p>
                <p className="text-xs text-[#667080] tabular-nums">
                  {new Date().toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'fr-MA')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#F8F9FA] p-4 rounded-md border border-black/[0.06]">
              <div>
                <span className="text-xs text-[#667080] block">{t.proforma.fullName}</span>
                <span className="font-semibold text-[#0F1115]">{fullName}</span>
                {company && <span className="block text-xs text-[#525A66]">{company}</span>}
              </div>
              <div>
                <span className="text-xs text-[#667080] block">
                  {t.proforma.city} · {t.proforma.sector}
                </span>
                <span className="font-medium text-[#0F1115]">
                  {city} — {sector}
                </span>
                <span className="block font-mono text-xs text-[#525A66]" dir="ltr">
                  {phone}
                </span>
              </div>
            </div>

            <div className="border border-black/10 rounded-md overflow-hidden">
              <div className="grid grid-cols-12 bg-[#0F1115] text-white text-xs font-medium px-4 py-2.5">
                <span className="col-span-7">{t.proforma.machineLabel}</span>
                <span className="col-span-5 text-end">{t.proforma.priceLabel}</span>
              </div>
              <div className="grid grid-cols-12 items-center px-4 py-4 text-sm">
                <div className="col-span-7 pe-3">
                  <p className="font-semibold text-[#0F1115]">
                    {selectedMachine.name[lang]}
                  </p>
                  <p className="text-xs text-[#525A66] mt-0.5 font-mono">
                    {selectedMachine.sku} · {selectedMachine.workingArea} · {selectedMachine.power}
                  </p>
                </div>
                <div className="col-span-5 text-end font-display text-lg font-bold text-[#0F1115] tabular-nums">
                  {formattedPrice}
                </div>
              </div>
            </div>

            {notes && (
              <div className="text-xs text-[#525A66] bg-[#F8F9FA] p-3.5 rounded-md border border-black/[0.06]">
                <strong className="text-[#0F1115]">{t.proforma.notes} :</strong> {notes}
              </div>
            )}

            <p className="text-xs text-[#667080]">{t.proforma.validity}</p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 print:hidden">
              <a
                href={buildWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    source: 'proforma_modal',
                    proformaRef,
                    machineSku: selectedMachine.sku,
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.proforma.sendWhatsapp}</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#0F1115] text-white rounded-md hover:bg-[#232730] transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{t.proforma.printSummary}</span>
              </button>
            </div>

            <div className="text-center print:hidden">
              <button
                type="button"
                onClick={() => setProformaRef(null)}
                className="text-xs text-[#667080] hover:text-[#0F1115] underline underline-offset-4 cursor-pointer"
              >
                {t.proforma.newQuote}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Machine Selection + Live Price */}
            <div className="bg-[#F8F9FA] border border-black/[0.08] rounded-md p-4">
              <label className="block text-xs font-medium text-[#525A66] mb-1.5">
                {t.proforma.machineLabel}
              </label>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-black/12 rounded-md text-sm font-medium text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
              >
                {MACHINES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[lang]} — {formatPriceMAD(m.basePriceMAD, lang)}
                  </option>
                ))}
              </select>
              <div className="flex items-baseline justify-between mt-3 pt-3 border-t border-black/[0.07]">
                <span className="text-xs text-[#667080]">
                  {selectedMachine.workingArea} · {selectedMachine.power}
                </span>
                <span className="font-display text-lg font-bold text-[#0F1115] tabular-nums">
                  {formattedPrice}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#525A66] mb-1">
                  {t.proforma.fullName} *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 rounded-md text-sm text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
                  placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Ex : Mehdi Chraibi'}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#525A66] mb-1">
                  {t.proforma.company}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 rounded-md text-sm text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
                  placeholder={lang === 'ar' ? 'اسم الشركة' : 'Ex : Industrie Métal SARL'}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#525A66] mb-1">
                  {t.proforma.city}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 rounded-md text-sm text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
                >
                  {MOROCCO_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#525A66] mb-1">
                  {t.proforma.sector}
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 rounded-md text-sm text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
                >
                  {t.proforma.sectors.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525A66] mb-1">
                {t.proforma.phone} *
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 rounded-md text-sm text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
                placeholder="+212 6XX-XXXXXX"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525A66] mb-1">
                {t.proforma.notes}
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2 bg-white border border-black/15 rounded-md text-sm text-[#0F1115] focus:outline-none focus:border-[#FACC15]"
                placeholder={
                  lang === 'ar'
                    ? 'سمك المعدن، نوع الخشب، أو طلب تمويل...'
                    : 'Ex : Découpe acier 10 mm, besoin financement leasing...'
                }
              />
            </div>

            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 px-5 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors cursor-pointer"
            >
              {t.proforma.submitProforma}
            </button>
          </form>
        )}
      </div>
    </div>
  );

  if (inlinePage) {
    return (
      <div className="pt-28 pb-20 bg-[#F8F9FA] min-h-screen px-4 sm:px-6">
        {content}
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.proforma.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {content}
    </div>
  );
}
