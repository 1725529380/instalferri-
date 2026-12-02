import { useEffect, useState } from 'react';
import { CATALOG_LINES, type CatalogLine } from './data/catalog';
import { TopBar } from './components/TopBar';
import { Footer } from './components/Footer';
import { CatalogView } from './components/CatalogView';
import { QuickQuoteView } from './components/QuickQuoteView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteDrawer } from './components/QuoteDrawer';

type ActiveScreen = 'catalog' | 'quick-quote';

const STORAGE_KEY_QUOTE_IDS = 'instalferri_quote_ids';
const STORAGE_KEY_STORE_NAME = 'instalferri_store_name';

function getScreenFromPath(): ActiveScreen {
  if (typeof window !== 'undefined' && window.location.pathname === '/cotizacion') {
    return 'quick-quote';
  }
  return 'catalog';
}

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>(getScreenFromPath);
  const [quoteIds, setQuoteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_QUOTE_IDS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((id): id is string => typeof id === 'string');
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [storeName, setStoreName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_STORE_NAME) || '';
    } catch {
      return '';
    }
  });

  const [detailItem, setDetailItem] = useState<CatalogLine | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_QUOTE_IDS, JSON.stringify(quoteIds));
    } catch {
      // Ignore storage errors
    }
  }, [quoteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STORE_NAME, storeName);
    } catch {
      // Ignore storage errors
    }
  }, [storeName]);

  useEffect(() => {
    document.title =
      screen === 'catalog'
        ? 'Catálogo Comercial — INSTALFERRI S.A.S.'
        : 'Formulario de Cotización Rápida — INSTALFERRI S.A.S.';
  }, [screen]);

  useEffect(() => {
    const handlePopState = () => {
      setScreen(getScreenFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleToggleQuoteItem = (id: string) => {
    setQuoteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleEnsureQuoteItem = (id: string) => {
    setQuoteIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleClearQuoteItems = () => {
    setQuoteIds([]);
  };

  const navigateTo = (target: ActiveScreen) => {
    setScreen(target);
    const nextPath = target === 'quick-quote' ? '/cotizacion' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quoteItems = CATALOG_LINES.filter((item) => quoteIds.includes(item.id));

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <TopBar />

      {screen === 'catalog' ? (
        <CatalogView
          quoteIds={quoteIds}
          onToggleQuoteItem={handleToggleQuoteItem}
          onOpenDetail={(item) => setDetailItem(item)}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigateToQuickQuote={() => navigateTo('quick-quote')}
        />
      ) : (
        <QuickQuoteView
          quoteIds={quoteIds}
          storeName={storeName}
          onStoreNameChange={setStoreName}
          onToggleQuoteItem={handleToggleQuoteItem}
          onEnsureQuoteItem={handleEnsureQuoteItem}
          onClearQuoteItems={handleClearQuoteItems}
          onBackToCatalog={() => navigateTo('catalog')}
        />
      )}

      <Footer />

      <ProductDetailModal
        item={detailItem}
        inQuote={detailItem ? quoteIds.includes(detailItem.id) : false}
        onClose={() => setDetailItem(null)}
        onAddToQuote={handleEnsureQuoteItem}
      />

      <QuoteDrawer
        isOpen={drawerOpen}
        items={quoteItems}
        storeName={storeName}
        onStoreNameChange={setStoreName}
        onRemoveItem={handleToggleQuoteItem}
        onClearAll={handleClearQuoteItems}
        onClose={() => setDrawerOpen(false)}
        onGoToQuickQuote={() => navigateTo('quick-quote')}
      />
    </div>
  );
}
