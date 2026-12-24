import { Link } from 'react-router-dom';
import siteConfig from '../../config/site/site';
import CovaLogo from '../common/CovaLogo';

const columns = [
  {
    heading: 'Product',
    items: [
      { label: 'Features', to: '/features' },
      { label: 'Security', to: '/security' },
      { label: 'Download', to: '/download' },
      { label: 'Try Demo', to: '/demo' },
    ],
  },
  {
    heading: 'Resources',
    items: [
      { label: 'Changelog', to: '/changelog' },
      { label: 'Documentation', to: '/documentation' },
      { label: 'About', to: '/about' },
    ],
  },
];

const projectLinks = [
  { label: 'Android Repository', href: siteConfig.androidRepoUrl },
  { label: 'Website Repository', href: siteConfig.websiteRepoUrl },
  {
    label: 'Report a bug',
    href:
      siteConfig.androidRepoUrl +
      '/issues/new?title=Bug%3A%20&body=Use%20fictional%20examples.%20Never%20include%20vault%20data.%0A%0AVersion%3A%0ASteps%3A%0AExpected%3A%0AActual%3A',
  },
  {
    label: 'Request a feature',
    href:
      siteConfig.androidRepoUrl +
      '/issues/new?title=Feature%20request%3A%20&body=Describe%20the%20problem%20and%20desired%20behavior%20without%20personal%20data.',
  },
  { label: 'GitHub Releases', href: siteConfig.androidReleasesUrl },
];

function Footer() {
  return (
    <footer className="border-t border-cova-border bg-cova-surface">
      <div className="mx-auto grid max-w-site gap-7 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:px-8 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-x-12">
        <div className="max-w-sm">
          <div className="flex items-center">
            <CovaLogo className="h-7 w-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cova-muted">
            A personal vault for keeping your everyday information organized. Android is available now;
            Windows is coming soon.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-cova-faint">
              {column.heading}
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {column.items.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="-mx-2 inline-flex min-h-[36px] items-center px-2 text-cova-muted transition-colors hover:text-cova-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="Project">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-cova-faint">Project</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {projectLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="-mx-2 inline-flex min-h-[36px] items-center px-2 text-cova-muted transition-colors hover:text-cova-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-cova-border">
        <div className="mx-auto flex max-w-site flex-col gap-1.5 px-4 py-5 text-xs text-cova-faint sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Cova Vault</p>
          <p className="sm:text-right">
            Android available · Windows coming soon · No website account required
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
