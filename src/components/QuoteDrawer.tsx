import { useEffect } from 'react';
import { ClipboardList, Send, Trash2, X } from 'lucide-react';
import { buildCatalogWhatsAppUrl, type CatalogLine } from '../data/catalog';

interface QuoteDrawerProps {
  isOpen: boolean;
  items: CatalogLine[];
  storeName: string;
  onStoreNameChange: (name: string) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
  onGoToQuickQuote: () => void;
}

export function QuoteDrawer({
  isOpen,
  items,
  storeName,
  onStoreNameChange,
  onRemoveItem,
  onClearAll,
  onClose,
  onGoToQuickQuote,
}: QuoteDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappUrl = buildCatalogWhatsAppUrl(storeName, items);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-primary/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      onClick={onClose}
    >
      <div
        className="h-full w-full max-w-md border-l border-light-outline-variant bg-light-surface-container-lowest flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-gutter-lg border-b border-light-outline-variant bg-light-primary-container text-light-on-primary shrink-0">
            <div className="flex flex-col">
              <h2 id="quote-drawer-title" className="font-headline text-title-lg">
                Tu solicitud de cotización
              </h2>
              <span className="font-body text-label-sm text-light-on-primary-container">
                Atención preferencial a ferreterías
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar panel de cotización"
              className="inline-flex items-center justify-center w-9 h-9 rounded text-light-on-primary hover:bg-light-primary cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-amber"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>

          <div className="p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto flex-1">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="store-name-input"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Nombre de ferretería o distribuidor
              </label>
              <input
                id="store-name-input"
                type="text"
                value={storeName}
                onChange={(e) => onStoreNameChange(e.target.value)}
                placeholder="Ej. Ferretería Central S.A."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
              />
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {items.length === 0 ? (
                <div className="p-gutter-lg rounded border border-light-outline-variant bg-light-surface-container-low text-center">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Aún no has agregado líneas. Selecciona &quot;Cotizar línea&quot; en cualquier producto del catálogo.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-label-lg text-light-primary truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                        {item.specs}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Quitar ${item.title}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded text-light-outline hover:text-light-error shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <footer className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Send className="w-5 h-5 text-brand-amber shrink-0" aria-hidden="true" />
            <span>Enviar pedido por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToQuickQuote();
            }}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change cursor-pointer"
          >
            <ClipboardList className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Completar en cotización rápida</span>
          </button>

          <button
            type="button"
            onClick={onClearAll}
            disabled={items.length === 0}
            className="w-full px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant font-label text-label-sm hover:text-light-error disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Vaciar lista
          </button>
        </footer>
      </div>
    </div>
  );
}
