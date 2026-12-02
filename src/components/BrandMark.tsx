interface BrandMarkProps {
  onClick?: () => void;
}

export function BrandMark({ onClick }: BrandMarkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded"
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="#0F2537" />
        <polygon points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5" fill="#FFFFFF" />
        <path d="M20 10L12 14.5V25.5L20 30V23.5L17 21.8V18.2L20 16.5V10Z" fill="#0F2537" />
        <path d="M20 10L28 14.5V19L23 21.8V16.5L20 15V10Z" fill="#74777D" />
        <path d="M28 20.5V25.5L20 30V24.5L23.5 22.5V20.5L28 20.5Z" fill="#E85A34" />
      </svg>
      <div className="flex flex-col">
        <span className="font-headline text-title-lg text-light-primary leading-none whitespace-nowrap">
          INSTALFERRI S.A.S.
        </span>
        <span className="font-body text-label-sm text-light-on-surface-variant whitespace-nowrap">
          Soluciones que construyen
        </span>
      </div>
    </button>
  );
}
