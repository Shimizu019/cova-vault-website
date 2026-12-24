function AndroidIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4.5 12a7.5 7.5 0 0 1 15 0z" />
      <path d="M7.7 5.9 6.2 3.4" />
      <path d="M16.3 5.9l1.5-2.5" />
      <circle cx="9.3" cy="8.7" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="8.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Brand-neutral four-pane window glyph — outline style, matches AndroidIcon. */
function WindowsIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.5" y="3.5" width="7.4" height="7.4" rx="1.2" />
      <rect x="13.1" y="3.5" width="7.4" height="7.4" rx="1.2" />
      <rect x="3.5" y="13.1" width="7.4" height="7.4" rx="1.2" />
      <rect x="13.1" y="13.1" width="7.4" height="7.4" rx="1.2" />
    </svg>
  );
}

export default function PlatformCard({
  android = false,
  children,
}: {
  android?: boolean;
  children: React.ReactNode;
}) {
  const Icon = android ? AndroidIcon : WindowsIcon;
  return (
    <article className="surface-card min-w-0 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="panel-icon">
          <Icon />
        </span>
        <h3 className="text-lg font-semibold">{android ? 'Android APK' : 'Windows desktop'}</h3>
        <span
          className={
            'rounded-full px-3 py-1 text-xs font-semibold ' +
            (android ? 'bg-cova-success/10 text-cova-success' : 'bg-cova-primary/10 text-cova-accent')
          }
        >
          {android ? 'Available' : 'Coming soon'}
        </span>
      </div>
      {children}
    </article>
  );
}
