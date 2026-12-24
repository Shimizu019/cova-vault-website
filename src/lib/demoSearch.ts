import type { DemoState } from '../data/demoData';

export function searchDemo(state: DemoState, query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  const groups = [
    ['credentials', 'Credentials', state.credentials.map((item) => item.name)],
    ['notes', 'Notes', state.notes.map((item) => item.title)],
    ['tasks', 'Tasks', state.tasks.map((item) => item.title)],
    ['wallet', 'My Wallet', state.wallets.map((item) => item.name)],
    ['peralog', 'PeraLog', state.walletRecords.map((item) => item.description)],
    ['wallet-tracker', 'Wallet Tracker', state.trackedExpenses.map((item) => item.description)],
    ['savings', 'Savings', state.goals.map((item) => item.name)],
    ['folders', 'Folders', state.folders.map((item) => item.name)],
    ['activity-log', 'Activity log', state.activity.map((item) => item.text)],
  ] as const;
  return groups.flatMap(([id, label, names]) => {
    const matches = names.filter((name) => name.toLowerCase().includes(term));
    return matches.length ? [{ id, label, matches }] : [];
  });
}
