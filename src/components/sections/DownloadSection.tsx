import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import AndroidDownload from '../common/AndroidDownload';
import { recommendedRelease } from '../../config/site/site';

const guides = [
  ['installation', 'Install the Android APK'],
  ['first-setup', 'Set your master password'],
  ['backup', 'Make your first backup'],
];

export default function DownloadSection() {
  const [selected, select] = useState(recommendedRelease);
  return (
    <section id="download" className="border-b border-cova-border py-12">
      <Container>
        <SectionHeading
          eyebrow="Official GitHub releases"
          title="Get Cova Vault"
          subtitle="Choose Stable for everyday use or Beta to test upcoming changes."
        />
        <AndroidDownload selected={selected} onSelect={select} />
        <div className="mx-auto mt-6 max-w-5xl border-t border-cova-border pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold">Getting started</h3>
            <Link to="/changelog" className="text-sm text-cova-accent hover:underline">
              View release history
            </Link>
          </div>
          <ol className="mt-2 flex flex-wrap gap-x-7">
            {guides.map(([id, title], index) => (
              <li key={id}>
                <Link
                  to={'/documentation#' + id}
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-cova-muted underline-offset-4 hover:underline"
                >
                  <span className="font-semibold text-cova-accent">{index + 1}.</span>
                  {title}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
