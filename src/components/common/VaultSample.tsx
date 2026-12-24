import { CalendarDays, CheckCircle2, Circle, KeyRound, Star, type LucideIcon } from 'lucide-react';
import type { DemoState } from '../../data/demoData';
import { moduleMeta } from '../../data/moduleMeta';
import { formatPeso, savingsPercent, walletSummary } from '../../lib/demoMoney';
import type { FeatureKey } from '../../types';

type SampleProps = { screen: FeatureKey | 'dashboard'; data: DemoState };

function Row({
  icon: Icon,
  title,
  detail,
  value,
}: {
  icon: LucideIcon;
  title: string;
  detail?: string;
  value?: string;
}) {
  return (
    <div className="flex items-center gap-[0.8em] border-b border-cova-border/80 py-[0.85em] last:border-0">
      <Icon className="h-[1.2em] w-[1.2em] shrink-0 text-cova-accent" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="break-words font-medium leading-snug">{title}</p>
        {detail && (
          <p className="mt-[0.2em] break-words text-[0.9em] leading-snug text-cova-muted">{detail}</p>
        )}
      </div>
      {value && <span className="text-[0.9em] font-semibold tabular-nums">{value}</span>}
    </div>
  );
}

function Total({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="mb-[0.5em] rounded-btn bg-cova-primary p-[1em] text-white">
      <p className="text-[0.92em]">{label}</p>
      <strong className="text-[1.65em] leading-snug tabular-nums">{formatPeso(amount)}</strong>
    </div>
  );
}

/** Read-only illustrations use the same fictional records as the interactive demo. */
export default function VaultSample({ screen, data }: SampleProps) {
  const { wallets, walletRecords, trackedExpenses, tasks, credentials, notes, activity } = data;
  const summary = walletSummary(wallets, walletRecords);
  switch (screen) {
    case 'dashboard': {
      const metrics = [
        ['credentials', 'Credentials', credentials.length],
        ['notes', 'Notes', notes.length],
        ['tasks', 'Open tasks', tasks.filter((task) => task.status !== 'done').length],
        ['wallet', 'My wallet', formatPeso(summary.balance)],
      ] as const;
      return (
        <>
          <div className="grid grid-cols-2 gap-[0.65em]">
            {metrics.map(([key, label, value]) => {
              const { icon: Icon, tint } = moduleMeta[key];
              return (
                <div key={key} className="rounded-lg border border-cova-border bg-cova-surface p-[0.75em]">
                  <Icon className={`mb-[0.3em] h-[1.25em] w-[1.25em] !bg-transparent !ring-0 ${tint}`} />
                  <p className="text-[0.88em] text-cova-muted">{label}</p>
                  <strong className="text-[1.2em]">{value}</strong>
                </div>
              );
            })}
          </div>
          <p className="mt-[1.2em] font-semibold">Recent activities</p>
          {activity
            .slice()
            .reverse()
            .map((item) => (
              <Row key={item.id} icon={moduleMeta[item.type].icon} title={item.text} />
            ))}
        </>
      );
    }
    case 'credentials':
    case 'favorites':
      return credentials
        .filter((item) => screen === 'credentials' || item.favorite)
        .map((item) => (
          <Row
            key={item.id}
            icon={item.favorite ? Star : KeyRound}
            title={item.name}
            detail={item.username}
            value="••••••"
          />
        ));
    case 'wallet':
      return (
        <>
          <Total label="Total balance" amount={summary.balance} />
          {wallets.map((wallet) => (
            <Row
              key={wallet.id}
              icon={moduleMeta.wallet.icon}
              title={wallet.name}
              value={formatPeso(summary.balances.get(wallet.id) ?? 0)}
            />
          ))}
          <Row
            icon={moduleMeta.peralog.icon}
            title="Recent transaction"
            detail={walletRecords[0].description}
            value={(walletRecords[0].type === 'expense' ? '−' : '+') + formatPeso(walletRecords[0].centavos)}
          />
        </>
      );
    case 'wallet-tracker':
    case 'peralog': {
      const tracker = screen === 'wallet-tracker';
      const records = tracker ? trackedExpenses : walletRecords;
      return (
        <>
          {tracker ? (
            <Total label="Tracked expenses" amount={records.reduce((sum, r) => sum + r.centavos, 0)} />
          ) : (
            <Total label="Net income" amount={summary.income - summary.expenses} />
          )}
          {records.map((record) => (
            <Row
              key={record.id}
              icon={moduleMeta[screen].icon}
              title={record.description}
              detail={record.category}
              value={(record.type === 'income' ? '+' : '−') + formatPeso(record.centavos)}
            />
          ))}
        </>
      );
    }
    case 'savings':
      return data.goals.map((goal) => {
        const pct = savingsPercent(goal.savedCentavos, goal.targetCentavos);
        return (
          <div
            key={goal.id}
            className="mb-[1em] rounded-lg border border-cova-border bg-cova-elevated/50 p-[1em]"
          >
            <div className="flex justify-between gap-2 font-semibold">
              {goal.name}
              <span className="text-cova-accent">{pct}%</span>
            </div>
            <div className="my-[0.8em] h-[0.55em] overflow-hidden rounded-full bg-cova-border">
              <div className="h-full rounded-full bg-cova-primary" style={{ width: pct + '%' }} />
            </div>
            <p className="text-[0.92em] text-cova-muted">
              {formatPeso(goal.savedCentavos)} of {formatPeso(goal.targetCentavos)}
            </p>
          </div>
        );
      });
    case 'notes':
      return notes.map((note) => (
        <Row key={note.id} icon={moduleMeta.notes.icon} title={note.title} detail={note.body} />
      ));
    case 'tasks':
      return tasks.map((task) => (
        <Row
          key={task.id}
          icon={task.status === 'done' ? CheckCircle2 : Circle}
          title={task.title}
          detail={task.status === 'done' ? 'Completed' : task.status === 'todo' ? 'To do' : 'In progress'}
        />
      ));
    case 'calendar':
      return tasks
        .slice()
        .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''))
        .map((task) => <Row key={task.id} icon={CalendarDays} title={task.title} detail={task.dueDate} />);
    case 'folders':
      return data.folders.map((folder) => (
        <Row
          key={folder.id}
          icon={moduleMeta.folders.icon}
          title={folder.name}
          detail={
            [...credentials, ...notes, ...tasks].filter((item) => item.folderId === folder.id).length +
            ' items'
          }
        />
      ));
    case 'activity-log':
      return activity
        .slice()
        .reverse()
        .map((item) => (
          <Row key={item.id} icon={moduleMeta[item.type].icon} title={item.text} detail={item.timestamp} />
        ));
    case 'password-generator':
      return (
        <div className="space-y-3">
          <p className="rounded-btn bg-cova-elevated p-4 text-center font-mono break-words text-lg tracking-wide">
            •••• •••• •••• ••••
          </p>
          <Row
            icon={KeyRound}
            title="16 characters"
            detail="Uppercase and lowercase letters, numbers and symbols"
          />
        </div>
      );
  }
}
