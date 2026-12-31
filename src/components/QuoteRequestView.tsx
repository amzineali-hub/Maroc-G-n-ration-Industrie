import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Mail, MessageCircle, Minus, Plus, Printer, Search, Trash2 } from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  computeFinalPrice,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINES } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';
import { loadQuoteItems, saveQuoteItems, type QuoteItem } from '../config/quoteCart';

/** Remise annoncée sur le site, appliquée aux articles dont le prix est affiché. */
const DISCOUNT_RATE = 0.1;
const FORM_KEY = 'mgi_quote_form';

const CITIES = ['Casablanca', 'Rabat', 'Tanger', 'Marrakech', 'Agadir', 'Fès', 'Meknès', 'Kénitra', 'Oujda', 'El Jadida', 'Tétouan', 'Béni Mellal', 'Laâyoune'];

const CLIENT_TYPES = [
  { fr: 'Société', ar: 'شركة' },
  { fr: 'Nouvelle entreprise (sans bilan)', ar: 'مقاولة حديثة (بدون حصيلة)' },
  { fr: 'Coopérative', ar: 'تعاونية' },
  { fr: 'Auto-entrepreneur', ar: 'مقاول ذاتي' },
  { fr: 'Particulier', ar: 'خواص' },
];

const TEXT = {
  fr: {
    intro: 'Ajoutez tous les articles souhaités, indiquez vos coordonnées, puis envoyez la demande en un seul message.',
    s1: 'Vos articles', s2: 'Vos coordonnées', s3: 'Précisions', s4: 'Récapitulatif et envoi',
    search: 'Ajouter un article (ex : laser, CNC…)',
    noResult: 'Aucun article trouvé.',
    addCustom: 'Ajouter « {q} » comme article hors catalogue',
    empty: 'Votre liste est vide. Recherchez un article ci-dessus ou parcourez le catalogue.',
    browse: 'Parcourir le catalogue',
    custom: 'Article hors catalogue',
    onRequest: 'Prix sur demande',
    qty: 'Quantité', remove: 'Retirer',
    name: 'Nom et prénom *', company: 'Société / coopérative / atelier', phone: 'Téléphone / WhatsApp *',
    email: 'E-mail', city: 'Ville de livraison', type: 'Vous êtes', sector: "Secteur d'activité",
    ice: 'ICE (si disponible)', 
    financing: 'Je souhaite être accompagné pour le financement',
    notes: 'Besoins particuliers (matériaux, épaisseurs, délai, installation…)',
    subtotal: 'Sous-total', discount: 'Remise 10 %', total: 'Total estimatif',
    pending: '{n} article(s) au prix sur demande, non compris dans le total.',
    disclaimer: "Montants indicatifs, à confirmer par la proforma de Maroc Génération Industrie.",
    send: 'Envoyer sur WhatsApp', mail: 'Envoyer par e-mail', print: 'Imprimer / PDF',
    howSent: "La demande nous parvient lorsque vous validez l'envoi dans WhatsApp ou dans votre messagerie.",
    errItems: 'Ajoutez au moins un article.',
    errContact: 'Indiquez votre nom et un numéro de téléphone valide.',
    title: 'Demande de devis proforma', ref: 'Référence', date: 'Date', item: 'Article', unit: 'Prix unitaire', line: 'Montant',
    yes: 'Oui', no: 'Non', client: 'Client', fin: 'Financement souhaité', hello: 'Bonjour',
  },
  ar: {
    intro: 'أضيفوا جميع المعدات المطلوبة، ثم بياناتكم، وأرسلوا الطلب في رسالة واحدة.',
    s1: 'المعدات المطلوبة', s2: 'بياناتكم', s3: 'تفاصيل إضافية', s4: 'الملخص والإرسال',
    search: 'أضيفوا منتجاً (مثال: ليزر، CNC…)',
    noResult: 'لم يتم العثور على أي منتج.',
    addCustom: 'إضافة «{q}» كمنتج خارج الكتالوج',
    empty: 'القائمة فارغة. ابحثوا عن منتج أعلاه أو تصفحوا الكتالوج.',
    browse: 'تصفح الكتالوج',
    custom: 'منتج خارج الكتالوج',
    onRequest: 'السعر عند الطلب',
    qty: 'الكمية', remove: 'حذف',
    name: 'الاسم الكامل *', company: 'الشركة / التعاونية / الورشة', phone: 'الهاتف / الواتساب *',
    email: 'البريد الإلكتروني', city: 'مدينة التوصيل', type: 'صفتكم', sector: 'قطاع النشاط',
    ice: 'رقم ICE (إن وجد)', 
    financing: 'أرغب في المواكبة للحصول على التمويل',
    notes: 'حاجيات خاصة (المواد، السمك، الأجل، التركيب…)',
    subtotal: 'المجموع', discount: 'خصم 10%', total: 'المجموع التقديري',
    pending: '{n} منتج بسعر عند الطلب، غير محتسب في المجموع.',
    disclaimer: 'مبالغ تقديرية، تؤكدها الفاتورة الأولية لـ Maroc Génération Industrie.',
    send: 'إرسال عبر واتساب', mail: 'إرسال بالبريد', print: 'طباعة / PDF',
    howSent: 'يصلنا الطلب عندما تؤكدون الإرسال في واتساب أو في بريدكم.',
    errItems: 'أضيفوا منتجاً واحداً على الأقل.',
    errContact: 'المرجو إدخال الاسم ورقم هاتف صحيح.',
    title: 'طلب فاتورة أولية', ref: 'المرجع', date: 'التاريخ', item: 'المنتج', unit: 'ثمن الوحدة', line: 'المبلغ',
    yes: 'نعم', no: 'لا', client: 'الزبون', fin: 'التمويل مطلوب', hello: 'مرحباً',
  },
};

