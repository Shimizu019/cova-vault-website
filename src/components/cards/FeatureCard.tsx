import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { Feature } from '../../types';
import { moduleMeta } from '../../data/moduleMeta';

export default function FeatureCard({ feature }: { feature: Feature }) {
  const { icon: Icon } = moduleMeta[feature.key];
  return (
    <article className="surface-card min-w-0 flex h-full flex-col p-5 sm:p-6">
      <h3 className="flex items-center gap-3 text-lg font-semibold">
        <Icon className="h-5 w-5 shrink-0 text-cova-accent" aria-hidden="true" />
        {feature.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-cova-muted">{feature.description}</p>
      <details className="group mt-3">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-medium text-cova-muted hover:text-cova-text">
          Details<span className="sr-only"> for {feature.name}</span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="mb-3 list-disc space-y-1 pl-4 text-sm text-cova-muted marker:text-cova-accent">
          {feature.capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
      <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-cova-border pt-1">
        <Link
          to={'/demo?module=' + feature.key}
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-cova-accent hover:underline"
        >
          Try in demo<span className="sr-only"> — {feature.name}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to={'/documentation#' + feature.docsId}
          className="inline-flex min-h-11 items-center text-sm font-medium text-cova-muted hover:text-cova-text hover:underline"
        >
          Read guide<span className="sr-only"> — {feature.name}</span>
        </Link>
      </div>
    </article>
  );
}
