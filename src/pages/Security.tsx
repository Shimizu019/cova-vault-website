import { faqs } from '../data/faqs';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/buttons/Button';
import { ChevronRight } from 'lucide-react';
import siteConfig from '../config/site/site';

import DownloadSection from '../components/sections/DownloadSection';
import { UserRound, HardDrive, CloudOff, KeyRound, Archive, FolderLock } from 'lucide-react';

const topics = [
  {
    icon: UserRound,
    title: 'No website account',
    body: 'Open the Android app without registering online. Your local profile stays on your device.',
  },
  {
    icon: HardDrive,
    title: 'Encrypted storage',
    body: 'The Android app stores vault records locally using AES-256-GCM and derives keys with PBKDF2-SHA256.',
  },
  {
    icon: CloudOff,
    title: 'Offline access',
    body: 'Read and update your vault offline. Changes stay on this device without automatic cloud sync.',
  },
  {
    icon: KeyRound,
    title: 'Master password',
    body: 'Replace the temporary password in Settings before adding private records. Resetting the vault erases local records.',
  },
  {
    icon: Archive,
    title: 'Backups and recovery',
    body: 'Save an encrypted file in Settings → Backup & Export. Keep a safe copy and test it before removing your original vault.',
  },
  {
    icon: FolderLock,
    title: 'Data ownership',
    body: 'You choose where to keep your files. The website cannot open your vault or recover a lost master password.',
  },
];
const details = [
  {
    title: 'Android permissions',
    body: 'The Android source manifest for Stable v0.1.1 declares internet access. Beta v0.2.1 also declares notification access. Check the permissions on your device for the build you install.',
  },
  {
    title: 'What the website can see',
    body: 'This site cannot open your Android vault. The demo uses fictional records held in browser memory. Never enter real credentials. The download counter requests public release totals from GitHub.',
  },
];

function Security() {
  return (
    <>
      <SEO
        title="Security"
        description="Learn about local storage, first unlock, backups and the limits of account recovery in Cova Vault for Android."
      />

      <section className="border-b border-cova-border py-12">
        <Container>
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="Security & privacy"
            title="How Cova Vault handles your data"
            subtitle="Your Android vault lives on your device. You manage the password and the backup files you keep."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(({ icon: Icon, title, body }) => (
              <article key={title} className="surface-card p-6">
                <span className="panel-icon">
                  <Icon size={22} aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-cova-muted">{body}</p>
              </article>
            ))}
          </div>
          <details className="mt-6 text-sm">
            <summary className="cursor-pointer py-3 font-semibold text-cova-accent">
              Android permissions and website privacy
            </summary>
            {details.map((item) => (
              <p key={item.title} className="mt-3 max-w-3xl text-cova-muted">
                {item.body}
              </p>
            ))}
            <p className="mt-5 text-sm text-cova-muted">
              Review the Android source for{' '}
              <a className="text-cova-accent underline" href={siteConfig.androidRepoUrl + '/tree/v0.1.1'}>
                Stable v0.1.1
              </a>{' '}
              or{' '}
              <a
                className="text-cova-accent underline"
                href={siteConfig.androidRepoUrl + '/tree/v0.2.1-beta'}
              >
                Beta v0.2.1
              </a>
              .
            </p>
          </details>
        </Container>
      </section>

      <DownloadSection />
      <section className="py-12">
        <Container className="max-w-3xl">
          <SectionHeading align="left" eyebrow="FAQ" title="Common questions" />
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                id={faq.id}
                className="group rounded-card border border-cova-border bg-cova-surface px-5 py-4 shadow-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-cova-text">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-cova-faint transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cova-muted">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/documentation#security" variant="secondary">
              Security in documentation
            </Button>
            <Button href={siteConfig.androidRepoUrl} variant="ghost">
              Review the Android repository
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Security;
