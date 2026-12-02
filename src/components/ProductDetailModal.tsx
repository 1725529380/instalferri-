import { useEffect } from 'react';
import { CheckCircle2, ShoppingCart, X } from 'lucide-react';
import type { CatalogLine } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  item: CatalogLine | null;
  inQuote: boolean;
  onClose: () => void;
  onAddToQuote: (id: string) => void;
}

export function ProductDetailModal({
  item,
  inQuote,
  onClose,
  onAddToQuote,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-primary/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      aria-describedby="detail-modal-desc"
      onClick={onClose}
    >
      <div
        className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-0 max-w-xl w-full overflow-hidden shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {item.tag}
            </span>
            <h2 id="detail-modal-title" className="font-headline text-headline-md text-light-primary">
              {item.title}
            </h2>
            <p id="detail-modal-desc" className="font-body text-body-md text-light-on-surface-variant">
              {item.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha técnica"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto">
          <div className="w-full h-52 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-sm flex items-center justify-center overflow-hidden">
            <ProductImage
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="p-gutter-md rounded bg-light-surface-container-low flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Medidas / Rango comercial
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                {item.specs}
              </span>
            </div>
            <div className="p-gutter-md rounded bg-light-surface-container-low flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Presentación mayorista
              </span>
              <span className="font-body text-body-md text-light-primary">{item.pack}</span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Accesorios y aplicaciones principales
            </span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {item.apps}
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-end gap-gutter-sm p-gutter-lg border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => {
              if (!inQuote) {
                onAddToQuote(item.id);
              }
              onClose();
            }}
            className={`inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer ${
              inQuote
                ? 'bg-light-secondary-container text-light-on-secondary-container hover:opacity-90'
                : 'bg-light-primary-container text-light-on-primary hover:bg-light-primary'
            }`}
          >
            {inQuote ? (
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            ) : (
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
            )}
            <span>{inQuote ? 'Ya en cotización' : 'Agregar a cotización'}</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
