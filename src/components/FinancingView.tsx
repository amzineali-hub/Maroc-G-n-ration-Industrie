import { useState } from 'react';
import { FileText, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, computeFinalPrice, trackEvent, type Lang } from '../config/siteConfig';
import type { Machine } from '../data/catalog';
import {
  FINANCING_CHECKED_ON,
  FINANCING_DOCUMENTS,
  FINANCING_OPTIONS,
  FINANCING_SOURCE_URL,
  type Holder,
} from '../data/financing';

interface FinancingViewProps {
  lang: Lang;
  machine: Machine | null;
  onOpenProforma: (machine: Machine | null) => void;
}

const TEXT = {
  fr: {
    title: 'Financer mes machines',
    subtitle: 'Conseils et Orientations',
    intro: 'Choisissez votre situation et le montant pour voir les pistes à étudier.',
    holder: 'Vous êtes',
    holders: ['Entreprise en activité (avec bilans)', 'Nouvelle entreprise (sans bilan)', 'Coopérative', 'Auto-entrepreneur'],
    amount: 'Montant du projet (MAD)',
    age: 'Âge de l’entreprise',
    ages: ['Moins de 5 ans', '5 ans ou plus'],
    revenue: 'Chiffre d’affaires annuel HT',
    revenues: ['10 MDH ou moins', 'Plus de 10 MDH'],
    results: 'Pistes à étudier',
    empty: 'Indiquez le montant du projet pour voir les pistes.',
    documents: 'Pièces souvent demandées',
    proforma: 'Préparer ma proforma',
    whatsapp: 'En parler sur WhatsApp',
    source: 'Source des conditions Tamwilcom, INDH et Charte',
    notice: `Orientation donnée à titre indicatif, vérifiée le ${FINANCING_CHECKED_ON}. L’accord et les conditions relèvent de la banque, de la société de leasing ou de l’organisme public. Nous ne percevons aucune commission sur les dossiers.`,
  },
  ar: {
    title: 'تمويل التجهيزات',
    subtitle: 'نصائح وتوجيهات',
    intro: 'اختاروا وضعيتكم والمبلغ لمعرفة المسارات التي يمكن دراستها.',
    holder: 'أنتم',
    holders: ['مقاولة نشيطة (بقوائم مالية)', 'مقاولة حديثة الإحداث (بدون قوائم مالية)', 'تعاونية', 'مقاول ذاتي'],
    amount: 'مبلغ المشروع (بالدرهم)',
    age: 'عمر المقاولة',
    ages: ['أقل من 5 سنوات', '5 سنوات أو أكثر'],
    revenue: 'رقم المعاملات السنوي دون رسوم',
    revenues: ['10 ملايين درهم أو أقل', 'أكثر من 10 ملايين درهم'],
    results: 'مسارات للدراسة',
    empty: 'أدخلوا مبلغ المشروع لعرض المسارات.',
    documents: 'وثائق تطلب عادة',
    proforma: 'إعداد الفاتورة الأولية',
    whatsapp: 'تواصلوا عبر واتساب',
    source: 'مصدر شروط «تمويلكم» والمبادرة الوطنية وميثاق الاستثمار',
    notice: `توجيه على سبيل الإرشاد، تم التحقق منه بتاريخ ${FINANCING_CHECKED_ON}. قرار الموافقة وشروطها يعود للبنك أو شركة الليزينغ أو المؤسسة العمومية. لا نتقاضى أي عمولة على الملفات.`,
  },
};

const HOLDERS: Holder[] = ['company', 'new', 'cooperative', 'auto'];

const fieldClass = 'w-full bg-white border border-black/15 rounded-md px-3 py-3 text-sm';

