import { useState } from 'react';
import { User } from 'lucide-react';

export const guestProfile = { name: 'Cova User', display: 'Guest', email: 'guest@cova.local', avatar: 0 };
type Profile = typeof guestProfile;
const colors = ['bg-cova-primary', 'bg-teal-700', 'bg-indigo-700', 'bg-rose-700'];
export function Avatar({ profile, large = false }: { profile: Profile; large?: boolean }) {
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join('')
    .toUpperCase();
  return (
    <span
      aria-hidden
      className={
        'grid shrink-0 place-items-center rounded-full font-semibold text-white ' +
        colors[profile.avatar] +
        (large ? ' h-16 w-16 text-xl' : ' h-9 w-9 text-xs')
      }
    >
      {initials}
    </span>
  );
}
export default function DemoProfile({ profile, onSave }: { profile: Profile; onSave: (p: Profile) => void }) {
  const [draft, edit] = useState(profile);
  const [saved, setSaved] = useState(false);
  const changed = Object.keys(profile).some(
    (key) => draft[key as keyof Profile] !== profile[key as keyof Profile],
  );
  return (
    <div className="mx-auto max-w-xl p-4 demo-sm:p-6">
      <h2 className="text-xl font-bold">Profile</h2>
      <p className="mt-1 text-sm text-cova-muted">
        Use fictional details. Changes last until you reset or refresh the demo.
      </p>
      <form
        autoComplete="off"
        className="surface-card mt-6"
        onChange={() => setSaved(false)}
        onSubmit={(e) => {
          e.preventDefault();
          onSave(draft);
          setSaved(true);
        }}
      >
        <h3 className="flex items-center gap-2 border-b border-cova-border p-4 font-semibold">
          <User size={18} aria-hidden />
          Account
        </h3>
        <div className="space-y-4 p-4 demo-sm:p-6">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar profile={draft} large />
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                edit({ ...draft, avatar: (draft.avatar + 1) % colors.length });
                setSaved(false);
              }}
            >
              Change avatar color
            </button>
          </div>
          {(['name', 'display', 'email'] as const).map((key) => (
            <label key={key} className="block text-sm text-cova-muted">
              {key === 'display' ? 'Display name' : key === 'name' ? 'Name' : 'Email'}
              <input
                required
                maxLength={80}
                type={key === 'email' ? 'email' : 'text'}
                pattern={key === 'email' ? undefined : '.*\\S.*'}
                className="input mt-2 w-full"
                value={draft[key]}
                onChange={(e) => edit({ ...draft, [key]: e.target.value })}
              />
            </label>
          ))}
          <div className="flex flex-wrap items-center justify-end gap-3">
            <span role="status" className="text-sm text-cova-success">
              {saved ? 'Profile updated' : ''}
            </span>
            <button className="btn-primary" disabled={!changed}>
              {changed ? 'Save changes' : 'No changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
