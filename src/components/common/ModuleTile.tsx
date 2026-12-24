import type { Feature } from '../../types';
import { moduleMeta } from '../../data/moduleMeta';

interface Props {
  feature: Feature;
  selected: boolean;
  onSelect: () => void;
}

export default function ModuleTile({ feature, selected, onSelect }: Props) {
  const { icon: Icon, tint } = moduleMeta[feature.key];
  return (
    <button
      aria-pressed={selected}
      aria-controls="feature-preview"
      onClick={onSelect}
      className="flex min-h-12 items-center gap-3 rounded-btn border border-cova-border bg-cova-surface px-3 py-2.5 text-left text-sm font-medium transition-colors hover:border-cova-accent aria-pressed:border-cova-accent aria-pressed:bg-cova-primary/15 aria-pressed:font-semibold"
    >
      <Icon aria-hidden="true" className={`h-5 w-5 shrink-0 !bg-transparent !ring-0 ${tint}`} />
      {feature.name}
    </button>
  );
}