const EMPTY_FORM = { name: '', company: '', phone: '', email: '', city: '', type: '', sector: '', ice: '', notes: '', financing: false };

function loadForm(): typeof EMPTY_FORM {
  try {
    return { ...EMPTY_FORM, ...JSON.parse(window.sessionStorage.getItem(FORM_KEY) || '{}') };
  } catch {
    return EMPTY_FORM;
  }
}

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const inputClass =
  'mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-base text-[#0F1115] placeholder:text-[#94A3B8] outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20';

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-sm">
      <h2 className="flex items-center gap-3 font-display text-lg font-bold text-[#0F1115] mb-4">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FACC15] text-sm font-black">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

// Boutons plutôt qu'une liste déroulante : le texte de la liste native ne suit pas le zoom.
function Choices({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="mb-5">
      <legend className="mb-2 text-sm font-semibold text-[#334155]">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(value === o ? '' : o)}
            className={`rounded-lg border-2 px-4 py-2.5 text-base font-semibold cursor-pointer ${
              value === o
                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                : 'border-[#CBD5E1] bg-white text-[#0F1115] hover:border-[#1D4ED8]'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function QuoteRequestView({ lang, onNavigate }: { lang: Lang; onNavigate: (path: string) => void }) {
  const tx = TEXT[lang];
  const t = TRANSLATIONS[lang];
  const [items, setItems] = useState<QuoteItem[]>(loadQuoteItems);
  const [form, setForm] = useState(loadForm);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [reference] = useState(() => `MGI-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);

  useEffect(() => saveQuoteItems(items), [items]);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(FORM_KEY, JSON.stringify(form));
    } catch {
      // Stockage indisponible.
    }
  }, [form]);

  const set = (field: keyof typeof EMPTY_FORM) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const money = (amount: number) => {
    const n = `\u2066${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u2069`;
    return lang === 'ar' ? `${n} درهم` : `${n} MAD`;
  };

  const lines = items.map((item) => {
    const machine = item.machineId ? MACHINES.find((m) => m.id === item.machineId) : undefined;
    const unit = machine ? computeFinalPrice(machine.basePriceMAD) : null;
    return {
      ...item,
      machine,
      name: machine ? machine.name[lang] : item.label || tx.custom,
      sku: machine ? machine.sku : tx.custom,
      unit,
      amount: unit === null ? null : unit * item.qty,
    };
  });
  const subtotal = lines.reduce((sum, l) => sum + (l.amount ?? 0), 0);
  const discount = Math.round(subtotal * DISCOUNT_RATE);
  const total = subtotal - discount;
  const pending = lines.filter((l) => l.amount === null).length;

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (query.trim().length < 2) return [];
    return MACHINES.filter((m) => {
      const hay = normalize(`${m.name.fr} ${m.name.ar} ${m.sku}`);
      return words.every((w) => hay.includes(w));
    }).slice(0, 8);
  }, [query]);

  const addItem = (item: QuoteItem) => {
    setItems((list) =>
      list.some((i) => i.key === item.key)
        ? list.map((i) => (i.key === item.key ? { ...i, qty: i.qty + 1 } : i))
        : [...list, item]
    );
    setQuery('');
    setError('');
  };
  const setQty = (key: string, qty: number) =>
    setItems((list) => list.map((i) => (i.key === key ? { ...i, qty: Math.min(999, Math.max(1, qty || 1)) } : i)));

  const details: Array<[string, string]> = (
    [
      [tx.name, form.name],
      [tx.company, form.company],
      [tx.phone, form.phone],
      [tx.email, form.email],
      [tx.city, form.city],
      [tx.type, form.type],
      [tx.sector, form.sector],
      [tx.ice, form.ice],
      [tx.fin, form.financing ? tx.yes : ''],
      [tx.notes, form.notes],
    ] as Array<[string, string]>
  )
    .filter(([, value]) => value.trim())
    .map(([label, value]) => [label.replace(/\s*\*$/, ''), value.trim()]);

  const message = [
    `${tx.hello} ${SITE_CONFIG.brandName},`,
    `${tx.title} — ${reference}`,
    '',
    ...lines.map(
      (l, i) =>
        `${i + 1}. ${l.name}${l.machine ? ` (${l.sku})` : ''} × ${l.qty} — ${l.amount === null ? tx.onRequest : money(l.amount)}`
    ),
    '',
    ...(subtotal > 0
      ? [`${tx.subtotal} : ${money(subtotal)}`, `${tx.discount} : -${money(discount)}`, `${tx.total} : ${money(total)}`, '']
      : []),
    ...details.map(([label, value]) => `${label} : ${value}`),
  ].join('\n');

  const validate = () => {
    const problem = !items.length
      ? tx.errItems
      : !form.name.trim() || form.phone.replace(/\D/g, '').length < 8
      ? tx.errContact
      : '';
    setError(problem);
    return !problem;
  };

  const track = (name: 'proforma_submitted' | 'proforma_printed', channel: string) =>
    trackEvent(name, {
      lang,
      source: channel,
      proformaRef: reference,
      itemCount: items.length,
      finalPriceMad: total || null,
      city: form.city || undefined,
    });

  const sendWhatsapp = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    track('proforma_submitted', 'whatsapp');
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };
  const sendMail = () => {
    if (!validate()) return;
    track('proforma_submitted', 'email');
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `${tx.title} ${reference}`
    )}&body=${encodeURIComponent(message)}`;
  };
  const print = () => {
    if (!validate()) return;
    track('proforma_printed', 'print');
    window.print();
  };

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="pt-44 sm:pt-48 lg:pt-52 pb-20 bg-[#F8F9FA] min-h-screen px-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-black text-[#0F1115]">{t.proforma.title}</h1>
        <p className="mt-2 mb-6 text-sm text-[#525A66]">{tx.intro}</p>

        <form onSubmit={sendWhatsapp} className="space-y-4" noValidate>
          <Step n={1} title={`${tx.s1}${items.length ? ` (${items.length})` : ''}`}>
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-3.5 h-4 w-4 text-[#64748B]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') e.preventDefault();
                }}
                aria-label={tx.search}
                placeholder={tx.search}
                className={`${inputClass} !mt-0 ps-9`}
              />
            </div>
            {query.trim().length >= 2 && (
              <ul className="mt-2 max-h-80 overflow-y-auto rounded-lg border border-[#CBD5E1] divide-y divide-[#E2E8F0]">
                {results.map((m) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => addItem({ key: m.id, machineId: m.id, qty: 1 })}
                      className="flex w-full items-center gap-3 p-2 text-start hover:bg-[#EFF6FF] cursor-pointer"
                    >
                      <img src={m.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-12 w-12 shrink-0 rounded object-contain bg-[#F1F5F9]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-[#0F1115] line-clamp-2">{m.name[lang]}</span>
                        <span className="block text-xs text-[#64748B]">
                          {m.sku} · {computeFinalPrice(m.basePriceMAD) === null ? tx.onRequest : money(computeFinalPrice(m.basePriceMAD)!)}
                        </span>
                      </span>
                      <Plus className="h-5 w-5 shrink-0 text-[#1D4ED8]" />
                    </button>
                  </li>
                ))}
                {!results.length && <li className="p-3 text-sm text-[#64748B]">{tx.noResult}</li>}
                <li>
                  <button
                    type="button"
                    onClick={() => addItem({ key: `custom-${normalize(query.trim())}`, label: query.trim(), qty: 1 })}
                    className="w-full p-3 text-start text-sm font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    {tx.addCustom.replace('{q}', query.trim())}
                  </button>
                </li>
              </ul>
            )}

            {!lines.length && <p className="mt-4 text-sm text-[#64748B]">{tx.empty}</p>}
            <ul className="mt-3 divide-y divide-[#E2E8F0]">
              {lines.map((l) => (
                <li key={l.key} className="py-3">
                  <div className="flex items-start gap-3">
                    {l.machine && (
                      <img src={l.machine.image} alt="" referrerPolicy="no-referrer" className="h-14 w-14 shrink-0 rounded object-contain bg-[#F1F5F9]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0F1115]">{l.name}</p>
                      <p className="text-xs text-[#64748B]">
                        {l.sku}
                        {l.unit !== null && ` · ${money(l.unit)}`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setItems((list) => list.filter((i) => i.key !== l.key))}
                      aria-label={`${tx.remove} ${l.name}`}
                      className="p-2 text-[#94A3B8] hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-lg border border-[#CBD5E1]" dir="ltr">
                      <button type="button" aria-label={`${tx.qty} -`} onClick={() => setQty(l.key, l.qty - 1)} className="p-2.5 cursor-pointer">
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        aria-label={tx.qty}
                        value={l.qty}
                        onChange={(e) => setQty(l.key, Number(e.target.value))}
                        className="w-12 bg-transparent text-center text-base sm:text-sm font-bold outline-none [appearance:textfield]"
                      />
                      <button type="button" aria-label={`${tx.qty} +`} onClick={() => setQty(l.key, l.qty + 1)} className="p-2.5 cursor-pointer">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-[#0F1115] tabular-nums">{l.amount === null ? tx.onRequest : money(l.amount)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => onNavigate('/machines')} className="mt-2 text-sm font-semibold text-[#1D4ED8] underline underline-offset-4 cursor-pointer">
              {tx.browse}
            </button>
          </Step>

          <Step n={2} title={tx.s2}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-[#334155]">{tx.name}
                <input value={form.name} onChange={set('name')} autoComplete="name" className={inputClass} />
              </label>
              <label className="text-sm font-semibold text-[#334155]">{tx.phone}
                <input type="tel" dir="ltr" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="+212 6XX-XXXXXX" className={inputClass} />
              </label>
              <label className="text-sm font-semibold text-[#334155]">{tx.company}
                <input value={form.company} onChange={set('company')} autoComplete="organization" className={inputClass} />
              </label>
              <label className="text-sm font-semibold text-[#334155]">{tx.email}
                <input type="email" dir="ltr" value={form.email} onChange={set('email')} autoComplete="email" className={inputClass} />
              </label>
              <label className="text-sm font-semibold text-[#334155]">{tx.city}
                <input list="mgi-cities" value={form.city} onChange={set('city')} className={inputClass} />
                <datalist id="mgi-cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
              </label>
              <label className="text-sm font-semibold text-[#334155]">{tx.ice}
                <input dir="ltr" inputMode="numeric" value={form.ice} onChange={set('ice')} className={inputClass} />
              </label>
            </div>
          </Step>

          <Step n={3} title={tx.s3}>
            <Choices label={tx.type} options={CLIENT_TYPES.map((c) => c[lang])} value={form.type} onChange={(type) => setForm((f) => ({ ...f, type }))} />
            <Choices label={tx.sector} options={t.proforma.sectors} value={form.sector} onChange={(sector) => setForm((f) => ({ ...f, sector }))} />
            <label className="mt-4 flex items-center gap-3 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-sm font-semibold text-[#1E3A8A] cursor-pointer">
              <input type="checkbox" checked={form.financing} onChange={(e) => setForm((f) => ({ ...f, financing: e.target.checked }))} className="h-5 w-5 accent-[#1D4ED8]" />
              {tx.financing}
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#334155]">{tx.notes}
              <textarea rows={3} value={form.notes} onChange={set('notes')} className={inputClass} />
            </label>
          </Step>

          <Step n={4} title={tx.s4}>
            {subtotal > 0 && (
              <dl className="space-y-1 text-sm tabular-nums">
                <div className="flex justify-between"><dt>{tx.subtotal}</dt><dd>{money(subtotal)}</dd></div>
                <div className="flex justify-between text-[#C2410C]"><dt>{tx.discount}</dt><dd>-{money(discount)}</dd></div>
                <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-lg font-black"><dt>{tx.total}</dt><dd>{money(total)}</dd></div>
              </dl>
            )}
            {pending > 0 && <p className="mt-2 text-xs text-[#C2410C]">{tx.pending.replace('{n}', String(pending))}</p>}
            <p className="mt-2 text-xs text-[#64748B]">{tx.disclaimer}<br />{t.proforma.validity}</p>

            {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}

            <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3.5 text-base font-black text-white hover:bg-[#C2410C] cursor-pointer">
              <MessageCircle className="h-5 w-5" />
              {tx.send}
            </button>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button type="button" onClick={sendMail} className="flex items-center justify-center gap-2 rounded-xl border border-[#1D4ED8] px-3 py-3 text-sm font-bold text-[#1D4ED8] hover:bg-[#EFF6FF] cursor-pointer">
                <Mail className="h-4 w-4" />
                {tx.mail}
              </button>
              <button type="button" onClick={print} className="flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] px-3 py-3 text-sm font-bold text-[#334155] hover:bg-[#F1F5F9] cursor-pointer">
                <Printer className="h-4 w-4" />
                {tx.print}
              </button>
            </div>
            <p className="mt-3 text-center text-xs text-[#64748B]">{tx.howSent}</p>
          </Step>
        </form>
      </div>

      {createPortal(
        <div id="proforma-printable" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <header className="pf-head">
            <div>
              <img src="/assets/aistudio/LOGO_INDUSTRIE_dbec460f.png" alt={SITE_CONFIG.brandName} style={{ width: 130 }} />
              <p>
                <strong>{SITE_CONFIG.brandName}</strong><br />
                {SITE_CONFIG.address[lang]}<br />
                <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span> · {SITE_CONFIG.email}
              </p>
            </div>
            <div style={{ textAlign: 'end' }}>
              <h1>{tx.title}</h1>
              <p>
                {tx.ref} : <strong dir="ltr">{reference}</strong><br />
                {tx.date} : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </header>
          <div className="pf-client">
            <strong>{tx.client}</strong>
            {details.map(([label, value]) => <div key={label}>{label} : {value}</div>)}
          </div>
          <table>
            <thead>
              <tr><th>N°</th><th>{tx.item}</th><th>{tx.qty}</th><th>{tx.unit}</th><th>{tx.line}</th></tr>
            </thead>
            <tbody>
              {lines.map((l, i) => (
                <tr key={l.key}>
                  <td>{i + 1}</td>
                  <td>
                    <strong>{l.name}</strong><br />
                    <small>{l.sku}</small>
                  </td>
                  <td>{l.qty}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{l.unit === null ? tx.onRequest : money(l.unit)}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{l.amount === null ? '—' : money(l.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {subtotal > 0 && (
            <div className="pf-totals">
              <div><span>{tx.subtotal}</span><span>{money(subtotal)}</span></div>
              <div><span>{tx.discount}</span><span>-{money(discount)}</span></div>
              <div><strong>{tx.total}</strong><strong>{money(total)}</strong></div>
            </div>
          )}
          {pending > 0 && <p>{tx.pending.replace('{n}', String(pending))}</p>}
          <p className="pf-note">{tx.disclaimer} {t.proforma.validity}</p>
        </div>,
        document.body
      )}
    </div>
  );
}
