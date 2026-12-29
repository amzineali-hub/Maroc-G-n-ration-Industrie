import { useEffect } from 'react';
import {
  SITE_CONFIG,
  buildOrganizationJsonLd,
  type Lang,
} from '../config/siteConfig';
import { buildProductJsonLd, type Machine } from '../data/catalog';

interface SeoManagerProps {
  lang: Lang;
  pathname: string;
  activeMachine?: Machine | null;
  vectorsNoIndex: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoManager({
  lang,
  pathname,
  activeMachine,
  vectorsNoIndex,
}: SeoManagerProps) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const origin = window.location.origin;
    const cleanPath = pathname === '/' ? '' : pathname;
    const canonicalUrl = `${origin}${cleanPath || '/'}`;

    let title: string = SITE_CONFIG.seoDefaults[lang].title;
    let description: string = SITE_CONFIG.seoDefaults[lang].description;

    if (activeMachine) {
      title = `${activeMachine.name[lang]} — ${SITE_CONFIG.brandName}`;
      description = activeMachine.description[lang].slice(0, 158);
    } else if (pathname === '/machines') {
      title =
        lang === 'ar'
          ? `كتالوج الآلات الصناعية — ${SITE_CONFIG.brandName}`
          : `Catalogue Machines CNC & Laser — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/vectors') {
      title =
        lang === 'ar'
          ? `مكتبة DXF والرسومات الصناعية — ${SITE_CONFIG.brandName}`
          : `Bibliothèque DXF & Vecteurs — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/showroom-casablanca') {
      title =
        lang === 'ar'
          ? `قاعة العرض بالدار البيضاء — ${SITE_CONFIG.brandName}`
          : `Showroom Casablanca & Démonstrations — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/accessoires') {
      title =
        lang === 'ar'
          ? `الإكسسوارات وخدمة ما بعد البيع — ${SITE_CONFIG.brandName}`
          : `Accessoires, Pièces & SAV Casablanca — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/financement') {
      title =
        lang === 'ar'
          ? `تمويل الآلات الصناعية — ${SITE_CONFIG.brandName}`
          : `Financer mes machines — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/devis') {
      title =
        lang === 'ar'
          ? `طلب فاتورة أولية Proforma — ${SITE_CONFIG.brandName}`
          : `Devis Proforma Industriel — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/occasion') {
      title =
        lang === 'ar'
          ? `آلات مستعملة ومفحوصة — ${SITE_CONFIG.brandName}`
          : `Bon Occasion & Machines Révisées — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/cnc-news') {
      title =
        lang === 'ar'
          ? `أخبار CNC وأدلة تقنية — ${SITE_CONFIG.brandName}`
          : `CNC News & Guides Techniques — ${SITE_CONFIG.brandName}`;
    } else if (pathname === '/a-propos') {
      title =
        lang === 'ar'
          ? `من نحن — ${SITE_CONFIG.brandName}`
          : `À propos de ${SITE_CONFIG.brandName} — Casablanca`;
    } else if (pathname === '/contact') {
      title =
        lang === 'ar'
          ? `اتصل بنا — ${SITE_CONFIG.brandName}`
          : `Contact Casablanca — ${SITE_CONFIG.brandName}`;
    }

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const robotsValue =
      pathname === '/vectors' && vectorsNoIndex ? 'noindex, follow' : 'index, follow';
    upsertMeta('name', 'robots', robotsValue);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', `${canonicalUrl}?lang=fr`, 'fr-MA');
    upsertLink('alternate', `${canonicalUrl}?lang=ar`, 'ar-MA');
    upsertLink('alternate', canonicalUrl, 'x-default');

    // Inject Organization & Product JSON-LD
    const existingOrg = document.getElementById('mgi-jsonld-org');
    const orgScript = existingOrg || document.createElement('script');
    orgScript.id = 'mgi-jsonld-org';
    orgScript.setAttribute('type', 'application/ld+json');
    orgScript.textContent = JSON.stringify(buildOrganizationJsonLd(lang, origin));
    if (!existingOrg) document.head.appendChild(orgScript);

    const existingProd = document.getElementById('mgi-jsonld-product');
    if (activeMachine) {
      const prodScript = existingProd || document.createElement('script');
      prodScript.id = 'mgi-jsonld-product';
      prodScript.setAttribute('type', 'application/ld+json');
      prodScript.textContent = JSON.stringify(
        buildProductJsonLd(activeMachine, lang, origin)
      );
      if (!existingProd) document.head.appendChild(prodScript);
    } else if (existingProd) {
      existingProd.remove();
    }
  }, [lang, pathname, activeMachine, vectorsNoIndex]);

  return null;
}