export function FinancingView({ lang, machine, onOpenProforma }: FinancingViewProps) {
  const t = TEXT[lang];
  const price = machine ? computeFinalPrice(machine.basePriceMAD) : null;
  const [amountText, setAmountText] = useState(price ? String(price) : '');
  const [youngCompany, setYoungCompany] = useState(true);
  const [smallRevenue, setSmallRevenue] = useState(true);

  const [holder, setHolder] = useState<Holder>('company');
  const isCompany = holder === 'company';
  // Une nouvelle entreprise ou un auto-entrepreneur est traité comme récent et de petite taille.
  const profile = {
    holder,
    youngCompany: isCompany ? youngCompany : true,
    smallRevenue: isCompany ? smallRevenue : true,
  };

  const amount = Number(amountText);
  const options =
    amount > 0
      ? FINANCING_OPTIONS.filter((o) => o.matches({ ...profile, amount }))
      : [];

  const message = [
    lang === 'ar' ? 'مرحباً، أرغب في تمويل مشروع آلة.' : 'Bonjour, je souhaite financer un projet de machine.',
    machine ? `${machine.name[lang]} (${machine.sku})` : '',
    amount > 0 ? `${t.amount} : ${amount}` : '',
    `${t.holder} : ${t.holders[HOLDERS.indexOf(holder)]}`,
    isCompany ? `${t.age} : ${t.ages[youngCompany ? 0 : 1]}` : '',
    isCompany ? `${t.revenue} : ${t.revenues[smallRevenue ? 0 : 1]}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="max-w-3xl mx-auto px-4 pt-32 sm:pt-40 lg:pt-48 pb-14">
      <h1 className="font-display text-3xl font-bold mb-2">
        {t.title}
        <span className="block">{t.subtitle}</span>
      </h1>
      <p className="text-sm text-[#525A66] mb-6">{t.intro}</p>
      {machine && <p className="text-sm font-semibold mb-4">{machine.name[lang]}</p>}

      <div className="space-y-4 bg-white border border-black/[0.08] rounded-lg p-5 mb-8">
        <label className="block text-xs font-semibold space-y-1.5">
          <span>{t.holder}</span>
          <select className={fieldClass} value={holder} onChange={(e) => setHolder(e.target.value as Holder)}>
            {HOLDERS.map((h, i) => <option key={h} value={h}>{t.holders[i]}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold space-y-1.5">
          <span>{t.amount}</span>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            value={amountText}
            onChange={(e) => setAmountText(e.target.value)}
            className={fieldClass}
          />
        </label>
        {isCompany && (
          <>
        <label className="block text-xs font-semibold space-y-1.5">
          <span>{t.age}</span>
          <select className={fieldClass} value={youngCompany ? 0 : 1} onChange={(e) => setYoungCompany(e.target.value === '0')}>
            {t.ages.map((label, i) => <option key={label} value={i}>{label}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold space-y-1.5">
          <span>{t.revenue}</span>
          <select className={fieldClass} value={smallRevenue ? 0 : 1} onChange={(e) => setSmallRevenue(e.target.value === '0')}>
            {t.revenues.map((label, i) => <option key={label} value={i}>{label}</option>)}
          </select>
        </label>
          </>
        )}
      </div>

      <h2 className="font-display text-xl font-semibold mb-3">{t.results}</h2>
      {options.length === 0 ? (
        <p className="text-sm text-[#525A66] mb-8">{t.empty}</p>
      ) : (
        <ul className="space-y-3 mb-8">
          {options.map((o) => (
            <li key={o.id} className="bg-white border border-black/[0.08] rounded-lg p-4">
              <h3 className="text-sm font-semibold text-[#C2410C] mb-1">{o.title[lang]}</h3>
              <p className="text-[13.5px] leading-relaxed text-[#525A66]">{o.detail[lang]}</p>
              {o.links && (
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {o.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="text-[13px] font-bold text-blue-700 underline hover:text-blue-900">
                      {l.label} ↗
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      <h2 className="font-display text-xl font-semibold mb-3">{t.documents}</h2>
      <ul className="list-disc ps-5 text-[13.5px] text-[#525A66] space-y-1 mb-8">
        {FINANCING_DOCUMENTS[holder][lang].map((d) => <li key={d}>{d}</li>)}
      </ul>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <button
          type="button"
          onClick={() => onOpenProforma(machine)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] rounded-md cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          {t.proforma}
        </button>
        <a
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { source: 'financing', machineSku: machine?.sku || 'general' })}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA580C] rounded-md"
        >
          <MessageCircle className="w-4 h-4" />
          {t.whatsapp}
        </a>
      </div>

      <p className="text-xs text-[#667080] leading-relaxed">
        {t.notice}{' '}
        <a href={FINANCING_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline">{t.source}</a>
      </p>
    </div>
  );
}
