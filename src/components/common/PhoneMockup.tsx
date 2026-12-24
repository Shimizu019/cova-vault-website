import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';

const screens = {
  savings: ['Savings', 'Set a savings goal or choose a preset such as an emergency fund.'],
  credentials: ['Credentials', 'Search saved logins, filter by tag or create a credential.'],
  notes: ['Notes', 'Search notes, view favorites or create a note.'],
  calendar: ['Calendar', 'View task due dates on a monthly calendar.'],
  schedule: ['Schedule', 'Review tasks for the selected week.'],
  folders: ['Folders', 'Create a folder for credentials, notes and tasks.'],
  favorites: ['Favorites', 'Search starred credentials and notes.'],
  wallet: ['Wallet', 'Add a wallet to start managing your money.'],
  'wallet-tracker': ['Wallet Tracker', 'Review spending by category and wallet without changing balances.'],
};

export const androidScreenshotKeys = Object.keys(screens) as (keyof typeof screens)[];

export default function PhoneMockup({ initial }: { initial: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [browse, setBrowse] = useState(false);
  const id = androidScreenshotKeys[index];
  const [label, description] = screens[id];
  const src = '/assets/images/screenshots/' + id + '.jpg';
  const move = (offset: number) =>
    setIndex((current) => (current + offset + androidScreenshotKeys.length) % androidScreenshotKeys.length);

  return (
    <>
      <button
        className="btn btn-secondary"
        onClick={() => {
          const match = androidScreenshotKeys.findIndex((image) => image === initial);
          setBrowse(match < 0);
          setIndex(Math.max(0, match));
          dialog.current?.showModal();
        }}
      >
        <Images aria-hidden="true" className="h-4 w-4" />
        Android screenshots
      </button>
      <dialog
        ref={dialog}
        aria-label="Android screenshots"
        className="m-auto w-[min(95vw,25rem)] rounded-panel border border-cova-border bg-cova-surface p-3 text-cova-text shadow-dialog backdrop:bg-black/75"
        onKeyDown={(event) => {
          if (browse) return;
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        <div className="mb-2 flex items-center justify-between pl-2">
          <h3 className="font-semibold">Cova Vault on Android</h3>
          <button
            aria-label="Close screenshots"
            className="icon-btn min-h-11 min-w-11"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {browse ? (
          <div className="p-2">
            <p className="mb-3 text-sm text-cova-muted">
              Choose an original Android screenshot or open the selected feature in the interactive preview.
            </p>
            <a className="btn-primary mb-3 w-full" href={'/demo?module=' + initial + '&view=phone'}>
              Open Android preview
            </a>
            <div className="grid grid-cols-2 gap-2">
              {androidScreenshotKeys.map((key, i) => (
                <button
                  key={key}
                  className="btn-secondary"
                  onClick={() => {
                    setIndex(i);
                    setBrowse(false);
                  }}
                >
                  {screens[key][0]}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <figure>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={'Open full-size Android screenshot of ' + label + ' in a new tab'}
              className="mx-auto block w-fit"
            >
              <img
                key={src}
                src={src}
                alt={description}
                width={1264}
                height={2736}
                loading="lazy"
                className="preview-in block h-auto max-h-[68dvh] w-auto max-w-full rounded-card"
              />
            </a>
            <figcaption className="mt-3 flex items-center justify-between">
              <button
                className="icon-btn min-h-11 min-w-11"
                aria-label="Previous screenshot"
                onClick={() => move(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <span className="text-center text-sm font-medium" aria-live="polite" aria-atomic="true">
                {label} · {index + 1} of {androidScreenshotKeys.length}
              </span>
              <button
                className="icon-btn min-h-11 min-w-11"
                aria-label="Next screenshot"
                onClick={() => move(1)}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
