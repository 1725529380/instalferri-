import { Mail, Phone } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONES_DISPLAY } from '../data/catalog';

export function TopBar() {
  return (
    <div className="bg-brand-navy text-light-on-primary border-b border-light-outline-variant/20">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm">
        <p className="font-label text-label-sm text-light-on-primary-container">
          Distribución mayorista para ferreterías, distribuidores y proyectos industriales
        </p>
        <div className="flex flex-wrap items-center gap-gutter-md font-mono text-mono-sm tabular-nums">
          <a
            href="tel:0987848653"
            className="inline-flex items-center gap-gutter-xs text-light-on-primary hover:text-brand-amber transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{CONTACT_PHONES_DISPLAY}</span>
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hidden sm:inline-flex items-center gap-gutter-xs text-light-on-primary hover:text-brand-amber transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{CONTACT_EMAIL}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
