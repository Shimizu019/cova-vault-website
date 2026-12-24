import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import DocumentationCard from '../components/cards/DocumentationCard';
import { documentationTopics } from '../data/documentation';

function Documentation() {
  const { hash } = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [query, setQuery] = useState('');
  const results = documentationTopics.filter((topic) =>
    [topic.title, topic.summary, ...topic.body].some((text) =>
      text.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
  const active = documentationTopics.find((topic) => topic.id === hash.slice(1)) ?? documentationTopics[0];

  function closePicker() {
    setNavOpen(false);
    setQuery('');
  }

  return (
    <>
      <SEO
        title="Documentation"
        description="Cova Vault documentation: getting started, installation, first setup, features, backup, security, and FAQ."
      />

      <section className="border-b border-cova-border py-10">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Documentation"
            title="Guides for Cova Vault"
            subtitle="Find installation, setup and backup instructions."
          />
        </Container>
      </section>

      <section className="py-8">
        <Container>
          <label className="mb-6 block max-w-xl font-medium">
            Search guides
            <input
              className="input mt-2 w-full"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {query.trim() && (
            <div className="mb-8 divide-y divide-cova-border">
              <p role="status" className="py-2 text-cova-muted">
                {results.length
                  ? results.length + ' matching guides'
                  : 'No guides found. Try a different keyword.'}
              </p>
              {results.map((topic) => (
                <Link
                  to={'#' + topic.id}
                  className="block py-3 text-cova-accent hover:underline"
                  key={topic.id}
                  onClick={closePicker}
                >
                  {topic.title}
                </Link>
              ))}
            </div>
          )}
          {/* Mobile: collapsible navigation */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setNavOpen((value) => !value)}
              aria-expanded={navOpen}
              aria-controls="docs-nav-mobile"
              className="flex min-h-[44px] w-full items-center justify-between rounded-card border border-cova-border bg-cova-surface px-4 text-sm font-semibold text-cova-text shadow-card"
            >
              <span>{active.title}</span>
              <span aria-hidden="true" className="text-cova-faint">
                {navOpen ? '−' : '+'}
              </span>
            </button>
            {navOpen ? (
              <ul
                id="docs-nav-mobile"
                className="mt-2 divide-y divide-cova-border overflow-hidden rounded-card border border-cova-border bg-cova-surface shadow-card"
              >
                {documentationTopics.map((topic) => (
                  <li key={topic.id}>
                    <Link
                      to={'#' + topic.id}
                      onClick={closePicker}
                      aria-current={active.id === topic.id ? 'true' : undefined}
                      className={`flex min-h-[44px] w-full items-center px-4 text-left text-sm font-medium ${
                        active.id === topic.id ? 'text-cova-accent' : 'text-cova-muted'
                      }`}
                    >
                      {topic.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="mt-6 grid gap-8 lg:mt-0 lg:grid-cols-[250px_1fr] lg:items-start lg:gap-10">
            {/* Desktop sidebar */}
            <nav
              aria-label="Documentation topics"
              className="scroll-thin hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto"
            >
              <h2 className="text-xs font-semibold uppercase tracking-wider text-cova-faint">Topics</h2>
              <ul className="mt-4 space-y-0.5 border-l border-cova-border">
                {documentationTopics.map((topic) => (
                  <li key={topic.id}>
                    <Link
                      to={'#' + topic.id}
                      onClick={closePicker}
                      aria-current={active.id === topic.id ? 'true' : undefined}
                      className={`-ml-px flex min-h-[40px] w-full items-center border-l-2 px-3 text-left text-sm font-medium transition ${
                        active.id === topic.id
                          ? 'border-cova-primary text-cova-accent'
                          : 'border-transparent text-cova-muted hover:border-cova-border hover:text-cova-text'
                      }`}
                    >
                      {topic.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="min-w-0 rounded-panel border border-cova-border bg-cova-surface p-6 shadow-card sm:p-9">
              <h2 id={active.id} className="scroll-mt-24 text-2xl font-bold tracking-tight text-cova-text">
                {active.title}
              </h2>
              <p className="mt-3 text-base text-cova-muted">{active.summary}</p>
              <div className="mt-6 max-w-prose space-y-4">
                {active.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-cova-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-16">
            <SectionHeading align="left" eyebrow="All guides" title="Browse every topic" />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documentationTopics.map((topic) => (
                <DocumentationCard key={topic.id} topic={topic} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Documentation;
