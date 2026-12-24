import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ModuleTile from '../common/ModuleTile';
import PhoneMockup from '../common/PhoneMockup';
import VaultSample from '../common/VaultSample';
import { features } from '../../data/features';
import { moduleGroups, moduleMeta } from '../../data/moduleMeta';
import type { DemoState } from '../../data/demoData';
import Button from '../buttons/Button';

const groups = moduleGroups.map((group) => ({
  label: group.label,
  items: features.filter((feature) => group.keys.includes(feature.key)),
}));

export default function ModulesSection({ data }: { data: DemoState }) {
  const [active, select] = useState(features[0]);
  const meta = moduleMeta[active.key];
  return (
    <section className="py-12 lg:py-16" aria-label="Explore Cova Vault">
      <Container>
        <SectionHeading
          title="Everything in one vault"
          eyebrow="Explore Cova Vault"
          subtitle="Choose a feature to see sample records and try it in the demo."
        />
        <div className="mt-9 grid items-start gap-5 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <label className="text-sm font-semibold lg:hidden">
            Feature
            <select
              className="input mt-2 min-h-12 w-full"
              value={active.key}
              aria-controls="feature-preview"
              onChange={(event) => {
                const next = features.find((feature) => feature.key === event.target.value);
                if (next) select(next);
              }}
            >
              {groups.map((group) => (
                <optgroup label={group.label} key={group.label}>
                  {group.items.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <div className="hidden space-y-4 lg:block">
            {groups.map((group) => (
              <div role="group" aria-label={group.label} key={group.label}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-cova-faint">
                  {group.label}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {group.items.map((item) => (
                    <ModuleTile
                      key={item.key}
                      feature={item}
                      selected={item === active}
                      onSelect={() => select(item)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div
            id="feature-preview"
            className="flex min-w-0 flex-col self-stretch rounded-panel border border-cova-border bg-cova-surface p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 aria-live="polite" className="text-xl font-bold">
                {active.name}
              </h3>
              <span className="shrink-0 text-xs font-medium text-cova-faint">Sample data</span>
            </div>
            <p className="mt-2 text-sm text-cova-muted">{meta.line}</p>
            <div
              key={active.key}
              className="preview-in my-5 min-h-[15rem] flex-1 rounded-btn bg-cova-bg p-4 text-sm sm:p-5"
            >
              <VaultSample screen={active.key} data={data} />
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button to={'/demo?module=' + active.key}>
                <Play className="h-4 w-4" aria-hidden="true" />
                Try in demo<span className="sr-only"> — {active.name}</span>
              </Button>
              <Link
                to={'/documentation#' + active.docsId}
                className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-cova-accent hover:underline"
              >
                Read guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to={'/demo?module=' + active.key + '&view=phone'} variant="secondary">
            Android preview<span className="sr-only"> — {active.name}</span>
          </Button>
          <PhoneMockup initial={active.key} />
          <Button to="/features" variant="ghost">
            See all features <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
