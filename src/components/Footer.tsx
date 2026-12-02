import { CONTACT_EMAIL, CONTACT_PHONES_DISPLAY } from '../data/catalog';

export function Footer() {
  return (
    <footer className="bg-brand-navy text-light-on-primary py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-lg text-light-on-primary">INSTALFERRI S.A.S.</h3>
          <p className="font-body text-body-md text-light-on-primary-container">
            Soluciones que construyen. Gran variedad de tuberías, accesorios, bombeo y ferretería industrial para distribuidores.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h4 className="font-label text-label-lg text-brand-amber">Contacto comercial</h4>
          <p className="font-mono text-mono-sm text-light-on-primary tabular-nums">
            {CONTACT_PHONES_DISPLAY}
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">{CONTACT_EMAIL}</p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h4 className="font-label text-label-lg text-brand-amber">Canales oficiales</h4>
          <p className="font-body text-body-md text-light-on-primary-container">
            Facebook · Instagram · TikTok
          </p>
          <p className="font-label text-label-sm text-light-on-primary-container/80">
            Atención directa a ferreterías y mayoristas
          </p>
        </div>
      </div>
    </footer>
  );
}
