# Cova Vault Website

Official public website for **Cova Vault** — a personal vault for organizing credentials, notes, tasks, PeraLog, wallet, savings, folders, favorites, and calendar.

## Repositories

- **Android application:** https://github.com/Shimizu019/cova-vault
- **Website:** https://github.com/Shimizu019/cova-vault-website

The two repositories are separate. GitHub Releases of the Android repository is the source of truth for versions, APKs, and release notes.

## Stack

- React 18 + Vite 5
- TypeScript
- Tailwind CSS (primary styling)
- React Router 6 (`createBrowserRouter`)
- lucide-react (icons)
- Static build — no backend, no database, no login/signup/accounts

## Commands

```bash
npm install
npm run dev      # dev server (port 3000)
npm test         # render all pages and check links, release choices and demo data
npm run build    # refresh releases, type-check and build the static site
npm run preview  # serve production build
npm run lint     # eslint
npm run format   # prettier
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/features` | Features |
| `/security` | Security |
| `/download` | Download |
| `/changelog` | Changelog |
| `/documentation` | Documentation |
| `/demo` | Interactive demo |
| `/about` | About |
| `*` | Not Found |

## Branding

| Asset | Purpose |
| --- | --- |
| `src/assets/images/CovaLogo.png` | Horizontal wordmark — navbar and footer (`CovaLogo.tsx`) |
| `public/assets/images/screenshots/*.jpg` | Original Android screenshots in the feature gallery (`PhoneMockup.tsx`) |
| `public/favicon.png` | Browser tab / touch icon, copied from `lockLogo.png` |

`public/favicon.svg` is retained but no longer referenced by `index.html`.

## Interactive demo (`/demo`)

Use fictional information only. The demo keeps sample records in React state.
Refreshing, leaving the page or choosing **Reset demo** discards changes.
**Lock** hides the preview and masks any revealed passwords. Resuming the demo
requires no password.

- Open `/demo?tour=1` for a guided walkthrough of credentials, tasks, wallets and savings.
- The four homepage previews and all 12 feature entries open the corresponding
  demo screen. For example, `/demo?module=savings` opens savings goals.
- Open **Android preview** below the homepage feature picker to try any of the
  12 modules at phone width. Switch between Desktop and Phone on wide screens
  without resetting sample data. The preview adapts to smaller devices.
- Open `/demo?view=phone` for the dashboard or use a direct link such as
  `/demo?module=password-generator&view=phone`. The generator starts at 20
  characters. Choose **Use in new credential** to fill the sample password field.
- Star a note or credential to include it in Favorites. Use the avatar menu to
  open Profile, edit sample details and change the initials background color.
  Reset demo or refresh to discard all changes. Use fictional data only.
- **Android screenshots** displays original images separately from the interactive
  web preview. If the selected feature has no matching capture, the gallery
  offers a screen picker. The browser demo does not connect to the installed app.
- The separate `/features` example lets you try income, expenses, a food budget
  and savings contributions. Its sample data resets independently of the demo.
- PeraLog transactions update wallet balances. Wallet Tracker expenses and
  savings contributions are independent. Demo calculations use integer centavos.
- Search names and titles with Ctrl/Command + K. Sample passwords are excluded.
- The homepage previews and demo share fictional data from `src/data/demoData.ts`.
  The gallery uses nine separate Android screenshots.

## Android downloads

The homepage and Download page default to the newest Stable release containing
an APK. Beta and other prerelease builds are separate choices. The download URL,
release notes, QR destination and available SHA-256 digest follow the selected build.
The changelog always lists releases in publication order.

## APK download counter

`src/lib/githubDownloads.ts` → `src/hooks/useApkDownloads.ts` → `src/components/common/DownloadCounter.tsx`

- Reads the public GitHub Releases REST API (no token, no backend):
  `https://api.github.com/repos/Shimizu019/cova-vault/releases?per_page=100`
- Sums `download_count` for every asset whose name ends in `.apk`
  (case-insensitive), across stable and beta releases, following pagination.
  Draft releases and non-APK assets (ZIPs, source archives) are excluded.
- Caches a successful result for ~15 minutes and reuses the last known total
  (marked *last known total*) if a refresh fails.
- Loading and unavailable states are handled gracefully; download buttons keep
  working regardless of the counter's state. No analytics or visitor tracking.
- Displayed on the homepage download section and the Download page.

## Structure

```text
src/
├── assets/images/    # CovaLogo.png (wordmark), lockLogo.png (lock icon)
├── components/
│   ├── buttons/      # Button, DownloadButton
│   ├── cards/        # DocumentationCard, FeatureCard, PlatformCard, ReleaseCard
│   ├── common/       # Badge, BrandMark, Container, CovaLogo, DownloadCounter,
│   │                 # GitHubIcon, ModuleTile, PhoneMockup, VaultSample, AndroidDownload, SectionHeading, SEO
│   ├── demo/         # DemoBanner, DemoScreens, DemoSavings, DemoTransactions
│   ├── layout/       # Footer, Navbar, ThemeButton
│   └── sections/     # Download, Hero, LatestRelease, Modules, Money, Privacy
├── config/site/      # canonical repo URLs + GitHub-sourced release data
├── data/             # demoData, documentation, features, moduleMeta, platforms, topicIcons
├── hooks/            # useApkDownloads, useScrollReveal, useTheme
├── lib/              # demoMoney, demoSearch, githubDownloads (Releases API + cache)
├── layouts/          # MainLayout
├── pages/            # Home, Features, Security, Download, Changelog, Documentation,
│                     # Demo, About, NotFound
├── router.tsx
└── styles/globals/   # Tailwind + design tokens + a11y/reduced-motion

public/               # favicon.png, favicon.svg, assets/images/screenshots/
```

## Theming

The navbar cycles through dark (default), light and system modes. The site saves
the selection under `cova-theme` when local storage is available. In system mode,
the site responds to changes in the device preference. The demo and homepage
previews share the website’s design tokens. Android screenshots retain their
original appearance.

## Accessibility

- `prefers-reduced-motion` disables scroll-reveal and floating animations
- Visible keyboard focus and labeled interactive controls
- The mobile menu closes on `Escape`. The demo drawer and screenshot gallery use modal dialogs.
- Decorative imagery uses `alt=""`; branding images have meaningful alt text
- Semantic headings and landmarks on every page

## Platform availability

| Platform | Status | Format | Source |
| --- | --- | --- | --- |
| Android | AVAILABLE | APK | `Shimizu019/cova-vault` GitHub Releases |
| Windows | COMING SOON | EXE | not available yet (no fake download) |

## Content rules

- Feature/security/release copy comes from verified Android project information only.
- No exaggerated security claims, no invented versions/dates/APK URLs.
- Windows is never shown as available until a real Windows build exists.
- The download counter is labeled as a total reported by GitHub — never as a
  unique-user, active-user, or successful-install figure.
- Run `npm run releases` to refresh `src/config/site/releases.json`. Production builds
  run the sync automatically and warn before falling back to the local snapshot if GitHub is unreachable.
  Rebuild and redeploy to publish updated release information. The QR code links to the selected GitHub release.
  APK checksums come from GitHub asset metadata.
