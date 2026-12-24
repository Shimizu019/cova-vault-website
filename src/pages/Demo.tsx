import { Link, useSearchParams } from 'react-router-dom';
import type { FeatureKey } from '../types';
import { formatPeso } from '../lib/demoMoney';
import DemoSavings from '../components/demo/DemoSavings';
import DemoTransactions from '../components/demo/DemoTransactions';
import { searchDemo } from '../lib/demoSearch';
import { useMemo, useState, useCallback, useEffect, useRef, type ComponentType } from 'react';
import {
  LayoutDashboard,
  Key,
  Wallet,
  PiggyBank,
  StickyNote,
  ListChecks,
  Folder,
  Star,
  Calendar,
  Clock,
  KeyRound,
  Activity,
  Settings,
  Lock,
  Info,
  Monitor,
  Smartphone,
  Receipt,
  ChartNoAxesCombined,
  Menu,
  X,
  ChevronDown,
  Search,
  User,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';

import Button from '../components/buttons/Button';
import CovaLogo from '../components/common/CovaLogo';
import DemoBanner from '../components/demo/DemoBanner';
import {
  DemoDashboardPage,
  DemoCredentialsPage,
  DemoWalletPage,
  DemoToasts,
  DemoNotesPage,
  DemoTasksPage,
  DemoFoldersPage,
  DemoFavoritesPage,
  DemoCalendarPage,
  DemoSchedulePage,
  DemoGeneratorPage,
  DemoActivityPage,
  DemoSettingsPage,
  DemoLockPage,
  DemoAboutPage,
} from '../components/demo/DemoScreens';
import {
  createInitialDemoState,
  type DemoState,
  type DemoCredential,
  type DemoNote,
  type DemoTask,
  type DemoWallet,
  type DemoSavingGoal,
  type DemoFolder,
  type DemoActivity,
  type DemoWalletRecord,
} from '../data/demoData';

/** Every navigation destination available in the interactive demo. */
import DemoProfile, { Avatar, guestProfile } from '../components/demo/DemoProfile';

type DemoNavId = 'profile' | 'dashboard' | FeatureKey | 'schedule' | 'settings' | 'lock' | 'about';

interface DemoNavItem {
  id: DemoNavId;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

/** Grouping mirrors the real app's PrimarySidebar: Module / Workspace / Security. */
const NAV_GROUPS: ReadonlyArray<{ title: string; items: readonly DemoNavItem[] }> = [
  {
    title: 'Module',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'credentials', label: 'Credentials', icon: Key },
      { id: 'wallet', label: 'My Wallet', icon: Wallet },
      { id: 'peralog', label: 'PeraLog', icon: Receipt },
      { id: 'wallet-tracker', label: 'Wallet Tracker', icon: ChartNoAxesCombined },
      { id: 'savings', label: 'Savings', icon: PiggyBank },
    ],
  },
  {
    title: 'Workspace',
    items: [
      { id: 'notes', label: 'Notes', icon: StickyNote },
      { id: 'tasks', label: 'Tasks', icon: ListChecks },
      { id: 'folders', label: 'Folders', icon: Folder },
      { id: 'favorites', label: 'Favorites', icon: Star },
      { id: 'calendar', label: 'Calendar', icon: Calendar },
      { id: 'schedule', label: 'Schedule', icon: Clock },
      { id: 'password-generator', label: 'Password Generator', icon: KeyRound },
    ],
  },
  {
    title: 'Security',
    items: [
      { id: 'activity-log', label: 'Activity Log', icon: Activity },
      { id: 'profile', label: 'Profile', icon: User },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'lock', label: 'Lock', icon: Lock },
      { id: 'about', label: 'About', icon: Info },
    ],
  },
];

const tourSteps = [
  { id: 'credentials', hint: 'Explore a fictional login. Use the eye icon to reveal its sample password.' },
  { id: 'tasks', hint: 'Select a task’s checkbox to change its status. The dashboard updates too.' },
  { id: 'wallet', hint: 'Choose Add Wallet to try a starting balance with fictional money.' },
  { id: 'savings', hint: 'Choose Add funds on a goal or create a new one. Watch the progress bar change.' },
] as const;

