import { KeyRound } from 'lucide-react';

export default function DemoBanner() {
  return (
    <div
      role="note"
      className="flex items-center justify-center gap-3 rounded-lg border border-cova-warning/40 bg-cova-warning/10 px-4 py-2.5 text-sm font-semibold text-cova-warning light:text-amber-900"
    >
      <KeyRound aria-hidden="true" className="h-4 w-4 shrink-0" />
      Interactive sandbox — refresh to reset. Never enter real passwords or personal information.
    </div>
  );
}
