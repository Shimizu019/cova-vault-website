/** Fictional sample data for the interactive `/demo` sandbox only.
 * Every record here is hardcoded placeholder content (example domains,
 * obviously invented passwords containing "Demo"/"Sample"). This module must
 * never contain real credentials, and the demo page keeps all interaction
 * state in memory — nothing here is written to persistent storage or sent
 * anywhere.
 *
 * This data mirrors the actual app's structure so the demo feels like the
 * real Cova Vault application without persisting anything.
 */

/** --- Credentials --- */
export interface DemoCredential {
  id: string;
  name: string;
  username: string;
  password: string;
  website: string;
  tags: string[];
  favorite: boolean;
  folderId?: string;
}

/** --- Notes --- */
export interface DemoNote {
  favorite?: boolean;
  id: string;
  title: string;
  body: string;
  updated: string;
  folderId?: string;
}

/** --- Tasks --- */
export type DemoTaskStatus = 'todo' | 'in_progress' | 'done';
export interface DemoTask {
  id: string;
  title: string;
  status: DemoTaskStatus;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  folderId?: string;
}

/** --- Wallets --- */
export type DemoWalletType = 'cash' | 'digital' | 'bank' | 'other';
export interface DemoWallet {
  id: string;
  name: string;
  type: DemoWalletType;
  startingCentavos: number;
}
export interface DemoWalletRecord {
  id: string;
  description: string;
  category: string;
  walletId: string;
  centavos: number;
  type: 'income' | 'expense';
  date: string;
}
export interface DemoBudget {
  category: string;
  limit: number;
}

/** --- Savings --- */
export interface DemoSavingGoal {
  id: string;
  name: string;
  savedCentavos: number;
  targetCentavos: number;
}

/** --- Folders --- */
export type DemoFolderTab = 'credentials' | 'notes' | 'tasks';
export interface DemoFolder {
  id: string;
  name: string;
}

/** --- Activity --- */
export type DemoActivityType =
  | 'credentials' | 'notes' | 'tasks' | 'wallet' | 'savings';
export interface DemoActivity {
  id: string;
  text: string;
  timestamp: string;
  type: DemoActivityType;
}

/** --- Demo State (in-memory only) --- */
export interface DemoState {
  credentials: DemoCredential[];
  notes: DemoNote[];
  tasks: DemoTask[];
  wallets: DemoWallet[];
  walletRecords: DemoWalletRecord[];
  trackedExpenses: DemoWalletRecord[];
  goals: DemoSavingGoal[];
  folders: DemoFolder[];
  activity: DemoActivity[];
  revealedPasswords: string[];
  passwordVisibility: Record<string, boolean>;
}

export function localDateKey(date: Date) {
  const twoDigits = (n: number) => String(n).padStart(2, '0');
  return [date.getFullYear(), twoDigits(date.getMonth() + 1), twoDigits(date.getDate())].join('-');
}

export function createInitialDemoState(today = new Date()): DemoState {
  const day = (offset: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
  const dateLabel = (offset: number) => day(offset).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
  return {
    credentials: [
      {
        id: 'demo-cred-1',
        name: 'Personal mail',
        folderId: 'folder-2',
        username: 'demo.user@example.com',
        password: 'DemoPass!2024#Sample',
        website: 'https://mail.example.com',
        tags: ['email'],
        favorite: true,
      },
      {
        id: 'demo-cred-2',
        name: 'Travel bookings',
        folderId: 'folder-2',
        username: 'demo.traveler@example.com',
        password: 'Shop$Demo42Sample',
        website: 'https://travel.example.com',
        tags: ['travel'],
        favorite: false,
      },
      {
        id: 'demo-cred-3',
        name: 'Team workspace',
        username: 'guest@studio.example',
        password: 'Demo-Workspace-Only!',
        website: 'https://studio.example.com',
        tags: ['work'],
        favorite: true,
        folderId: 'folder-1',
      },
    ],
    notes: [
      {
        id: 'demo-note-1',
        title: 'Weekend trip ideas',
        body: 'Pack light, charge the power bank, and download offline maps before leaving.',
        updated: dateLabel(0),
        folderId: 'folder-2',
      },
      {
        id: 'demo-note-2',
        title: 'Design review',
        body: 'Check the new icons with the team and collect feedback on the mobile layout.',
        updated: dateLabel(-1),
        folderId: 'folder-1',
      },
    ],
    tasks: [
      { id: 'demo-task-1', title: 'Book ferry tickets', status: 'in_progress', priority: 'high', dueDate: localDateKey(day(0)), folderId: 'folder-2' },
      { id: 'demo-task-2', title: 'Plan the monthly budget', status: 'done', priority: 'medium', dueDate: localDateKey(day(-1)), folderId: 'folder-2' },
      { id: 'demo-task-3', title: 'Share design notes', status: 'todo', priority: 'medium', dueDate: localDateKey(day(2)), folderId: 'folder-1' },
    ],
    wallets: [
      { id: 'cash', name: 'Daily cash', type: 'cash', startingCentavos: 150_000 },
      { id: 'digital', name: 'Travel wallet', type: 'digital', startingCentavos: 105_000 },
    ],
    walletRecords: [
      { id: 'demo-rec-3', walletId: 'cash', description: 'Jeepney fares', category: 'Transport', centavos: 8_500, type: 'expense', date: dateLabel(0) },
      { id: 'demo-rec-2', walletId: 'cash', description: 'Groceries', category: 'Food', centavos: 25_000, type: 'expense', date: dateLabel(-1) },
      { id: 'demo-rec-1', walletId: 'digital', description: 'Design work', category: 'Freelance', centavos: 133_500, type: 'income', date: dateLabel(-2) },
    ],
    trackedExpenses: [
      { id: 'track-1', walletId: 'cash', description: 'Lunch', category: 'Food', centavos: 18_500, type: 'expense', date: dateLabel(0) },
      { id: 'track-2', walletId: 'digital', description: 'Bus tickets', category: 'Transport', centavos: 32_000, type: 'expense', date: dateLabel(-1) },
    ],
    goals: [
      { id: 'demo-goal-1', name: 'Emergency fund', savedCentavos: 310_000, targetCentavos: 500_000 },
      { id: 'demo-goal-2', name: 'Weekend trip', savedCentavos: 120_000, targetCentavos: 300_000 },
    ],
    folders: [
      { id: 'folder-1', name: 'Work' },
      { id: 'folder-2', name: 'Personal' },
    ],
    activity: [
      { id: 'demo-act-1', text: 'Marked "Plan the monthly budget" complete', timestamp: dateLabel(-1), type: 'tasks' },
      { id: 'demo-act-2', text: 'Added note "Weekend trip ideas"', timestamp: dateLabel(0), type: 'notes' },
    ],
    revealedPasswords: [],
    passwordVisibility: {},
  };
}