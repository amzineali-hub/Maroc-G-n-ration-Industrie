export type Lang = 'fr' | 'ar';

export type TrackingEventName =
  | 'whatsapp_click'
  | 'phone_click'
  | 'quote_modal_open'
  | 'proforma_submitted'
  | 'proforma_printed'
  | 'showroom_booking'
  | 'dxf_download';

export type TrackEventName = TrackingEventName;

export interface TrackingPayload {
  brand?: string;
  city?: string;
  lang?: 'fr' | 'ar';
  productSlug?: string;
  productName?: string;
  finalPriceMad?: number | null;
  source?: string;
  [key: string]: string | number | boolean | null | undefined;
}

export const PRICE_MULTIPLIER = 1.20;

export const SITE_CONFIG = {
  brandName: 'Maroc Génération Industrie',
  brandShort: 'MGI',
  city: {
    fr: 'Casablanca',
    ar: 'الدار البيضاء',
  },
  country: {
    fr: 'Maroc',
    ar: 'المغرب',
  },
  address: {
    fr: 'Zone Industrielle Ain Sebaâ, Bd Chefchaouni, Casablanca, Maroc',
    ar: 'المنطقة الصناعية عين السبع، شارع شفشاون، الدار البيضاء، المغرب',
  },
  phoneDisplay: '+212 719-242064',
  phoneHref: 'tel:+212719242064',
  whatsappNumber: '212719242064',
  whatsappBaseUrl: 'https://wa.me/212719242064',
  email: 'industriegeneration@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61598002632194',
  priceMultiplier: PRICE_MULTIPLIER,
  warrantyMonths: 12,
  features: {
    // À activer seulement avec des témoignages réels et autorisés par les clients.
    caseStudies: false,
    // L'assistant a besoin d'un serveur (/api/assistant) absent du déploiement Vercel.
    assistant: false,
  },
  showroomHours: {
    fr: 'Lun – Ven : 08h30 – 18h30 · Sam : 09h00 – 14h00',
    ar: 'الإثنين – الجمعة: 08:30 – 18:30 · السبت: 09:00 – 14:00',
  },
  seoDefaults: {
    fr: {
      title: 'Maroc Génération Industrie — Ingénierie CNC & Laser Haute Précision',
      description:
        'Distributeur et intégrateur de machines CNC Router, Fiber Laser, Laser CO2, Plasma, Bois & Béton au Maroc. Livraison, installation, formation et garantie 12 mois — Showroom Casablanca.',
    },
    ar: {
      title: 'Maroc Génération Industrie — آلات CNC والليزر عالية الدقة بالمغرب',
      description:
        'الموزع والمجهز المرجعي لآلات CNC، الليزر فايبر، ليزر CO2، البلازما، آلات النجارة والخرسانة بالمغرب. التوصيل، التركيب، التكوين وضمان 12 شهراً — قاعة العرض بالدار البيضاء.',
    },
    vectorsNoIndexDefault: true,
  },
  assets: {
    hero: '/src/assets/images/hero_fiber_laser_1798486808936.jpg',
    fiberLaser: '/src/assets/images/real_fiber_laser_color_1798488621768.jpg',
    cncRouter: '/src/assets/images/real_cnc_router_color_1798488624282.jpg',
    laserCo2: '/src/assets/images/real_laser_co2_color_1798488624236.jpg',
    cncPlasma: '/src/assets/images/real_cnc_plasma_color_1798488624428.jpg',
    woodMachine: '/src/assets/images/real_wood_machine_color_1798488625334.jpg',
    pressConcrete: '/src/assets/images/real_press_concrete_color_1798488626979.jpg',
    showroom: '/src/assets/images/showroom_casablanca_1798486810865.jpg',
  },
} as const;

export function computeFinalPrice(basePrice: number | null): number | null {
  if (basePrice === null || !Number.isFinite(basePrice)) return null;
  const adjusted = basePrice * SITE_CONFIG.priceMultiplier;
  if (adjusted >= 10000) {
    return Math.round(adjusted / 100) * 100;
  }
  return Math.round(adjusted / 10) * 10;
}

export function formatPriceMAD(basePrice: number | null, lang: Lang = 'fr'): string {
  const finalPrice = computeFinalPrice(basePrice);
  if (finalPrice === null) {
    return lang === 'ar' ? 'السعر عند الطلب' : 'Prix sur demande';
  }
  const formatted = `\u2066${finalPrice
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u2069`;
  return lang === 'ar' ? `${formatted} درهم` : `${formatted} MAD`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(
  eventName: TrackingEventName,
  payload: TrackingPayload = {}
): void {
  if (typeof window === 'undefined') return;

  const entry = {
    event: eventName,
    brand: payload.brand ?? SITE_CONFIG.brandName,
    city: payload.city ?? SITE_CONFIG.city.fr,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(entry);

  if (import.meta.env?.DEV) {
    console.info('[MGI Tracking]', entry);
  }
}

export function buildOrganizationJsonLd(lang: Lang, origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: origin,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    sameAs: [SITE_CONFIG.facebookUrl],
    description: SITE_CONFIG.seoDefaults[lang].description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.fr,
      addressLocality: SITE_CONFIG.city.fr,
      addressCountry: 'MA',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Morocco',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.phoneDisplay,
      contactType: 'sales',
      availableLanguage: ['French', 'Arabic'],
    },
  };
}
