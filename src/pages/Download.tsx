import { useState } from 'react';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import AndroidDownload from '../components/common/AndroidDownload';
import Button from '../components/buttons/Button';
import {
  downloadOptions,
  recommendedRelease,
  releases,
  ANDROID_RELEASES_URL,
  releaseChannel,
  releaseChannelLabel,
} from '../config/site/site';

const archive = releases.filter((item) => !downloadOptions.includes(item)).slice(0, 7);

function Download() {
  const [selected, select] = useState(recommendedRelease);
  return (
    <>
      <SEO
        title="Download"
        description="Download Cova Vault for Android from official GitHub Releases. Windows is coming soon. No account required."
      />

      <section className="border-b border-cova-border py-12">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Download"
            title="Download Cova Vault"
            subtitle="Choose an Android release from GitHub. No account required."
          />
          <AndroidDownload selected={selected} onSelect={select} />

          <p className="mt-4 text-center text-sm text-cova-faint">
            Android releases are distributed from <span className="font-mono">Shimizu019/cova-vault</span>{' '}
            GitHub Releases.
          </p>
        </Container>
      </section>

      <section className="border-b border-cova-border bg-cova-surface py-12">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {selected && (
            <div aria-live="polite">
              <SectionHeading
                align="left"
                eyebrow={releaseChannelLabel(selected) + ' release notes'}
                title={selected.title}
              />
              <ul className="mt-6 space-y-2 text-sm text-cova-muted">
                {selected.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cova-faint" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={selected.githubReleaseUrl} variant="secondary" size="sm">
                  View release on GitHub
                </Button>
                <Button to="/changelog" variant="ghost" size="sm">
                  Full changelog →
                </Button>
              </div>
            </div>
          )}

          <div>
            <SectionHeading align="left" eyebrow="Installation" title="How to install on Android" />
            <ol className="mt-6 space-y-4 text-sm text-cova-muted">
              {[
                'Open the official GitHub Release for the version you want.',
                'Download the APK file attached to that release.',
                'Allow installs from this source on your Android device.',
                'Verify the file name and version match the release before installing.',
                'Launch the app and set your own master password in Settings before storing anything sensitive.',
              ].map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cova-border bg-cova-elevated text-xs font-semibold text-cova-muted">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-btn border border-cova-border bg-cova-elevated px-4 py-3 text-xs leading-relaxed text-cova-faint">
              Checksum or signature details are shown only when they are published with the release itself.
            </p>
          </div>
        </Container>
      </section>

      {archive.length > 0 && (
        <section className="py-12">
          <Container className="max-w-4xl">
            <SectionHeading
              align="left"
              eyebrow="Archive"
              title="Older releases"
              subtitle="Recent builds published on GitHub Releases."
            />
            <ul className="mt-8 divide-y divide-cova-border overflow-hidden rounded-card border border-cova-border bg-cova-surface shadow-card">
              {archive.map((release) => (
                <li key={release.tag} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-cova-text">{release.tag}</span>
                    <span
                      className={`rounded-badge border px-2 py-0.5 text-xs font-medium ${
                        releaseChannel(release) === 'stable'
                          ? 'border-cova-success/30 bg-cova-success/10 text-cova-success'
                          : 'border-cova-border bg-cova-elevated text-cova-muted'
                      }`}
                    >
                      {releaseChannelLabel(release)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm sm:gap-2">
                    {release.apkUrl ? (
                      <a
                        href={release.apkUrl}
                        className="inline-flex min-h-[44px] items-center px-2 text-cova-accent transition-colors hover:text-cova-text"
                      >
                        Download
                      </a>
                    ) : null}
                    <a
                      href={release.githubReleaseUrl}
                      className="inline-flex min-h-[44px] items-center px-2 text-cova-muted transition-colors hover:text-cova-text"
                    >
                      GitHub
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center">
              <a
                href={ANDROID_RELEASES_URL}
                className="text-sm font-semibold text-cova-accent hover:underline"
              >
                View all releases on GitHub
              </a>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

export default Download;
