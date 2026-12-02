import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  ClipboardList,
  Flame,
  MessageSquare,
  Package,
  Search,
  SearchX,
  ShoppingCart,
} from 'lucide-react';
import {
  CATALOG_LINES,
  CATEGORIES,
  HERO_IMAGE,
  WHATSAPP_NUMBER,
  type CatalogLine,
  type CategoryId,
} from '../data/catalog';
import { BrandMark } from './BrandMark';
import { ProductImage } from './ProductImage';

interface CatalogViewProps {
  quoteIds: string[];
  onToggleQuoteItem: (id: string) => void;
  onOpenDetail: (item: CatalogLine) => void;
  onOpenDrawer: () => void;
  onNavigateToQuickQuote: () => void;
}

export function CatalogView({
  quoteIds,
  onToggleQuoteItem,
  onOpenDetail,
  onOpenDrawer,
  onNavigateToQuickQuote,
}: CatalogViewProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_LINES.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchText =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.apps.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [activeCategory, searchQuery]);

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = document.getElementById('catalogo');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <>
      {/* Main Sticky Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex flex-col md:flex-row items-stretch md:items-center justify-between gap-gutter-md">
          <BrandMark onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

          {/* Searchbar */}
          <form
            id="catalog-search-form"
            role="search"
            onSubmit={handleSearchSubmit}
            className="flex items-center w-full md:max-w-md rounded border border-light-outline-variant bg-light-surface-container-lowest focus-within:border-light-primary transition-colors duration-state-change ease-state-change overflow-hidden"
          >
            <input
              id="search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Buscar tuberías, accesorios o marcas"
              placeholder="Buscar PVC SCH-40, Hidrinox, Conduit, pegamentos..."
              className="w-full border-0 bg-transparent px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Buscar en catálogo"
              className="inline-flex items-center justify-center px-gutter-md py-gutter-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>

          {/* Actions: Quick Quote Form + Quote Drawer */}
          <div className="flex items-center justify-end gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onNavigateToQuickQuote}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <ClipboardList className="w-4 h-4 text-light-primary" aria-hidden="true" />
              <span>Cotización rápida</span>
            </button>

            <button
              id="open-quote-drawer"
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              <span>Cotización</span>
              <span
                id="quote-count-badge"
                className="inline-flex items-center justify-center min-w-[24px] h-6 px-gutter-xs rounded-full bg-light-primary-container text-light-on-primary font-mono text-mono-sm tabular-nums"
              >
                {quoteIds.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        {/* Commercial Hero Section */}
        <section className="bg-light-primary-container text-light-on-primary border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>CATÁLOGO MAYORISTA 2026</span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                Tuberías, accesorios y equipos de bombeo para su ferretería
              </h1>

              <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
                Abastecimiento integral en líneas PVC, Hidrinox, cobre, acero al carbón, canalización Conduit EMT, pegamentos industriales y sistemas contra incendios con stock permanente para distribuidores.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#catalogo"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap"
                >
                  <span>Explorar líneas de producto</span>
                  <ArrowDown className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Hola INSTALFERRI S.A.S., deseo solicitar lista de precios para distribuidores.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-light-on-primary-container/40 text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10 transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  <MessageSquare className="w-5 h-5 text-brand-amber shrink-0" aria-hidden="true" />
                  <span>Cotizar por WhatsApp</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-on-primary-container/20">
                <div className="flex flex-col">
                  <span className="font-headline text-headline-md text-brand-amber tabular-nums">
                    12
                  </span>
                  <span className="font-body text-label-sm text-light-on-primary-container">
                    Líneas comerciales
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-md text-brand-amber tabular-nums">
                    24h
                  </span>
                  <span className="font-body text-label-sm text-light-on-primary-container">
                    Respuesta a cotizaciones
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-md text-brand-amber">
                    Nacional
                  </span>
                  <span className="font-body text-label-sm text-light-on-primary-container">
                    Despacho a distribuidores
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-md overflow-hidden border border-light-on-primary-container/20 bg-brand-navy">
                <div className="w-full h-72 md:h-80 overflow-hidden bg-brand-navy">
                  <ProductImage
                    src={HERO_IMAGE}
                    alt="Bodega mayorista de tuberías, accesorios hidráulicos y equipos de bombeo INSTALFERRI S.A.S."
                    className="w-full h-full object-cover"
                    variant="hero"
                  />
                </div>
                <div className="p-gutter-md bg-brand-navy flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-primary">
                    Stock permanente · Entrega programada
                  </span>
                  <span className="font-mono text-mono-sm text-brand-amber whitespace-nowrap">
                    B2B FERRETERÍAS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Filter & Grid Section */}
        <section id="catalogo" className="py-gutter-xl md:py-section">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
            {/* Section Header + Result Count */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-light-primary text-balance">
                  Líneas de producto y distribución
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                  Seleccione las familias de producto de su interés para consultar especificaciones técnicas o armar su pedido mayorista.
                </p>
              </div>
              <p
                id="results-counter"
                className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0"
              >
                Mostrando {filteredLines.length} de {CATALOG_LINES.length} líneas
              </p>
            </div>

            {/* Category Filter Chips */}
            <div
              id="category-filters"
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filtrar por familia de producto"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={
                      isSelected
                        ? 'inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary'
                        : 'inline-flex items-center px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary'
                    }
                  >
                    <span>{category.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Product Grid or Empty State */}
            {filteredLines.length > 0 ? (
              <div
                id="products-grid"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
              >
                {filteredLines.map((item) => {
                  const inQuote = quoteIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col h-full transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
                    >
                      <div className="bg-light-surface-container-lowest h-48 w-full flex items-center justify-center overflow-hidden border-b border-light-outline-variant p-gutter-sm">
                        <ProductImage
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                        <div className="flex flex-col gap-gutter-sm">
                          <header className="flex flex-col gap-gutter-xs">
                            <span className="font-mono text-mono-sm text-light-secondary uppercase">
                              {item.tag}
                            </span>
                            <h3 className="font-headline text-title-lg text-light-primary text-balance">
                              {item.title}
                            </h3>
                          </header>
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {item.summary}
                          </p>
                          <p className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                            {item.specs}
                          </p>
                        </div>

                        <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                          <button
                            type="button"
                            onClick={() => onToggleQuoteItem(item.id)}
                            className={`flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded ${
                              inQuote
                                ? 'bg-light-secondary-container text-light-on-secondary-container'
                                : 'bg-light-primary-container text-light-on-primary'
                            } font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary`}
                          >
                            {inQuote ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                            ) : (
                              <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                            <span>{inQuote ? 'En cotización' : 'Cotizar línea'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenDetail(item)}
                            className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                          >
                            <span>Detalles</span>
                          </button>
                        </footer>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div
                id="empty-state"
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
              >
                <SearchX className="w-11 h-11 text-light-outline" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-primary">
                    No encontramos coincidencias
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Intenta con otro término o restablece el filtro para ver las {CATALOG_LINES.length} líneas disponibles.
                  </p>
                </div>
                <button
                  id="reset-filters-btn"
                  type="button"
                  onClick={handleResetFilters}
                  className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  Mostrar todas las líneas
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Specialized Fire Protection Service Banner */}
        <section className="bg-light-surface-container-low border-y border-light-outline-variant py-gutter-xl">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-tertiary uppercase">
                SERVICIO TÉCNICO ESPECIALIZADO
              </span>
              <h2 className="font-headline text-headline-md text-light-primary text-balance">
                Diseño, Mantenimiento e Instalación de Sistemas Contra Incendios
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                Acompañamos a distribuidores y proyectos en el suministro de válvulas, gabinetes, rociadores, tubería ranurada y puesta en marcha bajo normativa vigente.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hola INSTALFERRI S.A.S., requiero información sobre Sistemas Contra Incendios.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap"
              >
                <Flame className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Consultar ingeniería</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
