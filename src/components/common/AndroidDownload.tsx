import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { downloadOptions, releaseChannelLabel, ANDROID_RELEASES_URL } from '../../config/site/site';
import Button from '../buttons/Button';
import DownloadCounter from './DownloadCounter';
import type { WebsiteRelease } from '../../types';

import PlatformCard from '../cards/PlatformCard';
import { Download, Monitor } from 'lucide-react';
interface Props {
  selected?: WebsiteRelease;
  onSelect: (release: WebsiteRelease) => void;
}

function AndroidDownload({ selected, onSelect }: Props) {
  const [feedback, setFeedback] = useState('');
  const url = selected?.apkUrl;
  if (!selected || !url)
    return (
      <p className="mt-6 text-center">
        No APK listed.{' '}
        <a href={ANDROID_RELEASES_URL} className="underline">
          Check GitHub Releases
        </a>
      </p>
    );

  async function copyLink(link: string) {
    try {
      await navigator.clipboard.writeText(link);
      setFeedback('APK link copied.');
    } catch {
      setFeedback('Copy the link from the Download APK button.');
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-5xl">
      <div className="grid items-start gap-6 md:grid-cols-2">
        <PlatformCard android>
          <div className="my-4 flex flex-wrap gap-2" aria-label="Release channel" role="group">
            {downloadOptions.map((item) => (
              <button
                key={item.tag}
                aria-pressed={item === selected}
                className="btn btn-secondary aria-pressed:border-cova-primary aria-pressed:bg-cova-primary/15 aria-pressed:text-cova-accent"
                onClick={() => {
                  onSelect(item);
                  setFeedback('');
                }}
              >
                {releaseChannelLabel(item)} · {item.tag}
              </button>
            ))}
          </div>
          <p className="text-sm text-cova-muted">
            {selected.apkSize} · Android 7.0+ · {new Date(selected.publishedAt).toLocaleDateString()}
          </p>
          <p
            role="status"
            className={`mt-2 text-sm ${selected.stable ? 'text-cova-muted' : 'text-cova-warning'}`}
          >
            {selected.stable
              ? 'Stable is recommended for new installations.'
              : 'Preview build for testing. Features may change.'}
          </p>
          <div className="my-4 flex flex-wrap items-center gap-3">
            <Button className="w-full" href={url}>
              <Download size={17} aria-hidden />
              Download {releaseChannelLabel(selected)} APK
            </Button>
            <button className="btn btn-secondary" onClick={() => copyLink(url)}>
              Copy link
            </button>
            <a className="py-3 text-sm text-cova-accent hover:underline" href={selected.githubReleaseUrl}>
              Release notes
            </a>
          </div>
          <p role="status" className="text-sm">
            {feedback}
          </p>
          {selected.checksum && (
            <details key={selected.tag} className="text-sm text-cova-muted">
              <summary className="cursor-pointer py-3 font-semibold">Verify download (SHA-256)</summary>
              Compare the SHA-256 of {selected.apkName} with the digest published by GitHub.
              <code className="mt-2 block break-all select-all">{selected.checksum}</code>
            </details>
          )}
          <details>
            <summary className="cursor-pointer py-3 text-sm font-semibold text-cova-muted">
              Show release QR code
            </summary>
            <figure className="text-center">
              <QRCodeSVG
                className="mx-auto"
                value={selected.githubReleaseUrl}
                size={168}
                marginSize={4}
                title={'GitHub release ' + selected.tag}
              />
              <figcaption className="mt-3 text-sm text-cova-muted">
                Scan to open {selected.tag} on your phone
              </figcaption>
            </figure>
          </details>
        </PlatformCard>
        <PlatformCard>
          <p className="text-sm leading-relaxed text-cova-muted">
            The Windows installer is still in development. Explore the desktop layout with sample records in
            your browser.
          </p>
          <div className="my-5 flex items-center gap-4 rounded-btn bg-cova-elevated p-4 text-sm">
            <Monitor size={28} className="shrink-0 text-cova-accent" aria-hidden />
            The demo resets when you refresh. Use fictional data only.
          </div>
          <Button to="/demo" variant="secondary" className="w-full">
            Try browser demo →
          </Button>
        </PlatformCard>
      </div>
      <div className="mt-5 flex justify-center">
        <DownloadCounter />
      </div>
    </div>
  );
}

export default AndroidDownload;