function Demo() {
  const [state, setState] = useState<DemoState>(() => createInitialDemoState());
  const [params, setParams] = useSearchParams();
  const step = tourSteps.findIndex((_, index) => params.get('tour') === String(index + 1));
  const finished = params.get('tour') === 'complete';
  const requested = NAV_GROUPS.flatMap((group) => group.items).find(
    (item) => item.id !== 'lock' && item.id === params.get('module'),
  );
  const activeNav = step >= 0 ? tourSteps[step].id : (requested?.id ?? 'dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openFolder, setOpenFolder] = useState<DemoFolder | null>(null);
  const [locked, setLocked] = useState(false);
  const [session, setSession] = useState(0);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const searchBox = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const tourPanel = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const [narrow, setNarrow] = useState(params.get('view') === 'phone');
  const [profile, setProfile] = useState(guestProfile);
  const [generated, setGenerated] = useState('');
  const [fullscreenError, setFullscreenError] = useState('');
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (!locked && !mobileNavOpen && event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        searchBox.current?.focus();
      }
    };
    document.addEventListener('keydown', focusSearch);
    return () => document.removeEventListener('keydown', focusSearch);
  }, [locked, mobileNavOpen]);

  const results = searchDemo(state, searchQuery);
  useEffect(() => {
    const sync = () => setFull(Boolean(section.current && document.fullscreenElement === section.current));
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  async function toggleFullscreen() {
    setFullscreenError('');
    try {
      if (full) await document.exitFullscreen();
      else await section.current?.requestFullscreen();
    } catch {
      setFullscreenError('Fullscreen is unavailable in this browser.');
    }
  }

  function resetDemo() {
    if (!window.confirm('Reset demo and discard all sample changes?')) return;
    setSearchQuery('');
    setParams({}, { replace: true, preventScrollReset: true });
    setSession((previous) => previous + 1);
    setState(createInitialDemoState());
    setProfile(guestProfile);
    setGenerated('');
    setMobileNavOpen(false);
    setOpenFolder(null);
    setLocked(false);
    setUserDropdownOpen(false);
  }

  const addActivity = useCallback((text: string, type: DemoActivity['type'] = 'credentials') => {
    const now = new Date();
    const timestamp = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    setState((prev) => ({
      ...prev,
      activity: [...prev.activity, { id: `act-${Date.now()}`, text, timestamp, type }],
    }));
  }, []);

  const togglePassword = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      revealedPasswords: prev.revealedPasswords.includes(id)
        ? prev.revealedPasswords.filter((entry) => entry !== id)
        : [...prev.revealedPasswords, id],
    }));
  }, []);

  const toggleNote = (id: string) =>
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((note) => (note.id === id ? { ...note, favorite: !note.favorite } : note)),
    }));
  const toggleFavorite = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      credentials: prev.credentials.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)),
    }));
  }, []);

  const addCredential = useCallback(
    (cred: DemoCredential) => {
      setState((prev) => ({ ...prev, credentials: [...prev.credentials, cred] }));
      addActivity(`Added credential "${cred.name}"`, 'credentials');
    },
    [addActivity],
  );

  const addNote = useCallback(
    (note: DemoNote) => {
      setState((prev) => ({ ...prev, notes: [...prev.notes, note] }));
      addActivity(`Added note "${note.title}"`, 'notes');
    },
    [addActivity],
  );

  const deleteNote = useCallback((id: string) => {
    setState((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }));
  }, []);

  const addTask = useCallback(
    (task: DemoTask) => {
      setState((prev) => ({ ...prev, tasks: [...prev.tasks, task] }));
      addActivity(`Created task "${task.title}"`, 'tasks');
    },
    [addActivity],
  );

  const toggleTask = useCallback(
    (id: string) => {
      const task = state.tasks.find((item) => item.id === id);
      if (!task) return;
      const status = task.status === 'done' ? 'todo' : 'done';
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((item) => (item.id === id ? { ...item, status } : item)),
      }));
      if (status === 'done') addActivity(`Marked "${task.title}" complete`, 'tasks');
    },
    [addActivity, state.tasks],
  );

  const deleteTask = useCallback((id: string) => {
    setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }));
  }, []);

  const addWallet = useCallback(
    (wallet: DemoWallet) => {
      setState((prev) => ({ ...prev, wallets: [...prev.wallets, wallet] }));
      addActivity(`Added wallet "${wallet.name}"`, 'wallet');
    },
    [addActivity],
  );

  const addGoal = useCallback(
    (goal: DemoSavingGoal) => {
      setState((prev) => ({ ...prev, goals: [...prev.goals, goal] }));
      addActivity(`Created savings goal "${goal.name}"`, 'savings');
    },
    [addActivity],
  );

  function contribute(goal: DemoSavingGoal, centavos: number) {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((item) =>
        item.id === goal.id ? { ...item, savedCentavos: item.savedCentavos + centavos } : item,
      ),
    }));
    addActivity(`Added ${formatPeso(centavos)} to "${goal.name}"`, 'savings');
  }

  function addRecord(record: DemoWalletRecord) {
    const tracker = activeNav === 'wallet-tracker';
    const list = tracker ? 'trackedExpenses' : 'walletRecords';
    setState((prev) => ({ ...prev, [list]: [record, ...prev[list]] }));
    addActivity(`${tracker ? 'Tracked' : 'Recorded'} ${record.type} · ${record.description}`, 'wallet');
  }

  const deleteGoal = useCallback((id: string) => {
    setState((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== id) }));
  }, []);

  const createFolder = useCallback(
    (name: string) => {
      const folder: DemoFolder = { id: `folder-${Date.now()}`, name };
      setState((prev) => ({ ...prev, folders: [...prev.folders, folder] }));
      addActivity(`Created folder "${name}"`, 'credentials');
    },
    [addActivity],
  );

  const deleteFolder = useCallback((id: string) => {
    setState((prev) => ({ ...prev, folders: prev.folders.filter((f) => f.id !== id) }));
  }, []);

  const openTasks = useMemo(() => state.tasks.filter((t) => t.status !== 'done').length, [state.tasks]);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  function lockDemo() {
    setMobileNavOpen(false);
    setUserDropdownOpen(false);
    setSearchQuery('');
    setState((prev) => ({ ...prev, revealedPasswords: [] }));
    setFull(false);
    setLocked(true);
  }

  const handleNavClick = (id: DemoNavId) => {
    setSearchQuery('');
    setGenerated('');
    if (id === 'lock') {
      lockDemo();
      return;
    }
    setParams(id === 'dashboard' ? {} : { module: id }, { replace: true, preventScrollReset: true });
    setOpenFolder(null);
    setMobileNavOpen(false);
    setUserDropdownOpen(false);
  };

  function showStep(index: number) {
    setSearchQuery('');
    setOpenFolder(null);
    setUserDropdownOpen(false);
    setParams(
      { tour: index === tourSteps.length ? 'complete' : String(index + 1) },
      { replace: true, preventScrollReset: true },
    );
  }

  useEffect(() => {
    if (locked || (step < 0 && !finished)) return;
    const panel = tourPanel.current;
    panel?.scrollIntoView({ block: 'nearest' });
    const target =
      section.current?.querySelector<HTMLElement>(
        step >= 0 ? `[data-tour="${tourSteps[step].id}"]` : '[data-tour="complete"]',
      ) ??
      (activeNav === 'tasks'
        ? section.current?.querySelector<HTMLElement>('[data-tour="finished-task"]')
        : null);
    if (!target) {
      panel?.focus({ preventScroll: true });
      return;
    }
    target.classList.add('tour-target');
    target.setAttribute('aria-describedby', 'tour-hint');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
    return () => {
      target.classList.remove('tour-target');
      target.removeAttribute('aria-describedby');
    };
  }, [step, activeNav, finished, locked, narrow]);

  // A modal drawer keeps keyboard focus inside the menu even in the narrow desktop preview.
  useEffect(() => {
    const drawer = drawerRef.current;
    const trigger = menuButtonRef.current;
    if (!mobileNavOpen || !drawer || !trigger) return;
    drawer.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const observer = new ResizeObserver(() => {
      if (trigger.getClientRects().length === 0) setMobileNavOpen(false);
    });
    observer.observe(trigger);
    return () => {
      observer.disconnect();
      drawer.close();
      document.body.style.overflow = previous;
    };
  }, [mobileNavOpen]);

  // Close the profile menu when clicking or tapping outside of it.
  useEffect(() => {
    if (!userDropdownOpen) return undefined;
    const onPointerDown = (event: PointerEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node)) setUserDropdownOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setUserDropdownOpen(false);
      userMenuRef.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [userDropdownOpen]);

  const screenTitle = useMemo(() => {
    for (const group of NAV_GROUPS) {
      const match = group.items.find((item) => item.id === activeNav);
      if (match) return match.label;
    }
    return 'Dashboard';
  }, [activeNav]);

  const renderNavItem = (item: DemoNavItem) => {
    const isActive = activeNav === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleNavClick(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}
      >
        <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{item.label}</span>
      </button>
    );
  };

  const renderSidebarNav = () => (
    <div className="space-y-3">
      {NAV_GROUPS.map((group) => (
        <div key={group.title}>
          <h3 className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-cova-faint">
            {group.title}
          </h3>
          <nav className="space-y-0.5" aria-label={`${group.title} navigation`}>
            {group.items.map(renderNavItem)}
          </nav>
        </div>
      ))}
    </div>
  );

  /** Brand block shared by the desktop sidebar and the mobile drawer. */
  const renderBrand = (onClose?: () => void) => (
    <div className="flex min-h-[60px] items-center justify-between gap-3 border-b border-cova-border px-4">
      <div className="flex min-w-0 items-center gap-3">
        <CovaLogo className="h-6 w-auto" alt="Cova Vault" />
        <p className="rounded-md bg-cova-primary/15 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-cova-faint">
          Demo mode
        </p>
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="icon-btn -mr-1 shrink-0"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );

  const renderScreen = () => {
    switch (activeNav) {
      case 'dashboard':
        return (
          <DemoDashboardPage
            credentials={state.credentials}
            notes={state.notes}
            openTasks={openTasks}
            wallets={state.wallets}
            records={state.walletRecords}
            activity={state.activity}
          />
        );
      case 'credentials':
        return (
          <DemoCredentialsPage
            initialPassword={generated}
            onConsumed={setGenerated}
            credentials={state.credentials}
            revealed={state.revealedPasswords}
            onTogglePassword={togglePassword}
            onToggleFavorite={toggleFavorite}
            onAddCredential={addCredential}
          />
        );
      case 'wallet':
        return (
          <DemoWalletPage wallets={state.wallets} records={state.walletRecords} onAddWallet={addWallet} />
        );
      case 'wallet-tracker':
      case 'peralog':
        return (
          <DemoTransactions
            tracker={activeNav === 'wallet-tracker'}
            wallets={state.wallets}
            records={activeNav === 'wallet-tracker' ? state.trackedExpenses : state.walletRecords}
            onRecord={addRecord}
          />
        );
      case 'savings':
        return (
          <DemoSavings
            onContribute={contribute}
            goals={state.goals}
            onCreateGoal={addGoal}
            onDeleteGoal={deleteGoal}
          />
        );
      case 'notes':
        return (
          <DemoNotesPage
            toggleNote={toggleNote}
            notes={state.notes}
            onCreateNote={addNote}
            onDeleteNote={deleteNote}
          />
        );
      case 'tasks':
        return (
          <DemoTasksPage
            tasks={state.tasks}
            onCreateTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
          />
        );
      case 'folders':
        return (
          <DemoFoldersPage
            credentials={state.credentials}
            notes={state.notes}
            tasks={state.tasks}
            folders={state.folders}
            onCreateFolder={createFolder}
            onDeleteFolder={deleteFolder}
            onOpenFolder={setOpenFolder}
            openFolder={openFolder}
            onBack={() => setOpenFolder(null)}
          />
        );
      case 'favorites':
        return (
          <DemoFavoritesPage
            toggleNote={toggleNote}
            notes={state.notes}
            credentials={state.credentials}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'calendar':
        return <DemoCalendarPage tasks={state.tasks} />;
      case 'schedule':
        return <DemoSchedulePage tasks={state.tasks} />;
      case 'password-generator':
        return (
          <DemoGeneratorPage
            onUse={(password) => {
              handleNavClick('credentials');
              setGenerated(password);
            }}
          />
        );
      case 'activity-log':
        return <DemoActivityPage activity={state.activity} />;
      case 'profile':
        return <DemoProfile profile={profile} onSave={setProfile} />;
      case 'settings':
        return <DemoSettingsPage />;
      case 'lock':
        return <DemoLockPage onUnlock={() => setLocked(false)} />;
      case 'about':
        return <DemoAboutPage />;
      default:
        return null;
    }
  };

  if (locked) {
    return (
      <>
        <SEO title="Locked" description="Demo vault is locked" />
        <section className="border-b border-cova-border py-16 lg:py-20">
          <Container>
            <DemoBanner />
            <div className="mt-8">
              <DemoLockPage onUnlock={() => setLocked(false)} />
            </div>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Try Demo"
        description="Explore an interactive preview of Cova Vault with fictional sample data. All modules available. Nothing is saved."
      />

      <section ref={section} className="overflow-y-auto border-b border-cova-border bg-cova-bg py-8">
        <Container>
          <DemoBanner />
          <DemoToasts key={session} />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cova-muted">
                Interactive preview
              </p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Try the Cova Vault demo
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {step < 0 && !finished && (
                <button className="btn btn-secondary" onClick={() => showStep(0)}>
                  Start tour
                </button>
              )}
              <div className="hidden gap-1 lg:flex" role="group" aria-label="Demo layout">
                <button
                  className="btn btn-secondary aria-pressed:bg-cova-primary/15 aria-pressed:text-cova-accent"
                  aria-pressed={!narrow}
                  onClick={() => setNarrow(false)}
                >
                  <Monitor className="h-4 w-4" /> Desktop
                </button>
                <button
                  className="btn btn-secondary aria-pressed:bg-cova-primary/15 aria-pressed:text-cova-accent"
                  aria-pressed={narrow}
                  onClick={() => setNarrow(true)}
                >
                  <Smartphone className="h-4 w-4" /> Phone
                </button>
              </div>
              {typeof document !== 'undefined' && document.fullscreenEnabled && (
                <button className="btn btn-secondary" onClick={toggleFullscreen}>
                  {full ? 'Exit fullscreen' : 'Fullscreen'}
                </button>
              )}
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-btn border border-cova-border bg-cova-surface px-4 text-sm font-semibold text-cova-text transition hover:border-cova-primary/50 hover:text-cova-accent"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset demo
              </button>
              <button
                type="button"
                onClick={lockDemo}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-btn border border-cova-border bg-cova-surface px-4 text-sm font-semibold text-cova-text transition hover:border-cova-primary/50 hover:text-cova-accent"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                Lock
              </button>
            </div>
          </div>

          {fullscreenError && <p role="status">{fullscreenError}</p>}
          {(step >= 0 || finished) && (
            <div
              ref={tourPanel}
              tabIndex={-1}
              className="mt-4 flex scroll-mt-24 flex-wrap items-center gap-3 rounded-btn border border-cova-primary/40 bg-cova-primary/10 p-4"
            >
              <p id="tour-hint" className="min-w-0 flex-auto text-sm" aria-live="polite">
                {finished ? (
                  'Tour complete. Install the Android app to start your own vault. Demo records stay here.'
                ) : (
                  <>
                    <strong className="mr-2 text-cova-accent">
                      {step + 1} / {tourSteps.length}
                    </strong>
                    {tourSteps[step].hint}
                  </>
                )}
              </p>
              {step > 0 && (
                <button className="btn btn-secondary" onClick={() => showStep(step - 1)}>
                  Back
                </button>
              )}
              {finished ? (
                <Link className="btn btn-primary" data-tour="complete" to="/download">
                  Download for Android
                </Link>
              ) : (
                <button className="btn btn-primary" onClick={() => showStep(step + 1)}>
                  {step === tourSteps.length - 1 ? 'Finish tour' : 'Next'}
                </button>
              )}
              <button className="btn btn-ghost" onClick={() => handleNavClick(activeNav)}>
                {finished ? 'Keep exploring' : 'End tour'}
              </button>
            </div>
          )}
          {/* App-like shell */}
          <div
            className={`[container:shell_/_inline-size] mx-auto mt-5 overflow-hidden rounded-card border border-cova-border bg-cova-bg shadow-card ${narrow ? 'max-w-[390px] lg:rounded-[2rem] lg:ring-4 lg:ring-cova-border' : ''}`}
          >
            <div className="flex h-[78vh] supports-[height:100dvh]:h-[80dvh] min-h-80 max-h-[850px] lg:max-h-[720px]">
              {/* Desktop sidebar */}
              <aside
                className="scroll-thin hidden w-72 shrink-0 flex-col overflow-y-auto border-r border-cova-border bg-cova-surface demo-wide:flex"
                aria-label="Application navigation"
              >
                {renderBrand()}
                <div className="flex-1 px-3 py-4">{renderSidebarNav()}</div>
              </aside>

              <dialog
                id="demo-drawer"
                ref={drawerRef}
                className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-cova-text backdrop:bg-black/60"
                aria-label="Demo navigation"
                onCancel={() => setMobileNavOpen(false)}
                onClick={(event) => {
                  if (event.target === event.currentTarget) setMobileNavOpen(false);
                }}
              >
                <div className="flex h-full w-[min(18rem,90vw)] flex-col border-r border-cova-border bg-cova-surface">
                  {renderBrand(() => setMobileNavOpen(false))}
                  <div className="scroll-thin flex-1 overflow-y-auto px-3 py-4">{renderSidebarNav()}</div>
                </div>
              </dialog>

              {/* Main content area */}
              <div className="[container:screen_/_inline-size] flex-1 flex flex-col min-w-0">
                <header className="sticky top-0 z-20 flex min-h-[60px] items-center gap-2 border-b border-cova-border bg-cova-surface px-3 py-2 demo-sm:gap-3 demo-sm:px-4">
                  <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={() => setMobileNavOpen(true)}
                    className="icon-btn shrink-0 demo-wide:hidden"
                    aria-label="Open navigation"
                    aria-expanded={mobileNavOpen}
                    aria-controls="demo-drawer"
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <p
                    className="hidden text-sm font-semibold text-cova-text demo-sm:block"
                    title={screenTitle}
                  >
                    {screenTitle}
                  </p>

                  <div className="relative ml-auto min-w-0 flex-1 demo-sm:max-w-xs">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cova-faint"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchBox}
                      aria-keyshortcuts="Control+k Meta+k"
                      title="Search demo (Ctrl or Command + K)"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      onKeyDown={(event) => {
                        if (event.key === 'Escape') setSearchQuery('');
                      }}
                      className="input h-11 w-full py-0 pl-9 pr-3 text-base demo-sm:h-9 demo-sm:text-sm"
                      aria-label="Search demo"
                    />
                  </div>

                  <div ref={userMenuRef} className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setUserDropdownOpen((open) => !open)}
                      className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-badge p-1 transition-colors hover:bg-cova-elevated"
                      aria-label="Profile menu"
                      aria-controls="demo-profile-actions"
                      aria-expanded={userDropdownOpen}
                    >
                      <Avatar profile={profile} />
                      <span className="hidden max-w-40 truncate text-left text-sm demo-lg:block">
                        {profile.display}
                        <span className="block truncate text-xs text-cova-muted">{profile.email}</span>
                      </span>
                      <ChevronDown
                        className={`hidden h-3.5 w-3.5 text-cova-faint transition-transform demo-sm:block ${
                          userDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {userDropdownOpen && (
                      <div
                        id="demo-profile-actions"
                        className="absolute right-0 top-full z-30 mt-1.5 w-48 overflow-hidden rounded-card border border-cova-border bg-cova-surface py-1 shadow-dialog"
                      >
                        <button
                          type="button"
                          onClick={() => handleNavClick('profile')}
                          className="flex min-h-11 w-full items-center gap-2 px-3 text-sm hover:bg-cova-elevated"
                        >
                          <User size={16} aria-hidden />
                          Profile
                        </button>
                        <button
                          type="button"
                          onClick={lockDemo}
                          className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-cova-muted transition-colors hover:bg-cova-elevated hover:text-cova-text"
                        >
                          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Lock Vault</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            resetDemo();
                          }}
                          className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-cova-danger transition-colors hover:bg-cova-danger/10"
                        >
                          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Reset Demo</span>
                        </button>
                      </div>
                    )}
                  </div>
                </header>

                <div
                  key={step >= 0 ? `tour-${activeNav}` : activeNav}
                  className="demo-content scroll-thin min-w-0 flex-1 overflow-auto bg-cova-bg"
                >
                  {searchQuery.trim() ? (
                    <div className="p-4">
                      <p role="status" className="mb-3 text-sm text-cova-muted">
                        {results.length
                          ? 'Open a matching section'
                          : 'No matching names or titles. Try another search.'}
                      </p>
                      {results.map((result) => (
                        <button
                          key={result.id}
                          onClick={() => handleNavClick(result.id)}
                          className="block w-full break-words border-b border-cova-border py-4 text-left hover:bg-cova-surface"
                        >
                          <strong className="block text-cova-accent">{result.label}</strong>
                          {result.matches.join(' · ')}
                        </button>
                      ))}
                      <button className="btn btn-secondary mt-4" onClick={() => setSearchQuery('')}>
                        Clear search
                      </button>
                    </div>
                  ) : null}
                  <div hidden={Boolean(searchQuery.trim())}>{renderScreen()}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link to="/" className="py-3 text-cova-muted hover:underline">
              Back to home
            </Link>
            <a
              className="py-3 text-cova-accent hover:underline"
              href={
                '/documentation#' +
                (activeNav === 'schedule'
                  ? 'calendar'
                  : activeNav === 'password-generator'
                    ? 'credentials'
                    : ['dashboard', 'settings', 'profile', 'about'].includes(activeNav)
                      ? 'getting-started'
                      : activeNav)
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Open related guide ↗
            </a>
            {!finished && (
              <Button to="/download" variant="secondary" className="sm:ml-auto">
                Download for Android
              </Button>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Demo;
