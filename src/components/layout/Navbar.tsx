import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import siteConfig from '../../config/site/site';
import CovaLogo from '../common/CovaLogo';
import GitHubIcon from '../common/GitHubIcon';
import ThemeButton from './ThemeButton';

const links = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/security', label: 'Security' },
  { to: '/changelog', label: 'Changelog' },
  { to: '/documentation', label: 'Documentation' },
  { to: '/about', label: 'About' },
];

function Navbar() {
  const { mode, cycle } = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const skipFocus = useRef(true);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    if (!open) {
      if (!skipFocus.current) toggleRef.current?.focus();
      skipFocus.current = false;
      return;
    }
    menuRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-cova-border bg-cova-bg/80 shadow-nav backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-h-[44px] shrink-0 items-center">
          <CovaLogo className="h-8 w-auto" />
        </Link>

        {/* Full link set fits comfortably from 1280px up; below that the menu toggle keeps every route reachable. */}
        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative flex min-h-[44px] items-center whitespace-nowrap rounded-btn px-3 text-sm font-medium transition-colors ${
                    isActive ? 'text-cova-text' : 'text-cova-muted hover:bg-cova-elevated/60 hover:text-cova-text'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-2.5 h-0.5 rounded-full bg-cova-primary transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1.5 xl:flex">
          <a
            href={siteConfig.androidRepoUrl}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-btn px-3 text-sm font-medium text-cova-muted transition-colors hover:text-cova-text"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <ThemeButton mode={mode} cycle={cycle} />
          <Link
            to="/demo"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-btn border border-cova-border px-4 text-sm font-semibold text-cova-text transition-colors hover:border-cova-primary/50 hover:text-cova-accent"
          >
            Try Demo
          </Link>
          <Link
            to="/download"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-btn bg-cova-primary px-4 text-sm font-semibold text-white shadow-card transition-colors hover:bg-cova-hover"
          >
            Download
          </Link>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeButton mode={mode} cycle={cycle} />
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-btn text-cova-text transition-colors hover:bg-cova-elevated"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" ref={menuRef} className="max-h-[calc(100dvh-66px)] overflow-y-auto border-t border-cova-border bg-cova-bg px-4 pb-5 pt-2 xl:hidden">
          <ul className="divide-y divide-cova-border">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center text-base font-medium ${
                      isActive ? 'text-cova-accent' : 'text-cova-text'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2">
            <Link
              to="/demo"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-btn border border-cova-border px-4 text-sm font-semibold text-cova-text transition-colors hover:border-cova-primary/50"
            >
              Try Demo
            </Link>
            <Link
              to="/download"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-btn bg-cova-primary px-4 text-sm font-semibold text-white shadow-card transition-colors hover:bg-cova-hover"
            >
              Download Cova Vault
            </Link>
            <a
              href={siteConfig.androidRepoUrl}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-btn border border-cova-border px-4 text-sm font-semibold text-cova-text transition-colors hover:border-cova-primary/50"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;