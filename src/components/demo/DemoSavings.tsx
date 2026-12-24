import { useState } from 'react';
import { Check, PiggyBank, Plus, Trash2 } from 'lucide-react';
import type { DemoSavingGoal } from '../../data/demoData';
import { formatPeso, parseCentavos, savingsPercent } from '../../lib/demoMoney';
import { Field, FormCard, PageHeader, EmptyState, addToast } from './DemoScreens';

interface Props {
  goals: DemoSavingGoal[];
  onCreateGoal: (goal: DemoSavingGoal) => void;
  onContribute: (goal: DemoSavingGoal, centavos: number) => void;
  onDeleteGoal: (id: string) => void;
}

function Progress({ label, saved, target }: { label: string; saved: number; target: number }) {
  const percent = savingsPercent(saved, target);
  return (
    <>
      <p className="flex flex-wrap justify-between gap-x-2 text-sm tabular-nums text-cova-muted">
        <span>
          {formatPeso(saved)} of {formatPeso(target)}
        </span>
        <strong className="text-cova-text">{percent}%</strong>
      </p>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-cova-border"
        role="progressbar"
        aria-valuenow={percent}
        aria-label={label}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-200 ${percent === 100 ? 'bg-cova-success' : 'bg-cova-primary'}`}
          style={{ width: percent + '%' }}
        />
      </div>
    </>
  );
}

export default function DemoSavings({ goals, onCreateGoal, onContribute, onDeleteGoal }: Props) {
  const [editing, setEditing] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const selected = goals.find((goal) => goal.id === editing);
  const saved = goals.reduce((sum, goal) => sum + goal.savedCentavos, 0);
  const target = goals.reduce((sum, goal) => sum + goal.targetCentavos, 0);
  const available = goals.find((goal) => goal.savedCentavos < goal.targetCentavos);

  function close() {
    setEditing(null);
    setError('');
    setName('');
    setAmount('');
  }

  function save() {
    if (!selected && !name.trim()) return setError('Enter a goal name.');
    const centavos = parseCentavos(amount);
    if (!centavos)
      return setError('Enter a positive amount up to ₱999,999,999.99 with at most two decimal places.');
    if (selected) {
      const remaining = selected.targetCentavos - selected.savedCentavos;
      if (centavos > remaining)
        return setError('Enter up to ' + formatPeso(remaining) + ' to reach this goal.');
      onContribute(selected, centavos);
      addToast(centavos === remaining ? 'Goal reached!' : 'Contribution added.', 'success');
    } else {
      onCreateGoal({
        id: 'goal-' + Date.now(),
        name: name.trim(),
        savedCentavos: 0,
        targetCentavos: centavos,
      });
      addToast('Savings goal created.', 'success');
    }
    close();
  }

  return (
    <div className="mx-auto max-w-5xl p-4 demo-sm:p-6">
      <PageHeader
        icon={PiggyBank}
        title="Savings"
        subtitle="Track your savings goals and progress"
        count={goals.length}
        actions={
          <button
            className="btn btn-primary"
            data-tour={!available ? 'savings' : undefined}
            disabled={editing !== null}
            onClick={() => setEditing('new')}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New goal
          </button>
        }
      />
      {editing !== null && (
        <FormCard
          title={selected ? 'Add to ' + selected.name : 'New savings goal'}
          description={
            selected
              ? 'Contributions only change this sample goal. Wallet balances stay the same.'
              : 'Use fictional amounts for this demo.'
          }
          submitLabel={selected ? 'Save contribution' : 'Create goal'}
          onClose={close}
          onSubmit={save}
          error={error}
        >
          {!selected && (
            <Field label="Goal name" htmlFor="goal-name" required>
              <input
                className="input w-full"
                id="goal-name"
                value={name}
                required
                maxLength={60}
                onChange={(event) => {
                  setName(event.target.value);
                  setError('');
                }}
              />
            </Field>
          )}
          <Field label={selected ? 'Contribution (₱)' : 'Target amount (₱)'} htmlFor="goal-amount" required>
            <input
              className="input w-full"
              id="goal-amount"
              inputMode="decimal"
              required
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setError('');
              }}
            />
            {selected && (
              <p className="mt-1 text-sm text-cova-muted">
                {formatPeso(selected.targetCentavos - selected.savedCentavos)} remaining
              </p>
            )}
          </Field>
        </FormCard>
      )}
      {goals.length === 0 ? (
        <EmptyState
          icon={PiggyBank}
          title="No savings goals yet"
          description="Choose New goal to set your first target."
        />
      ) : (
        <>
          <div className="mb-4 rounded-card bg-cova-surface p-4" aria-live="polite">
            <h3 className="mb-2 font-semibold">Total saved</h3>
            <Progress label="Overall savings progress" saved={saved} target={target} />
          </div>
          <div className="grid gap-4 demo-sm:grid-cols-2">
            {goals.map((goal) => (
              <article
                key={goal.id}
                className="flex min-w-0 flex-col rounded-card border border-cova-border bg-cova-surface p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="break-words font-semibold">{goal.name}</h3>
                  <button
                    className="icon-btn shrink-0 hover:text-cova-danger"
                    aria-label={'Delete ' + goal.name}
                    disabled={editing !== null}
                    onClick={() => {
                      if (window.confirm('Delete this sample goal and its contributions?'))
                        onDeleteGoal(goal.id);
                    }}
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex-1">
                  <Progress
                    label={goal.name + ' progress'}
                    saved={goal.savedCentavos}
                    target={goal.targetCentavos}
                  />
                </div>
                {goal.savedCentavos === goal.targetCentavos ? (
                  <p className="mt-4 flex min-h-11 items-center gap-2 text-sm font-semibold text-cova-success">
                    <Check className="h-4 w-4" />
                    Goal reached
                  </p>
                ) : (
                  <button
                    className="btn btn-secondary mt-4"
                    disabled={editing !== null}
                    data-tour={goal === available ? 'savings' : undefined}
                    onClick={() => setEditing(goal.id)}
                  >
                    Add funds<span className="sr-only"> to {goal.name}</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
