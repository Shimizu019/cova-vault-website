import { useState } from 'react';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ReleaseCard from '../components/cards/ReleaseCard';
import { releases, releaseChannel, releaseChannelLabel, ANDROID_RELEASES_URL } from '../config/site/site';

import DocumentationCard from '../components/cards/DocumentationCard';
import Button from '../components/buttons/Button';
import { documentationTopics } from '../data/documentation';
const guides = documentationTopics.filter((t) =>
  ['getting-started', 'installation', 'first-setup', 'backup'].includes(t.id),
);
function Changelog() {
  const [query, setQuery] = useState('');
  const [channel, setChannel] = useState('');
  const matches = releases.filter(
    (item) =>
      (!channel || releaseChannel(item) === channel) &&
      item.tag.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <SEO
        title="Changelog"
        description="Release history for Cova Vault, sourced from official Shimizu019/cova-vault GitHub Releases."
      />

      <Container className="page-spacing grid gap-10 lg:grid-cols-2">
        <section className="min-w-0">
          <SectionHeading as="h1" align="left" eyebrow="Release history" title="Latest releases" />
          <div className="mt-7 mb-6 grid gap-4 sm:grid-cols-2">
            <label>
              Search versions
              <input
                className="input mt-2 w-full"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              Release channel
              <select
                className="input mt-2 w-full"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
              >
                <option value="">All releases</option>
                {[...new Set(releases.map(releaseChannel))].map((key) => (
                  <option key={key} value={key}>
                    {key === 'prerelease' ? 'Prerelease' : key === 'beta' ? 'Beta' : 'Stable'}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {!matches.length && (
            <p role="status">No matching versions. Try another channel or clear the search.</p>
          )}
          <ol className="divide-y divide-cova-border">
            {matches.map((item, index) => (
              <li key={item.tag} className="py-2">
                {index < 2 ? (
                  <ReleaseCard release={item} showDownload featured={item === releases[0]} />
                ) : (
                  <details>
                    <summary className="cursor-pointer py-4 font-semibold">
                      {item.tag} · {releaseChannelLabel(item)}
                      <time className="ml-3 text-sm font-normal text-cova-muted" dateTime={item.publishedAt}>
                        {new Date(item.publishedAt).toLocaleDateString()}
                      </time>
                    </summary>
                    <ReleaseCard release={item} showDownload />
                  </details>
                )}
              </li>
            ))}
          </ol>
        </section>
        <section className="min-w-0">
          <SectionHeading align="left" eyebrow="Documentation" title="Start with the guides" />
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {guides.map((topic) => (
              <DocumentationCard key={topic.id} topic={topic} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="secondary" to="/documentation">
              Browse documentation →
            </Button>
            <Button variant="secondary" href={ANDROID_RELEASES_URL}>
              All releases on GitHub ↗
            </Button>
          </div>
        </section>
      </Container>
    </>
  );
}

export default Changelog;
