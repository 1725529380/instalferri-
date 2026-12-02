import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Mail,
  MessageSquare,
  PlusCircle,
  Star,
} from 'lucide-react';
import {
  buildQuickQuoteMessage,
  CATALOG_LINES,
  CITIES,
  CONTACT_EMAIL,
  CONTACT_PHONES_DOT,
  FEATURED_PRODUCTS,
  PRIORITY_OPTIONS,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { BrandMark } from './BrandMark';
import { ProductImage } from './ProductImage';

interface QuickQuoteViewProps {
  quoteIds: string[];
  storeName: string;
  onStoreNameChange: (name: string) => void;
  onToggleQuoteItem: (id: string) => void;
  onEnsureQuoteItem: (id: string) => void;
  onClearQuoteItems: () => void;
  onBackToCatalog: () => void;
}

export function QuickQuoteView({
  quoteIds,
  storeName,
  onStoreNameChange,
  onToggleQuoteItem,
  onEnsureQuoteItem,
  onClearQuoteItems,
  onBackToCatalog,
}: QuickQuoteViewProps) {
  const [activeFeaturedIdx, setActiveFeaturedIdx] = useState(0);
  const [ruc, setRuc] = useState('');
  const [city, setCity] = useState<string>(CITIES[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<string>(PRIORITY_OPTIONS[0].value);
  const [submitted, setSubmitted] = useState(false);

  const checklistRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const activeFeatured = FEATURED_PRODUCTS[activeFeaturedIdx];
  const selectedLines = CATALOG_LINES.filter((item) => quoteIds.includes(item.id));

  const messageText = buildQuickQuoteMessage({
    company: storeName,
    ruc,
    city,
    phone,
    priority,
    selectedLabels: selectedLines.map((item) => item.checklistLabel),
    notes,
  });

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
  const emailSubject = `Cotización Mayorista - ${storeName.trim() || 'Distribuidor'}`;
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(messageText)}`;

  const handleFeaturedInclude = () => {
    onEnsureQuoteItem(activeFeatured.lineId);
    checklistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 30);
  };

  const handleReset = () => {
    onStoreNameChange('');
    setRuc('');
    setCity(CITIES[0]);
    setPhone('');
    setEmail('');
    setNotes('');
    setPriority(PRIORITY_OPTIONS[0].value);
    onClearQuoteItems();
    setSubmitted(false);
  };

  return (
    <>
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <BrandMark onClick={onBackToCatalog} />

          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Volver al catálogo</span>
          </button>
        </div>
      </header>

      <main className="flex-1 py-gutter-xl md:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/* Page Intro */}
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              COTIZACIÓN MAYORISTA · RESPUESTA EN 24H
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
              Formulario de Cotización Rápida
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Complete los datos de su ferretería o distribuidora y marque las líneas de interés para recibir precios mayoristas y disponibilidad inmediata.
            </p>
          </div>

          {/* Detalle de Producto Destacado */}
          <section
            aria-labelledby="featured-product-heading"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  <Star className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Producto destacado</span>
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  {activeFeatured.tag}
                </span>
              </div>

              <div className="bg-light-surface-container-lowest rounded border border-light-outline-variant p-gutter-md h-56 flex items-center justify-center overflow-hidden">
                <ProductImage
                  src={activeFeatured.image}
                  alt={activeFeatured.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div
                className="flex flex-wrap items-center gap-gutter-xs"
                role="group"
                aria-label="Cambiar producto destacado"
              >
                {FEATURED_PRODUCTS.map((featured, idx) => {
                  const isActive = idx === activeFeaturedIdx;
                  return (
                    <button
                      key={featured.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFeaturedIdx(idx)}
                      className={
                        isActive
                          ? 'px-gutter-sm py-gutter-xs rounded bg-light-primary-container text-light-on-primary font-label text-label-sm whitespace-nowrap cursor-pointer'
                          : 'px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low whitespace-nowrap cursor-pointer'
                      }
                    >
                      {featured.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <h2
                  id="featured-product-heading"
                  className="font-headline text-headline-md text-light-primary text-balance"
                >
                  {activeFeatured.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {activeFeatured.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-sm">
                  <div className="p-gutter-sm rounded bg-light-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Diámetros
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {activeFeatured.diameters}
                    </span>
                  </div>
                  <div className="p-gutter-sm rounded bg-light-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Norma / Cédula
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary">
                      {activeFeatured.norm}
                    </span>
                  </div>
                  <div className="p-gutter-sm rounded bg-light-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Empaque mayorista
                    </span>
                    <span className="font-body text-body-md text-light-primary">
                      {activeFeatured.pack}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Stock permanente para despacho inmediato
                </span>
                <button
                  type="button"
                  onClick={handleFeaturedInclude}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  <PlusCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Incluir en mi cotización</span>
                </button>
              </div>
            </div>
          </section>

          {/* Confirmation Banner */}
          {submitted && (
            <div
              ref={feedbackRef}
              role="status"
              className="rounded-md border border-light-outline-variant bg-light-secondary-container/25 p-gutter-md flex items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-sm">
                <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                <p className="font-body text-body-md text-light-on-surface">
                  Solicitud preparada correctamente. Puede enviarla ahora por WhatsApp o correo electrónico.
                </p>
              </div>
            </div>
          )}

          {/* Two-Column Form + Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Form */}
            <form
              id="quick-quote-form"
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-xl"
            >
              {/* Section 1: Distributor Info */}
              <section className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
                  <h2 className="font-headline text-headline-md text-light-primary">
                    1. Datos del distribuidor o ferretería
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Información para emitir su proforma comercial y coordinar despacho.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="company-name"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Razón social o nombre comercial *
                    </label>
                    <input
                      id="company-name"
                      type="text"
                      required
                      value={storeName}
                      onChange={(e) => onStoreNameChange(e.target.value)}
                      placeholder="Ej. Ferretería El Constructor S.A."
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="company-ruc"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      RUC / Cédula
                    </label>
                    <input
                      id="company-ruc"
                      type="text"
                      value={ruc}
                      onChange={(e) => setRuc(e.target.value)}
                      placeholder="1790000000001"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-0 tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="company-city"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Ciudad de entrega *
                    </label>
                    <select
                      id="company-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                    >
                      {CITIES.map((cityOption) => (
                        <option key={cityOption} value={cityOption}>
                          {cityOption}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="company-phone"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      id="company-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="099 123 4567"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-0 tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="company-email"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="company-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="compras@ferreteria.com"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Product Lines */}
              <section className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
                  <h2 className="font-headline text-headline-md text-light-primary">
                    2. Líneas de producto a cotizar
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Marque una o varias familias del tríptico y catálogo general.
                  </p>
                </div>

                <div
                  id="lines-checklist"
                  ref={checklistRef}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm"
                >
                  {CATALOG_LINES.map((line) => {
                    const checked = quoteIds.includes(line.id);
                    return (
                      <label
                        key={line.id}
                        className={`flex items-start gap-gutter-sm p-gutter-sm rounded border ${
                          checked
                            ? 'border-light-primary bg-light-surface-container'
                            : 'border-light-outline-variant bg-light-surface-container-low hover:border-light-primary'
                        } cursor-pointer transition-colors duration-state-change ease-state-change`}
                      >
                        <input
                          type="checkbox"
                          name="productLine"
                          checked={checked}
                          onChange={() => onToggleQuoteItem(line.id)}
                          className="mt-1 rounded border-light-outline text-light-primary focus:ring-0"
                        />
                        <span className="font-body text-body-md text-light-on-surface">
                          {line.checklistLabel}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>

              {/* Section 3: Order Details & Priority */}
              <section className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
                  <h2 className="font-headline text-headline-md text-light-primary">
                    3. Cantidades, medidas y prioridad
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Indique diámetros, longitudes o marcas preferidas si ya tiene un listado.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="order-notes"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Detalle de medidas o cantidades
                  </label>
                  <textarea
                    id="order-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. 50 tubos PVC SCH-40 de 2 pulgadas, 3 cajas de pegamento Weld-On 705, cotizar bombas multietápicas..."
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-0"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Tipo de solicitud
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                    {PRIORITY_OPTIONS.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-gutter-sm p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-low cursor-pointer hover:border-light-primary transition-colors duration-state-change ease-state-change"
                      >
                        <input
                          type="radio"
                          name="priority"
                          value={option.value}
                          checked={priority === option.value}
                          onChange={(e) => setPriority(e.target.value)}
                          className="text-light-primary focus:ring-0"
                        />
                        <span className="font-body text-body-md text-light-on-surface">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </section>

              <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  <ClipboardCheck className="w-5 h-5 text-brand-amber shrink-0" aria-hidden="true" />
                  <span>Generar resumen de cotización</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  Limpiar formulario
                </button>
              </div>
            </form>

            {/* Right: Live Summary & Direct Send */}
            <aside className="lg:col-span-5 flex flex-col gap-gutter-lg lg:sticky lg:top-24">
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm border-b border-light-on-primary-container/20 pb-gutter-sm">
                  <h2 className="font-headline text-title-lg">Resumen de solicitud</h2>
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm tabular-nums whitespace-nowrap">
                    {selectedLines.length} {selectedLines.length === 1 ? 'línea' : 'líneas'}
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-primary-container">
                    Distribuidor
                  </span>
                  <p className="font-body text-body-md text-light-on-primary">
                    {storeName.trim()
                      ? ruc.trim()
                        ? `${storeName.trim()} (${ruc.trim()})`
                        : storeName.trim()
                      : 'Pendiente de ingresar'}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-primary-container">
                    Ciudad y modalidad
                  </span>
                  <p className="font-body text-body-md text-light-on-primary">
                    {city} · {priority}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-primary-container">
                    Líneas seleccionadas
                  </span>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-primary-container">
                    {selectedLines.length === 0 ? (
                      <li>Ninguna línea seleccionada aún.</li>
                    ) : (
                      selectedLines.map((item) => (
                        <li key={item.id} className="flex items-center gap-gutter-xs">
                          <Check
                            className="w-4 h-4 text-brand-amber shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.checklistLabel}</span>
                        </li>
                      ))
                    )}
                  </ul>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-on-primary-container/20">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change"
                  >
                    <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-light-on-primary-container/40 text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10 transition-colors duration-state-change ease-state-change"
                  >
                    <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Enviar por correo</span>
                  </a>
                </div>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  ATENCIÓN DIRECTA
                </span>
                <h3 className="font-headline text-title-lg text-light-primary">
                  ¿Necesita asesoría técnica inmediata?
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Nuestro equipo comercial atiende pedidos de ferreterías y cotizaciones de sistemas contra incendios de lunes a sábado.
                </p>
                <p className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {CONTACT_PHONES_DOT}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
