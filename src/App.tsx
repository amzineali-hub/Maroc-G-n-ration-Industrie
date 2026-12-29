import { useState, useEffect, useCallback } from 'react';
import { SITE_CONFIG, trackEvent, type Lang } from './config/siteConfig';
import {
  MACHINES,
  type CatalogFilterCategory,
  type Machine,
} from './data/catalog';
import { SeoManager } from './components/SeoManager';
import { Header } from './components/Header';
import { HomeSections } from './components/HomeSections';
import { ProductDetailView } from './components/ProductDetailView';
import { VectorLibraryView } from './components/VectorLibraryView';
import {
  AccessoriesView,
  CatalogPageView,
  ContactPageView,
  ShowroomPageView,
} from './components/SecondaryViews';
import {
  AboutPageView,
  CncNewsPageView,
  OccasionPageView,
} from './components/ExtraPagesView';
import { FinancingView } from './components/FinancingView';
import { ProformaModal } from './components/ProformaModal';
import { AssistantWidget } from './components/AssistantWidget';
import { PromoBadge } from './components/PromoBadge';
import { Footer } from './components/Footer';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'fr';
  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'ar') return 'ar';
  if (params.get('lang') === 'fr') return 'fr';
  const stored = window.localStorage.getItem('mgi_lang');
  return stored === 'ar' ? 'ar' : 'fr';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [pathname, setPathname] = useState<string>(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [catalogCategory, setCatalogCategory] = useState<CatalogFilterCategory>('all');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteMachine, setQuoteMachine] = useState<Machine | null>(null);
  const [financeMachine, setFinanceMachine] = useState<Machine | null>(null);
  const [vectorsNoIndex, setVectorsNoIndex] = useState<boolean>(
    SITE_CONFIG.seoDefaults.vectorsNoIndexDefault
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleLangChange = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('mgi_lang', nextLang);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const navigate = useCallback((nextPath: string, category?: CatalogFilterCategory) => {
    if (category) {
      setCatalogCategory(category);
    } else if (nextPath === '/machines') {
      setCatalogCategory('all');
    }
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleViewMachine = useCallback(
    (machine: Machine) => {
      navigate(`/machines/${machine.slug}`);
    },
    [navigate]
  );

  const handleOpenProforma = useCallback((machine?: Machine | null) => {
    setQuoteMachine(machine || null);
    setQuoteModalOpen(true);
    trackEvent('quote_modal_open', {
      machineId: machine?.id || 'general',
      machineSku: machine?.sku || 'general',
    });
  }, []);

  const activeMachine = pathname.startsWith('/machines/')
    ? MACHINES.find((m) => `/machines/${m.slug}` === pathname) || null
    : null;

  const renderPage = () => {
    if (activeMachine) {
      return (
        <ProductDetailView
          machine={activeMachine}
          lang={lang}
          onBack={() => navigate('/machines')}
          onSelectMachine={handleViewMachine}
          onOpenProforma={(m) => handleOpenProforma(m)}
          onNavigateShowroom={() => navigate('/showroom-casablanca')}
          onFinance={(m) => {
            setFinanceMachine(m);
            navigate('/financement');
          }}
        />
      );
    }

    switch (pathname) {
      case '/machines':
        return (
          <CatalogPageView
            key={catalogCategory}
            lang={lang}
            initialCategory={catalogCategory}
            onViewMachine={handleViewMachine}
            onOpenProforma={(m) => handleOpenProforma(m)}
          />
        );
      case '/accessoires':
        return <AccessoriesView lang={lang} />;
      case '/vectors':
        return (
          <VectorLibraryView
            lang={lang}
            vectorsNoIndex={vectorsNoIndex}
            onToggleNoIndex={() => setVectorsNoIndex((prev) => !prev)}
          />
        );
      case '/showroom-casablanca':
        return <ShowroomPageView lang={lang} />;
      case '/financement':
        return (
          <FinancingView
            key={financeMachine?.id || 'general'}
            lang={lang}
            machine={financeMachine}
            onOpenProforma={handleOpenProforma}
          />
        );
      case '/devis':
        return (
          <ProformaModal
            open
            inlinePage
            lang={lang}
            initialMachine={quoteMachine}
            onClose={() => navigate('/')}
          />
        );
      case '/occasion':
        return (
          <OccasionPageView
            lang={lang}
            onNavigateShowroom={() => navigate('/showroom-casablanca')}
          />
        );
      case '/cnc-news':
        return (
          <CncNewsPageView
            lang={lang}
            onOpenQuote={() => handleOpenProforma(null)}
          />
        );
      case '/a-propos':
        return (
          <AboutPageView
            lang={lang}
            onNavigate={(path) => navigate(path)}
            onOpenQuote={() => handleOpenProforma(null)}
          />
        );
      case '/contact':
        return (
          <ContactPageView
            lang={lang}
            onOpenQuote={() => handleOpenProforma(null)}
          />
        );
      default:
        return (
          <HomeSections
            lang={lang}
            onViewMachine={handleViewMachine}
            onOpenProforma={handleOpenProforma}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F1115]">
      <SeoManager
        lang={lang}
        pathname={pathname}
        activeMachine={activeMachine}
        vectorsNoIndex={vectorsNoIndex}
      />

      <Header
        lang={lang}
        onLangChange={handleLangChange}
        pathname={pathname}
        activeCategory={catalogCategory}
        onNavigate={navigate}
        onOpenQuote={() => handleOpenProforma(null)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        lang={lang}
        onNavigate={navigate}
        onOpenQuote={() => handleOpenProforma(null)}
      />

      <ProformaModal
        open={quoteModalOpen}
        lang={lang}
        initialMachine={quoteMachine}
        onClose={() => setQuoteModalOpen(false)}
      />

      <PromoBadge
        lang={lang}
        onOpenQuote={() => handleOpenProforma(null)}
      />

      {SITE_CONFIG.features.assistant && (
        <AssistantWidget lang={lang} onOpenQuote={() => handleOpenProforma(null)} />
      )}
    </div>
  );
}
