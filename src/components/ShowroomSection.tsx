import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { MACHINE_CATEGORIES } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';

interface ShowroomSectionProps {
  lang: Lang;
}

export function ShowroomSection({ lang }: ShowroomSectionProps) {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [machineRange, setMachineRange] = useState(MACHINE_CATEGORIES[1].label[lang]);
  const [preferredDate, setPreferredDate] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.trim().length < 8) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال الاسم الكامل ورقم هاتف صالح.'
          : 'Veuillez renseigner votre nom complet et un numéro de téléphone valide.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
    window.open(buildWhatsAppUrl(whatsappBookingText), '_blank', 'noopener,noreferrer');
    trackEvent('showroom_booking', {
      city: 'Casablanca',
      company: company.trim() || 'N/A',
      machineRange,
      preferredDate: preferredDate || 'Flexible',
    });
  };

  const whatsappBookingText =
    lang === 'ar'
      ? `مرحباً Maroc Génération Industrie، أرغب في تأكيد موعد زيارة لقاعة العرض بالدار البيضاء. الاسم: ${name} | الشركة: ${company || '-'} | الآلة: ${machineRange} | التاريخ المقترح: ${preferredDate || 'مرن'}.`
      : `Bonjour Maroc Génération Industrie, je confirme ma demande de démonstration au Showroom de Casablanca. Nom : ${name} | Société : ${company || '-'} | Gamme : ${machineRange} | Date souhaitée : ${preferredDate || 'Flexible'}.`;

  return (
    <section className="bg-[#0F1115] text-white py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Casablanca Showroom Showcase */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#F97316] tracking-wide mb-3">
                {t.showroom.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance mb-4">
                {t.showroom.heading}
              </h2>
              <p className="text-[15px] text-white/70 leading-relaxed max-w-2xl mb-8">
                {t.showroom.description}
              </p>
            </div>

            <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10 mb-8 bg-[#161920]">
              <img
                src={SITE_CONFIG.assets.showroom}
                alt={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.city[lang]}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F1115]/85 via-[#0F1115]/35 to-transparent" />
              <div className="absolute bottom-4 start-5 end-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                <span>{SITE_CONFIG.address[lang]}</span>
                <span dir="ltr" className="font-mono text-[#FACC15]">{SITE_CONFIG.phoneDisplay}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10 text-sm">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#FACC15] mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.showroom.addressLabel}</span>
                </div>
                <p className="text-white/85 leading-snug">{SITE_CONFIG.address[lang]}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-[#FACC15] mb-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t.showroom.hoursLabel}</span>
                </div>
                <p className="text-white/85 leading-snug">{SITE_CONFIG.showroomHours[lang]}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-[#FACC15] mb-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.showroom.phoneLabel}</span>
                </div>
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: 'showroom_section' })}
                  className="font-mono text-white hover:text-[#FACC15] transition-colors tabular-nums"
                  dir="ltr"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Live Demo Booking Form */}
          <div className="lg:col-span-5 bg-[#161920] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-white mb-2">
                {t.showroom.formTitle}
              </h3>
              <ul className="space-y-2 text-xs text-white/65 mb-6 pb-6 border-b border-white/10">
                {t.showroom.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#FACC15] mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submitted ? (
              <div className="my-auto py-8 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#FACC15] mx-auto" />
                <h4 className="font-display text-lg font-semibold text-white">
                  {t.showroom.successTitle}
                </h4>
                <p className="text-sm text-white/70 leading-relaxed">
                  {t.showroom.successBody}
                </p>
                <div className="pt-3 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl(whatsappBookingText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', { source: 'showroom_confirmation' })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#EA580C] text-white rounded-md hover:bg-[#C2410C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.proforma.sendWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-white/60 hover:text-white underline underline-offset-4 py-1 cursor-pointer"
                  >
                    {t.proforma.newQuote}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 mb-1.5">
                      {t.showroom.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0F1115] border border-white/15 rounded-md text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FACC15]"
                      placeholder={lang === 'ar' ? 'الاسم والنسب' : 'Ex : Rachid Benjelloun'}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-white/70 mb-1.5">
                      {t.showroom.companyLabel}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0F1115] border border-white/15 rounded-md text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FACC15]"
                      placeholder={lang === 'ar' ? 'اسم الورشة أو الشركة' : 'Ex : Atelier Métal Casa'}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-white/70 mb-1.5">
                    {t.showroom.phoneInputLabel} *
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0F1115] border border-white/15 rounded-md text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FACC15]"
                    placeholder="+212 6XX-XXXXXX"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 mb-1.5">
                      {t.showroom.machineLabel}
                    </label>
                    <select
                      value={machineRange}
                      onChange={(e) => setMachineRange(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0F1115] border border-white/15 rounded-md text-sm text-white focus:outline-none focus:border-[#FACC15]"
                    >
                      {MACHINE_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.label[lang]}>
                          {cat.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-white/70 mb-1.5">
                      {t.showroom.dateLabel}
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#0F1115] border border-white/15 rounded-md text-sm text-white focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                  </div>
                </div>

                {error && <p className="text-xs text-amber-300">{error}</p>}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] text-[#0F1115] rounded-md hover:bg-[#FDE047] transition-colors duration-200 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.showroom.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
